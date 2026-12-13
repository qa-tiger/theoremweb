// Data layer. Every screen talks to the backend only through these functions.
//
// This is a MOCK that stores everything in localStorage so the whole flow works
// before a backend is chosen. To go live, re-implement each function against the
// real backend (Supabase, Firebase, a custom API…) keeping the same signatures.
// Never ship this file to production: passwords are stored in plain text here.

import { programs } from '../config/site.js'
import { allLessons, curriculum } from '../config/curriculum.js'
import { recordLead } from './leads.js'
import { supabase, isSupabaseConfigured } from './supabase.js'

const KEY = 'academy-mock-db'
const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms))
const uid = () => Math.random().toString(36).slice(2, 10)

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || empty()
  } catch {
    return empty()
  }
}
function empty() {
  return { users: [], session: null, orders: [], enrollments: [], progress: [], quizResults: [], tickets: [], enquiries: [] }
}
function save(db) {
  localStorage.setItem(KEY, JSON.stringify(db))
}
const publicUser = ({ password, ...u }) => u

// ---------- Auth Helper Transformers ----------

export function formatAuthUser(sbUser, studentProfile = null) {
  if (!sbUser) return null
  const meta = sbUser.user_metadata || {}
  return {
    id: sbUser.id,
    email: sbUser.email || '',
    name: studentProfile?.name || meta.name || sbUser.email?.split('@')[0] || 'Student',
    phone: studentProfile?.phone || meta.phone || '',
    country: studentProfile?.city || meta.country || 'India',
    campus: studentProfile?.campus || meta.campus || 'Online',
    programId: studentProfile?.program_id || meta.programId || 'forex-basic',
    programName: studentProfile?.program_name || meta.programName || 'Forex Basic',
    kycStatus: meta.kycStatus || 'Submitted',
    idType: meta.idType || 'aadhaar',
    idNumber: meta.idNumber || '',
    emailConfirmed: Boolean(sbUser.email_confirmed_at),
    createdAt: sbUser.created_at,
    rawUser: sbUser,
  }
}

export async function fetchStudentProfile(email, userId) {
  if (!isSupabaseConfigured() || !supabase) return null
  try {
    let query = supabase.from('students').select('*')
    if (email) {
      query = query.ilike('email', email)
    } else if (userId) {
      query = query.eq('id', userId)
    }
    const { data } = await query.limit(1)
    if (data && data.length > 0) return data[0]
  } catch (err) {
    console.warn('Error fetching student profile:', err)
  }
  return null
}

// ---------- Auth Operations ----------

export async function signUp({ name, email, phone, password, country, idType, idNumber, kycStatus, ...extraFields }) {
  const cleanEmail = (email || '').trim().toLowerCase()

  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: {
        data: {
          name,
          phone,
          country: country || 'India',
          idType: idType || 'aadhaar',
          idNumber: idNumber || '',
          kycStatus: kycStatus || (country === 'India' ? 'Submitted' : 'Not Required'),
          ...extraFields,
        },
      },
    })

    if (error) {
      if (error.message?.includes('already registered')) {
        throw new Error('An account with this email already exists. Log in instead.')
      }
      if (error.code === 'over_email_send_rate_limit' || error.status === 429) {
        throw new Error('Verification email rate limit reached. Please wait a few moments before trying again.')
      }
      if (error.code === 'email_address_invalid') {
        throw new Error('Please enter a valid active email address.')
      }
      throw new Error(error.message)
    }

    const sbUser = data.user
    const isConfirmed = Boolean(sbUser?.email_confirmed_at)
    const formatted = formatAuthUser(sbUser)

    // Sync student record to public.students for Theorem Admin
    try {
      if (sbUser) {
        await supabase.from('students').insert({
          id: sbUser.id,
          name: name || 'Student',
          email: cleanEmail,
          phone: phone || null,
          campus: country === 'India' ? 'Offline' : 'Online',
          program_id: 'forex-basic',
          program_name: 'Forex Basic',
          fee_status: 'Pending',
          enrolled_at: new Date().toISOString().split('T')[0],
        })
      }
    } catch {
      // ignore students insert error if row already exists
    }

    return {
      ...formatted,
      needsEmailVerification: !isConfirmed,
    }
  }

  // Fallback to local storage if Supabase is offline
  await delay()
  const db = load()
  if (db.users.some((u) => u.email === cleanEmail)) {
    throw new Error('An account with this email already exists. Log in instead.')
  }
  const user = {
    id: uid(),
    name,
    email: cleanEmail,
    phone,
    password,
    country,
    idType,
    idNumber,
    kycStatus,
    ...extraFields,
    createdAt: Date.now(),
    onboarded: false,
  }
  db.users.push(user)
  db.session = user.id
  save(db)
  return { ...publicUser(user), needsEmailVerification: false }
}

export async function signIn({ email, password }) {
  const cleanEmail = (email || '').trim().toLowerCase()

  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password,
    })

    if (error) {
      if (error.message?.includes('Email not confirmed') || error.code === 'email_not_confirmed') {
        const err = new Error('Your email address has not been verified. Please check your inbox for the confirmation link.')
        err.code = 'email_not_confirmed'
        throw err
      }
      if (error.message?.includes('Invalid login credentials')) {
        throw new Error('Incorrect email or password. Please try again.')
      }
      throw new Error(error.message)
    }

    const student = await fetchStudentProfile(cleanEmail, data.user?.id)
    return formatAuthUser(data.user, student)
  }

  // Fallback to local storage
  await delay()
  const db = load()
  const user = db.users.find((u) => u.email === cleanEmail)
  if (!user || user.password !== password) {
    throw new Error('Email or password is incorrect.')
  }
  db.session = user.id
  save(db)
  return publicUser(user)
}

export async function signOut() {
  if (isSupabaseConfigured() && supabase) {
    try {
      await supabase.auth.signOut()
    } catch (err) {
      console.warn('Sign out exception:', err)
    }
  }
  const db = load()
  db.session = null
  save(db)
}

export function getSessionUser() {
  const db = load()
  const user = db.users.find((u) => u.id === db.session)
  return user ? publicUser(user) : null
}

export async function resendVerificationEmail(email) {
  const cleanEmail = (email || '').trim().toLowerCase()
  if (!isSupabaseConfigured() || !supabase) {
    return { success: true }
  }
  const { error } = await supabase.auth.resend({
    type: 'signup',
    email: cleanEmail,
  })
  if (error) {
    if (error.code === 'over_email_send_rate_limit' || error.status === 429) {
      throw new Error('Verification email rate limit reached. Please wait a few moments before requesting another link.')
    }
    throw new Error(error.message)
  }
  return { success: true }
}

export async function resetPasswordForEmail(email) {
  const cleanEmail = (email || '').trim().toLowerCase()
  if (!isSupabaseConfigured() || !supabase) {
    return { success: true }
  }
  const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
    redirectTo: `${window.location.origin}/reset-password`,
  })
  if (error) {
    if (error.code === 'over_email_send_rate_limit' || error.status === 429) {
      throw new Error('Rate limit reached. Please wait a few moments before requesting another password reset email.')
    }
    throw new Error(error.message)
  }
  return { success: true }
}

export async function updateUserPassword(newPassword) {
  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    })
    if (error) {
      throw new Error(error.message)
    }
    return data
  }
  return { success: true }
}

export async function updateProfile(userId, patch) {
  if (isSupabaseConfigured() && supabase) {
    try {
      await supabase.auth.updateUser({
        data: patch,
      })

      // Update matching student record in public.students if exists
      const studentPatch = {}
      if (patch.programId) studentPatch.program_id = patch.programId
      if (patch.programName) studentPatch.program_name = patch.programName
      if (patch.mode || patch.campus) studentPatch.campus = patch.mode || patch.campus
      if (patch.name) studentPatch.name = patch.name
      if (patch.phone) studentPatch.phone = patch.phone

      if (Object.keys(studentPatch).length > 0) {
        studentPatch.updated_at = new Date().toISOString()
        await supabase.from('students').update(studentPatch).eq('id', userId)
      }
    } catch (err) {
      console.warn('Update user profile exception:', err)
    }
  }

  // Fallback to local storage
  const db = load()
  const user = db.users.find((u) => u.id === userId)
  if (user) {
    Object.assign(user, patch)
    save(db)
    return publicUser(user)
  }
  return patch
}

// ---------- Payments ----------
// Replace with Razorpay (India) / Stripe or Telr (UAE). The real flow is:
// createOrder on the server → open the gateway checkout → verify the signature
// on the server → create the enrollment. Never trust the browser to mark an order paid.

export async function createOrder(userId, programId, currency) {
  await delay(200)
  const db = load()
  const program = programs.find((p) => p.id === programId)
  const order = {
    id: 'ord_' + uid(),
    userId,
    programId,
    currency,
    amount: currency === 'AED' ? program.priceAed : program.price,
    status: 'created',
    createdAt: Date.now(),
  }
  db.orders.push(order)
  save(db)
  return order
}

// Mock rule: a card number ending in 0002 is declined, anything else succeeds.
export async function payOrder(orderId, { cardNumber }) {
  await delay(1400)
  const db = load()
  const order = db.orders.find((o) => o.id === orderId)
  const declined = cardNumber.replace(/\s/g, '').endsWith('0002')
  order.status = declined ? 'failed' : 'paid'
  order.paidAt = declined ? null : Date.now()
  if (!declined && !db.enrollments.some((e) => e.userId === order.userId && e.programId === order.programId)) {
    db.enrollments.push({ id: uid(), userId: order.userId, programId: order.programId, orderId, enrolledAt: Date.now() })
  }
  save(db)
  if (declined) throw new Error('Your bank declined the payment. No money was taken. Try another card or UPI.')
  return order
}

// ---------- Courses, progress, quizzes ----------

export async function getEnrollments(userId) {
  await delay(150)
  return load().enrollments.filter((e) => e.userId === userId)
}

export async function getProgress(userId, programId) {
  const db = load()
  const done = new Set(db.progress.filter((p) => p.userId === userId && p.programId === programId).map((p) => p.lessonId))
  const quizzes = db.quizResults.filter((r) => r.userId === userId && r.programId === programId)
  const lessons = allLessons(programId)
  const modules = curriculum[programId] || []
  const passedModules = modules.filter((m) => quizzes.some((q) => q.moduleId === m.id && q.passed)).length
  const total = lessons.length + modules.length
  const complete = done.size + passedModules
  return {
    completedLessons: done,
    quizzes,
    percent: total ? Math.round((complete / total) * 100) : 0,
    finished: total > 0 && complete === total,
  }
}

export async function setLessonComplete(userId, programId, lessonId, complete) {
  const db = load()
  db.progress = db.progress.filter((p) => !(p.userId === userId && p.lessonId === lessonId))
  if (complete) db.progress.push({ userId, programId, lessonId, at: Date.now() })
  save(db)
}

export const PASS_MARK = 0.7

export async function submitQuiz(userId, programId, moduleId, answers) {
  await delay(300)
  const module = curriculum[programId].find((m) => m.id === moduleId)
  const correct = module.quiz.filter((q, i) => answers[i] === q.answer).length
  const score = correct / module.quiz.length
  const result = { id: uid(), userId, programId, moduleId, correct, total: module.quiz.length, passed: score >= PASS_MARK, at: Date.now() }
  const db = load()
  db.quizResults.push(result)
  save(db)
  return result
}

// ---------- Support ----------

export async function createTicket(userId, { topic, message }) {
  await delay()
  const db = load()
  const ticket = { id: 'T-' + (1000 + db.tickets.length + 1), userId, topic, message, status: 'Open', createdAt: Date.now() }
  db.tickets.push(ticket)
  save(db)
  return ticket
}

export async function getTickets(userId) {
  await delay(150)
  return load().tickets.filter((t) => t.userId === userId).reverse()
}

// ---------- Enquiries (contact page) ----------
// In production, store these and notify the admissions team (email or WhatsApp).

export async function createEnquiry(enquiry) {
  await delay()
  const db = load()
  db.enquiries = db.enquiries || []
  const saved = { id: 'E-' + uid(), ...enquiry, createdAt: Date.now() }
  db.enquiries.push(saved)
  save(db)

  // Record to public.leads (with deduplication on email/phone)
  try {
    const contact = (enquiry.contact || '').trim()
    const isEmail = contact.includes('@')
    const email = isEmail ? contact : ''
    const phone = !isEmail ? contact : ''

    const prog = programs.find((p) => p.id === enquiry.program)
    const programName = prog ? prog.title : enquiry.program !== 'not-sure' ? enquiry.program : 'General Inquiry'

    await recordLead({
      name: enquiry.name,
      email,
      phone,
      source: 'Website Form',
      stage: 'New Inquiry',
      campus: enquiry.location || 'Online',
      city: enquiry.location || '',
      programId: enquiry.program !== 'not-sure' ? enquiry.program : null,
      programName,
      noteText: `Submitted Contact Enquiry for ${programName} (${enquiry.location || 'Online'}). Message: ${enquiry.message || 'No additional message'}`,
    })
  } catch (err) {
    console.warn('Error recording enquiry lead:', err)
  }

  return saved
}

// ---------- Careers & Job Openings ----------

export function formatJobFromDb(row) {
  if (!row) return null
  const normalizeList = (val) => {
    if (!val) return []
    if (Array.isArray(val)) return val.filter(Boolean)
    if (typeof val === 'string') {
      try {
        const parsed = JSON.parse(val)
        if (Array.isArray(parsed)) return parsed.filter(Boolean)
      } catch {}
      return val
        .split('\n')
        .map((s) => s.replace(/^[•\-\*]\s*/, '').trim())
        .filter(Boolean)
    }
    return []
  }

  return {
    id: row.id,
    title: row.title || 'Untitled Position',
    department: row.department || 'General',
    location: row.location || 'Sharjah / Mumbai / Remote',
    workplaceType: row.workplace_type || 'On-site',
    employmentType: row.employment_type || 'Full-time',
    experienceLevel: row.experience_level || 'Mid-Senior Level',
    currency: row.currency || 'AED',
    minSalary: Number(row.min_salary || 0),
    maxSalary: Number(row.max_salary || 0),
    salaryFrequency: row.salary_frequency || 'monthly',
    isSalaryDisclosed: row.is_salary_disclosed ?? (Number(row.min_salary || 0) > 0),
    applicationDeadline: row.application_deadline
      ? new Date(row.application_deadline).toISOString().split('T')[0]
      : '',
    hiringContactEmail: row.hiring_contact_email || 'careers@theoremacademy.com',
    overview: row.overview || '',
    responsibilities: normalizeList(row.responsibilities),
    requirements: normalizeList(row.requirements),
    benefits: normalizeList(row.benefits),
    status: row.status || 'Active',
    isFeatured: Boolean(row.is_featured),
    applicantsCount: Number(row.applicants_count || 0),
    createdAt: row.created_at ? new Date(row.created_at).toISOString().split('T')[0] : '',
    updatedAt: row.updated_at ? new Date(row.updated_at).toISOString().split('T')[0] : '',
  }
}

export async function fetchJobsFromDb() {
  try {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.warn('Jobs query warning:', error.message)
        return []
      }
      if (data && data.length > 0) {
        return data
          .map(formatJobFromDb)
          .filter((j) => j && (j.status === 'Active' || j.status === 'active'))
      }
    }
  } catch (err) {
    console.warn('Error fetching jobs:', err)
  }
  return []
}

export async function submitJobApplication({ job, name, email, phone, cvLink, message }) {
  const cleanEmail = (email || '').trim().toLowerCase()
  const cleanPhone = (phone || '').trim()

  const noteLines = [
    `Candidate applied for: ${job.title} (ID: ${job.id})`,
    `Department: ${job.department} | Location: ${job.location}`,
    cvLink ? `Resume / Portfolio / Profile: ${cvLink.trim()}` : null,
    message ? `Cover Note:\n${message.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n')

  await recordLead({
    name,
    email: cleanEmail,
    phone: cleanPhone,
    source: `Careers: ${job.title}`,
    stage: 'New Inquiry',
    city: job.location || '',
    noteText: noteLines,
  })

  try {
    if (isSupabaseConfigured() && supabase && job.id) {
      await supabase
        .from('jobs')
        .update({
          applicants_count: (Number(job.applicantsCount) || 0) + 1,
          updated_at: new Date().toISOString(),
        })
        .eq('id', job.id)
    }
  } catch {
    // Non-fatal if RLS restricts direct update of jobs table from anon key
  }

  return { success: true }
}

// ---------- B2B Partnership Inquiries ----------

export async function submitPartnershipInquiry({
  fullName,
  workEmail,
  companyName,
  cityRegion,
  orgType,
  preferredModel,
}) {
  const cleanEmail = (workEmail || '').trim().toLowerCase()
  const cleanName = (fullName || '').trim()
  const cleanCompany = (companyName || '').trim()
  const cleanCity = (cityRegion || '').trim()

  const payload = {
    full_name: cleanName,
    work_email: cleanEmail,
    company_name: cleanCompany,
    city_region: cleanCity,
    organization_type: orgType || 'Other',
    preferred_model: preferredModel || 'Custom Enterprise',
    status: 'New',
  }

  let savedToTable = false
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('partnership_inquiries').insert(payload)
      if (!error) {
        savedToTable = true
      } else {
        console.warn('Supabase partnership_inquiries insert warning:', error.message)
      }
    } catch (err) {
      console.warn('Supabase partnership_inquiries exception:', err)
    }
  }

  // Also log to public.leads & localStorage cache so Admin CRM never misses an inquiry
  try {
    await recordLead({
      name: cleanName,
      email: cleanEmail,
      source: 'B2B Partnership Inquiry',
      stage: 'New Inquiry',
      city: cleanCity,
      programName: `${orgType} • ${preferredModel}`,
      noteText: [
        `B2B Partnership Inquiry`,
        `Company / Institution: ${cleanCompany}`,
        `Organization Type: ${orgType}`,
        `Preferred Model: ${preferredModel}`,
        `City / Region: ${cleanCity}`,
      ].join('\n'),
    })
  } catch (err) {
    console.warn('Partnership lead fallback warning:', err)
  }

  return { success: true, savedToTable }
}
