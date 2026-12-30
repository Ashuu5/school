const { createClient } = require('@libsql/client');
const crypto = require('crypto');

module.exports = function registerSaasAddon(app, deps) {
  const { auth, masterDb, masterReady, resolveSchool, getSchoolClient, provisionTursoDatabase, deleteTursoDatabase, initSchool, createSession, bcrypt, checkRateLimit, recordFailedLogin, getClientIp, schoolClientCache, sendOwnerEmail } = deps;
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const APP_VERSION = process.env.VERCEL_GIT_COMMIT_SHA ? String(process.env.VERCEL_GIT_COMMIT_SHA).slice(0, 12) : String(Date.now());
  const VAULT_KEY = crypto.createHash('sha256').update(process.env.VAULT_SECRET || process.env.TURSO_API_TOKEN || 'schoolfield-vault-2026').digest();

  function encPwd(t) { if (!t) return ''; try { const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', VAULT_KEY, iv); return iv.toString('hex') + ':' + c.update(String(t), 'utf8', 'hex') + c.final('hex') + ':' + c.getAuthTag().toString('hex'); } catch (e) { return ''; } }
  function decPwd(e) { if (!e || !String(e).includes(':')) return ''; try { const [ivH, dH, tH] = String(e).split(':'), d = crypto.createDecipheriv('aes-256-gcm', VAULT_KEY, Buffer.from(ivH, 'hex')); d.setAuthTag(Buffer.from(tH, 'hex')); return d.update(dH, 'hex', 'utf8') + d.final('utf8'); } catch (err) { return ''; } }

  const DEFAULT_CONFIG = {
    platform_url: process.env.APP_BASE_URL || '', free_trial_enabled: false, trial_hours: 24, demo_minutes: 60, auto_lock_expired: true, strict_country_pricing: true, trial_delete_after_days: 3, log_retention_days: 30, sales_commission_pct: 20, sales_install_commission_pct: 20,
    promo_banner: { enabled: false, title: '', subtitle: '', cta_text: '💎 Grab Offer', pc_image: '', mobile_image: '' },
    polar_webhook_secret: process.env.POLAR_WEBHOOK_SECRET || '', paddle_webhook_secret: process.env.PADDLE_WEBHOOK_SECRET || '',
    custom_payments: [
      { id: 'pk_ep', scope: 'PK', gateway: 'easypaisa', type: 'manual', title: 'EasyPaisa', checkout_url: '', enabled: true, fields: [{ label: 'Mobile Number', value: '03165090716' }, { label: 'Account Title', value: 'SchoolField' }] },
      { id: 'pk_jc', scope: 'PK', gateway: 'jazzcash', type: 'manual', title: 'JazzCash', checkout_url: '', enabled: false, fields: [{ label: 'Mobile Number', value: '' }, { label: 'Account Title', value: 'SchoolField' }] },
      { id: 'pk_bah', scope: 'PK', gateway: 'bank', type: 'manual', title: 'Bank Al-Habib', checkout_url: '', enabled: true, fields: [{ label: 'Account Number', value: '04610095000746011' }, { label: 'Account Title', value: 'SchoolField' }] },
      { id: 'gl_polar', scope: 'GLOBAL', gateway: 'polar', type: 'checkout_link', title: 'Polar.sh (Auto Card)', checkout_url: '', enabled: false, fields: [{ label: 'Note', value: 'Instant auto-activation & APK' }] },
      { id: 'gl_paddle', scope: 'GLOBAL', gateway: 'paddle', type: 'checkout_link', title: 'Paddle (Auto Card & PayPal)', checkout_url: '', enabled: false, fields: [{ label: 'Note', value: 'Global Cards & PayPal Auto Checkout' }] },
      { id: 'gl_binance', scope: 'GLOBAL', gateway: 'binance', type: 'manual', title: 'Binance Pay (USDT)', checkout_url: '', enabled: true, fields: [{ label: 'Binance Pay ID', value: '' }, { label: 'USDT (TRC20 / BEP20)', value: '' }] },
      { id: 'gl_paypal', scope: 'GLOBAL', gateway: 'paypal', type: 'manual', title: 'PayPal', checkout_url: '', enabled: false, fields: [{ label: 'PayPal Email / Me Link', value: '' }] },
      { id: 'gl_bank', scope: 'GLOBAL', gateway: 'bank', type: 'manual', title: 'International Bank Transfer', checkout_url: '', enabled: true, fields: [{ label: 'Bank & Account', value: 'Bank Al-Habib #04610095000746011' }, { label: 'Title', value: 'SchoolField' }] },
      { id: 'gl_payoneer', scope: 'GLOBAL', gateway: 'payoneer', type: 'manual', title: 'Payoneer', checkout_url: '', enabled: false, fields: [{ label: 'Payoneer Email', value: '' }] }
    ],
    pricing: {
      PK_BOARDS: { label: 'Pakistan (Matric / FSc Boards)', country: 'PK', currency: 'Rs.', setup_fee: 0, max_students: 0, price: 4000, six_month_price: 21000, yearly_price: 40000, checkout_mode: 'manual', allowed_methods: ['pk_ep', 'pk_bah'], polar_url: '', polar_6m_url: '', polar_yearly_url: '', paddle_url: '', paddle_6m_url: '', paddle_yearly_url: '' },
      PK_OLEVELS: { label: 'Pakistan / Global (Cambridge O & A Levels)', country: 'PK', currency: 'Rs.', setup_fee: 0, max_students: 0, price: 6000, six_month_price: 32000, yearly_price: 60000, checkout_mode: 'both', allowed_methods: [], polar_url: '', polar_6m_url: '', polar_yearly_url: '', paddle_url: '', paddle_6m_url: '', paddle_yearly_url: '' },
      US_K12: { label: 'USA (K-12 System)', country: 'US', currency: '$', setup_fee: 0, max_students: 0, price: 39, six_month_price: 210, yearly_price: 390, checkout_mode: 'both', allowed_methods: [], polar_url: '', polar_6m_url: '', polar_yearly_url: '', paddle_url: '', paddle_6m_url: '', paddle_yearly_url: '' },
      ME_INTL: { label: 'Middle East (UAE, KSA, Qatar, Kuwait, Oman, Bahrain, Jordan, Egypt)', country: 'ME', currency: '$', setup_fee: 0, max_students: 0, price: 39, six_month_price: 210, yearly_price: 390, checkout_mode: 'both', allowed_methods: [], polar_url: '', polar_6m_url: '', polar_yearly_url: '', paddle_url: '', paddle_6m_url: '', paddle_yearly_url: '' },
      UK_GCSE: { label: 'United Kingdom (GCSE / A-Level)', country: 'UK', currency: '£', setup_fee: 0, max_students: 0, price: 35, six_month_price: 189, yearly_price: 350, checkout_mode: 'both', allowed_methods: [], polar_url: '', polar_6m_url: '', polar_yearly_url: '', paddle_url: '', paddle_6m_url: '', paddle_yearly_url: '' },
      IN_CBSE: { label: 'India (CBSE / ICSE)', country: 'IN', currency: '₹', setup_fee: 0, max_students: 0, price: 1999, six_month_price: 10999, yearly_price: 19990, checkout_mode: 'both', allowed_methods: [], polar_url: '', polar_6m_url: '', polar_yearly_url: '', paddle_url: '', paddle_6m_url: '', paddle_yearly_url: '' },
      CUSTOM: { label: 'Global / Custom Academy', country: 'INTL', currency: '$', setup_fee: 0, max_students: 0, price: 29, six_month_price: 159, yearly_price: 290, checkout_mode: 'both', allowed_methods: [], polar_url: '', polar_6m_url: '', polar_yearly_url: '', paddle_url: '', paddle_6m_url: '', paddle_yearly_url: '' }
    }
  };

  const SYSTEM_TEMPLATES = {
    PK_BOARDS: { country: 'PK', currency: 'Rs.', id_label: 'Parent CNIC', login_key_type: 'cnic', attendance_mode: 'daily', weekend_days: 'Sunday', classes: ['Playgroup', 'Nursery', 'Prep', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], exams: ['1st Term', '2nd Term', '3rd Term', 'Send-Up Exam', 'Annual Board Exam (9th-10th)', ...MONTHS.map(m => `${m} Test`)], grading: [{ min: 90, max: 100, grade: 'A+', color: '#16a34a' }, { min: 80, max: 89, grade: 'A', color: '#10b981' }, { min: 70, max: 79, grade: 'B', color: '#3b82f6' }, { min: 60, max: 69, grade: 'C', color: '#f59e0b' }, { min: 50, max: 59, grade: 'D', color: '#f97316' }, { min: 40, max: 49, grade: 'E', color: '#dc2626' }, { min: 0, max: 39, grade: 'F', color: '#991b1b' }], subjectsByClass: null },
    PK_OLEVELS: { country: 'PK', currency: 'Rs.', id_label: 'Parent CNIC', login_key_type: 'cnic', attendance_mode: 'subject', weekend_days: 'Saturday,Sunday', classes: ['Playgroup', 'Nursery', 'Prep', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Pre-O', 'O-Level I', 'O-Level II', 'O-Level III'], exams: ['1st Term', '2nd Term', 'Mid-Term Exam', 'Send-Up Exam', 'Mock Exam', 'CAIE O-Level Exam', ...MONTHS.map(m => `${m} Test`)], grading: [{ min: 90, max: 100, grade: 'A*', color: '#16a34a' }, { min: 80, max: 89, grade: 'A', color: '#10b981' }, { min: 70, max: 79, grade: 'B', color: '#3b82f6' }, { min: 60, max: 69, grade: 'C', color: '#f59e0b' }, { min: 50, max: 59, grade: 'D', color: '#f97316' }, { min: 40, max: 49, grade: 'E', color: '#dc2626' }, { min: 0, max: 39, grade: 'U', color: '#991b1b' }], subjectsByClass: c => { if (['Playgroup', 'Nursery', 'Prep'].includes(c)) return ['English', 'Urdu', 'Mathematics', 'Art & Rhymes', 'General Knowledge']; if (/^Grade [1-5]$/i.test(c)) return ['English', 'Urdu', 'Mathematics', 'Science', 'Islamiat', 'Social Studies', 'Computer']; if (/^Grade [6-8]$|^Pre-O$/i.test(c)) return ['English', 'Mathematics', 'Urdu', 'Science', 'History', 'Geography', 'Islamiat', 'Computer']; if (c === 'O-Level I') return ['English (1123)', 'Mathematics D (4024)', 'Urdu (3248)', 'Islamiat (2058)', 'Pak Studies (2059)', 'Physics (5054)', 'Chemistry (5070)', 'Biology (5090)', 'Computer Science (2210)', 'Accounting (7707)', 'Business Studies (7115)']; if (c === 'O-Level II') return ['English (1123)', 'Mathematics D (4024)', 'Urdu (3248)', 'Islamiat (2058)', 'Pak Studies (2059)', 'Physics (5054)', 'Chemistry (5070)', 'Biology (5090)', 'Computer Science (2210)', 'Accounting (7707)', 'Business Studies (7115)', 'Economics (2281)']; if (c === 'O-Level III') return ['English (1123)', 'Mathematics D (4024)', 'Physics (5054)', 'Chemistry (5070)', 'Biology (5090)', 'Computer Science (2210)', 'Accounting (7707)', 'Business Studies (7115)', 'Economics (2281)']; if (c === 'AS Level') return ['General Paper', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Accounting', 'Business', 'Economics']; return ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Accounting', 'Business', 'Economics']; } },
    US_K12: { country: 'US', currency: '$', id_label: 'Parent Email / Family ID', login_key_type: 'email', attendance_mode: 'period', weekend_days: 'Saturday,Sunday', classes: ['Pre-K', 'Kindergarten', ...Array.from({ length: 10 }, (_, i) => `Grade ${i + 1}`)], exams: ['Quarter 1', 'Quarter 2', 'Mid-Term Exam', 'Quarter 3', 'Quarter 4', 'Final Exam', 'State Assessment', ...MONTHS.map(m => `${m} Quiz`)], grading: [{ min: 93, max: 100, grade: 'A', color: '#16a34a' }, { min: 90, max: 92, grade: 'A-', color: '#10b981' }, { min: 87, max: 89, grade: 'B+', color: '#22c55e' }, { min: 83, max: 86, grade: 'B', color: '#3b82f6' }, { min: 80, max: 82, grade: 'B-', color: '#6366f1' }, { min: 70, max: 79, grade: 'C', color: '#f59e0b' }, { min: 60, max: 69, grade: 'D', color: '#f97316' }, { min: 0, max: 59, grade: 'F', color: '#dc2626' }], subjectsByClass: c => { if (['Pre-K', 'Kindergarten'].includes(c)) return ['English Language Arts', 'Basic Math', 'Science Exploration', 'Art & Music', 'Physical Education']; const g = parseInt(String(c).replace(/\D/g, ''), 10) || 1; if (g <= 5) return ['English Language Arts', 'Mathematics', 'Science', 'Social Studies', 'Computer Science', 'Art', 'Physical Education']; if (g <= 8) return ['English Language Arts', 'Pre-Algebra / Math', 'Earth & Life Science', 'US History', 'World Geography', 'Computer Science', 'Physical Education']; return ['English', 'Algebra I / II', 'Geometry', 'Calculus', 'Biology', 'Chemistry', 'Physics', 'US History', 'World History', 'Computer Science', 'Spanish / Elective']; } },
    ME_INTL: { country: 'ME', currency: '$', id_label: 'Emirates ID / Iqama', login_key_type: 'national_id', attendance_mode: 'daily', weekend_days: 'Friday,Saturday', classes: ['KG 1', 'KG 2', ...Array.from({ length: 10 }, (_, i) => `Grade ${i + 1}`)], exams: ['Term 1 Exam', 'Term 2 Exam', 'Term 3 Exam', 'Mid-Term Assessment', 'Ministry Final Exam (Grade 1-10)', ...MONTHS.map(m => `${m} Assessment`)], grading: [{ min: 90, max: 100, grade: 'A+', color: '#16a34a' }, { min: 80, max: 89, grade: 'A', color: '#10b981' }, { min: 70, max: 79, grade: 'B', color: '#3b82f6' }, { min: 60, max: 69, grade: 'C', color: '#f59e0b' }, { min: 50, max: 59, grade: 'D', color: '#f97316' }, { min: 0, max: 49, grade: 'F', color: '#dc2626' }], subjectsByClass: c => { if (['KG 1', 'KG 2'].includes(c)) return ['English', 'Arabic', 'Mathematics', 'Science', 'Islamic Studies', 'Art & Play']; const g = parseInt(String(c).replace(/\D/g, ''), 10) || 1; if (g <= 8) return ['English', 'Arabic', 'Islamic Education', 'Mathematics', 'Science', 'Social Studies', 'Moral Education', 'ICT']; return ['English', 'Arabic', 'Islamic Education', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Business Studies', 'Economics']; } },
    UK_GCSE: { country: 'UK', currency: '£', id_label: 'Parent Phone / UPN', login_key_type: 'phone', attendance_mode: 'period', weekend_days: 'Saturday,Sunday', classes: ['Reception', ...Array.from({ length: 10 }, (_, i) => `Year ${i + 1}`)], exams: ['Autumn Term', 'Spring Term', 'Summer Term', 'Half-Term Assessment', 'Mock Exam', 'SATs / GCSE (Year 10)', ...MONTHS.map(m => `${m} Test`)], grading: [{ min: 90, max: 100, grade: '9 (A*)', color: '#16a34a' }, { min: 80, max: 89, grade: '8 (A*)', color: '#10b981' }, { min: 70, max: 79, grade: '7 (A)', color: '#3b82f6' }, { min: 60, max: 69, grade: '6 (B)', color: '#6366f1' }, { min: 50, max: 59, grade: '5 (C+)', color: '#f59e0b' }, { min: 40, max: 49, grade: '4 (C)', color: '#f97316' }, { min: 0, max: 39, grade: 'U', color: '#dc2626' }], subjectsByClass: c => { const y = parseInt(String(c).replace(/\D/g, ''), 10) || 0; if (y <= 6) return ['English', 'Mathematics', 'Science', 'Computing', 'History', 'Geography', 'Art & Design', 'PE']; return ['English Literature', 'English Language', 'Mathematics', 'Biology', 'Chemistry', 'Physics', 'Computer Science', 'History', 'Geography', 'French / Spanish', 'Business']; } },
    IN_CBSE: { country: 'IN', currency: '₹', id_label: 'Parent Phone / Aadhaar', login_key_type: 'phone', attendance_mode: 'daily', weekend_days: 'Sunday', classes: ['Nursery', 'LKG', 'UKG', ...Array.from({ length: 10 }, (_, i) => `Class ${i + 1}`)], exams: ['Periodic Test 1', 'Half-Yearly Exam', 'Periodic Test 2', 'Annual Exam', 'Pre-Board', 'CBSE Board Exam (Class 10)', ...MONTHS.map(m => `${m} Test`)], grading: [{ min: 91, max: 100, grade: 'A1', color: '#16a34a' }, { min: 81, max: 90, grade: 'A2', color: '#10b981' }, { min: 71, max: 80, grade: 'B1', color: '#3b82f6' }, { min: 61, max: 70, grade: 'B2', color: '#6366f1' }, { min: 51, max: 60, grade: 'C1', color: '#f59e0b' }, { min: 41, max: 50, grade: 'C2', color: '#f97316' }, { min: 33, max: 40, grade: 'D', color: '#dc2626' }, { min: 0, max: 32, grade: 'E', color: '#991b1b' }], subjectsByClass: c => { if (['Nursery', 'LKG', 'UKG'].includes(c)) return ['English', 'Hindi', 'Maths', 'Rhymes & Drawing']; const g = parseInt(String(c).replace(/\D/g, ''), 10) || 1; if (g <= 5) return ['English', 'Hindi', 'Mathematics', 'EVS', 'Computer', 'GK']; if (g <= 10) return ['English', 'Hindi', 'Mathematics', 'Science', 'Social Science', 'Computer Applications', 'Sanskrit']; return ['English', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Accountancy', 'Business Studies', 'Economics']; } },
    CUSTOM: { country: 'INTL', currency: '$', id_label: 'Parent Family ID', login_key_type: 'family_id', attendance_mode: 'daily', weekend_days: 'Saturday,Sunday', classes: ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10'], exams: ['Term 1', 'Term 2', 'Mid-Term', 'Final Exam', ...MONTHS.map(m => `${m} Test`)], grading: [{ min: 90, max: 100, grade: 'A+', color: '#16a34a' }, { min: 80, max: 89, grade: 'A', color: '#10b981' }, { min: 70, max: 79, grade: 'B', color: '#3b82f6' }, { min: 60, max: 69, grade: 'C', color: '#f59e0b' }, { min: 50, max: 59, grade: 'D', color: '#f97316' }, { min: 0, max: 49, grade: 'F', color: '#dc2626' }], subjectsByClass: () => ['English', 'Mathematics', 'Science', 'Social Studies', 'Computer'] }
  };

  function cycleMonths(c) { return c === '5years' ? 60 : (c === 'yearly' ? 12 : (c === '6months' ? 6 : 1)); }
  function addMonthsSafe(baseStr, months) { const [y, m, d] = String(baseStr).slice(0, 10).split('-').map(Number), dt = new Date(Date.UTC(y, (m - 1) + months, 1)), maxD = new Date(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth() + 1, 0)).getUTCDate(); dt.setUTCDate(Math.min(d || 1, maxD)); return dt.toISOString().slice(0, 10); }
  function calcNextDueDate(curDue, planStatus, cycle) { const todayStr = new Date().toISOString().slice(0, 10), cur = String(curDue || '').slice(0, 10), keep = (planStatus === 'paid' || planStatus === 'active') && cur && cur > todayStr; return addMonthsSafe(keep ? cur : todayStr, cycleMonths(cycle)); }
  function cycleLabel(c) { return c === '5years' ? '5-Year Plan' : (c === 'yearly' ? '1-Year Plan' : (c === '6months' ? '6-Month Plan' : `${MONTHS[new Date().getMonth()]}`)); }
  function calcDiscountedCycle(base1M, c, disc) {
    const p = Number(base1M) || 4000, d = disc || DEFAULT_CONFIG.discounts;
    if (d.mode === 'percent') {
      if (c === '5years') return Math.max(0, Math.round(p * 60 * (1 - (Number(d.five_year_pct) || 0) / 100)));
      if (c === 'yearly') return Math.max(0, Math.round(p * 12 * (1 - (Number(d.yearly_pct) || 0) / 100)));
      if (c === '6months') return Math.max(0, Math.round(p * 6 * (1 - (Number(d.six_month_pct) || 0) / 100)));
      return p;
    }
    if (c === '5years') return Math.max(0, Math.round(p * Math.max(1, 60 - (Number(d.five_year_val) ?? 10))));
    if (c === 'yearly') return Math.max(0, Math.round(p * Math.max(1, 12 - (Number(d.yearly_val) ?? 1))));
    if (c === '6months') return Math.max(0, Math.round(p * Math.max(1, 6 - (Number(d.six_month_val) || 0))));
    return p;
  }
  function calcPriceForCycle(pInfo, c) { const p = Number(pInfo?.price) || 4000; if (c === '5years') return Number(pInfo?.five_year_price) || p * 50; if (c === 'yearly') return Number(pInfo?.yearly_price) || p * 11; if (c === '6months') return Number(pInfo?.six_month_price) || p * 6; return p; }
  function daysDiffFromToday(dateStr) { const d = String(dateStr || '').slice(0, 10); if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return 9999; const t = new Date().toISOString().slice(0, 10); return Math.round((new Date(d + 'T00:00:00Z') - new Date(t + 'T00:00:00Z')) / 86400000); }

  let saasInitDone = false;
  async function ensureSaasMaster() {
    await masterReady;
    if (saasInitDone) return;
    await masterDb.batch([
      `CREATE TABLE IF NOT EXISTS saas_config(key TEXT PRIMARY KEY, value TEXT)`,
      `CREATE TABLE IF NOT EXISTS payment_requests(id INTEGER PRIMARY KEY AUTOINCREMENT, school_id INTEGER, school_name TEXT, school_slug TEXT, country TEXT, system_type TEXT, billing_cycle TEXT DEFAULT 'monthly', amount REAL, currency TEXT, method TEXT, trx_id TEXT, proof_image TEXT, note TEXT, status TEXT DEFAULT 'pending', created_at TEXT, reviewed_at TEXT)`,
      `CREATE TABLE IF NOT EXISTS pending_signups(id INTEGER PRIMARY KEY AUTOINCREMENT, ref_code TEXT UNIQUE, name TEXT, slug TEXT, system_type TEXT, country TEXT, currency TEXT, billing_cycle TEXT, amount REAL, phone TEXT, email TEXT, logo TEXT, admin_name TEXT, admin_user TEXT, admin_pass_hash TEXT, admin_pass_enc TEXT, pay_method TEXT, trx_id TEXT, proof_image TEXT, status TEXT DEFAULT 'pending', created_at TEXT, reviewed_at TEXT, approved_school_id INTEGER)`,
      `CREATE TABLE IF NOT EXISTS saas_support_chats(id INTEGER PRIMARY KEY AUTOINCREMENT, school_id INTEGER, visitor_key TEXT, school_name TEXT, school_slug TEXT, sender_role TEXT, sender_name TEXT, message TEXT, is_read INTEGER DEFAULT 0, created_at TEXT)`,
      `CREATE TABLE IF NOT EXISTS saas_media(id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, media_type TEXT, view_type TEXT DEFAULT 'pc', media_url TEXT, media_data TEXT, description TEXT, created_at TEXT)`,
      `CREATE TABLE IF NOT EXISTS saas_push_subs(id INTEGER PRIMARY KEY AUTOINCREMENT, sub_key TEXT UNIQUE, role TEXT, school_id INTEGER, user_key TEXT, subscription TEXT, last_title TEXT, last_body TEXT, last_url TEXT, created_at TEXT)`,
      `CREATE TABLE IF NOT EXISTS saas_leads(id INTEGER PRIMARY KEY AUTOINCREMENT, lead_type TEXT, name TEXT, school_name TEXT, school_slug TEXT, whatsapp TEXT, country TEXT, system_type TEXT, email TEXT, created_at TEXT)`,
      `CREATE TABLE IF NOT EXISTS saas_sales_team(id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT UNIQUE, name TEXT, whatsapp TEXT, email TEXT, country TEXT, commission_pct REAL DEFAULT 20, status TEXT DEFAULT 'pending', note TEXT, created_at TEXT, approved_at TEXT)`,
      `CREATE TABLE IF NOT EXISTS saas_sales_withdrawals(id INTEGER PRIMARY KEY AUTOINCREMENT, partner_id INTEGER, partner_code TEXT, partner_name TEXT, currency TEXT, amount REAL, payout_method TEXT, payout_account TEXT, status TEXT DEFAULT 'pending', trx_id TEXT DEFAULT '', proof_image TEXT DEFAULT '', admin_note TEXT DEFAULT '', created_at TEXT, reviewed_at TEXT)`,
      `CREATE TABLE IF NOT EXISTS saas_super_ledger(id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT, title TEXT, category TEXT, currency TEXT DEFAULT '$', amount REAL, date TEXT, note TEXT, created_at TEXT)`,
      `CREATE TABLE IF NOT EXISTS saas_class_requests(id INTEGER PRIMARY KEY AUTOINCREMENT, school_id INTEGER, school_name TEXT, school_slug TEXT, system_type TEXT, currency TEXT, requested_classes TEXT, admin_note TEXT, pricing_type TEXT DEFAULT 'pending', amount REAL DEFAULT 0, pay_method TEXT DEFAULT '', trx_id TEXT DEFAULT '', proof_image TEXT DEFAULT '', superadmin_note TEXT DEFAULT '', status TEXT DEFAULT 'pending', created_at TEXT, reviewed_at TEXT)`
    ], 'write');
    for (const sql of [`ALTER TABLE super_schools ADD COLUMN country TEXT DEFAULT 'PK'`,`ALTER TABLE super_schools ADD COLUMN system_type TEXT DEFAULT 'PK_BOARDS'`,`ALTER TABLE super_schools ADD COLUMN currency TEXT DEFAULT 'Rs.'`,`ALTER TABLE super_schools ADD COLUMN plan_status TEXT DEFAULT 'active'`,`ALTER TABLE super_schools ADD COLUMN plan_cycle TEXT DEFAULT 'monthly'`,`ALTER TABLE super_schools ADD COLUMN trial_ends_at TEXT`,`ALTER TABLE super_schools ADD COLUMN apk_status TEXT DEFAULT 'none'`,`ALTER TABLE super_schools ADD COLUMN last_apk_build_at TEXT`,`ALTER TABLE super_schools ADD COLUMN ref_code TEXT`,`ALTER TABLE super_schools ADD COLUMN ip_country TEXT DEFAULT ''`,`ALTER TABLE super_schools ADD COLUMN last_ip_country TEXT DEFAULT ''`,`ALTER TABLE super_schools ADD COLUMN last_ip_seen_at TEXT DEFAULT ''`,`ALTER TABLE super_schools ADD COLUMN max_students INTEGER DEFAULT 0`,`ALTER TABLE super_schools ADD COLUMN tier_name TEXT DEFAULT ''`,`ALTER TABLE super_schools ADD COLUMN over_limit_spotted INTEGER DEFAULT 0`,`ALTER TABLE super_schools ADD COLUMN over_limit_count INTEGER DEFAULT 0`,`ALTER TABLE pending_signups ADD COLUMN ip_country TEXT DEFAULT ''`,`ALTER TABLE pending_signups ADD COLUMN tier_id TEXT DEFAULT ''`,`ALTER TABLE pending_signups ADD COLUMN max_students INTEGER DEFAULT 0`,`ALTER TABLE payment_requests ADD COLUMN tier_id TEXT DEFAULT ''`,`ALTER TABLE payment_requests ADD COLUMN max_students INTEGER DEFAULT 0`,`ALTER TABLE school_payments ADD COLUMN status TEXT DEFAULT 'active'`,`ALTER TABLE payment_requests ADD COLUMN billing_cycle TEXT DEFAULT 'monthly'`,`ALTER TABLE pending_signups ADD COLUMN proof_image TEXT`,`ALTER TABLE pending_signups ADD COLUMN admin_pass_enc TEXT`,`ALTER TABLE saas_support_chats ADD COLUMN visitor_key TEXT`,`ALTER TABLE saas_support_chats ADD COLUMN is_read INTEGER DEFAULT 0`,`ALTER TABLE saas_support_chats ADD COLUMN media_type TEXT DEFAULT ''`,`ALTER TABLE saas_support_chats ADD COLUMN media_data TEXT DEFAULT ''`,`ALTER TABLE saas_support_chats ADD COLUMN hidden_for TEXT DEFAULT ''`, `ALTER TABLE pending_signups ADD COLUMN sales_code TEXT DEFAULT ''`, `ALTER TABLE super_schools ADD COLUMN sales_code TEXT DEFAULT ''`, `ALTER TABLE school_payments ADD COLUMN sales_code TEXT DEFAULT ''`, `ALTER TABLE saas_sales_team ADD COLUMN commission_pct REAL DEFAULT 20`, `ALTER TABLE saas_sales_team ADD COLUMN note TEXT DEFAULT ''`, `ALTER TABLE saas_sales_team ADD COLUMN payout_method TEXT DEFAULT ''`, `ALTER TABLE saas_sales_team ADD COLUMN payout_account TEXT DEFAULT ''`, `ALTER TABLE saas_push_subs ADD COLUMN last_icon TEXT DEFAULT ''`, `ALTER TABLE saas_sales_team ADD COLUMN pass_hash TEXT DEFAULT ''`, `ALTER TABLE saas_sales_team ADD COLUMN pass_enc TEXT DEFAULT ''`, `ALTER TABLE saas_sales_team ADD COLUMN payout_methods TEXT DEFAULT '[]'`, `ALTER TABLE saas_sales_team ADD COLUMN install_commission_pct REAL`, `ALTER TABLE pending_signups ADD COLUMN setup_fee REAL DEFAULT 0`, `ALTER TABLE school_payments ADD COLUMN install_fee REAL DEFAULT 0`, `ALTER TABLE super_schools ADD COLUMN tier_id TEXT DEFAULT ''`,`ALTER TABLE super_schools ADD COLUMN parent_school_id INTEGER DEFAULT 0`,`ALTER TABLE super_schools ADD COLUMN branch_name TEXT DEFAULT ''`,`ALTER TABLE super_schools ADD COLUMN hq_access_enabled INTEGER DEFAULT 0`,`ALTER TABLE sessions ADD COLUMN hq_origin_school_id INTEGER DEFAULT 0`]) { try { await masterDb.execute(sql); } catch (e) {} }
    saasInitDone = true;
  }

  function normalizeWhatsapp(raw) {
    let s = String(raw || '').trim().replace(/[\s\-()]/g, '');
    if (s.startsWith('00')) s = '+' + s.slice(2);
    else if (/^03\d{9}$/.test(s)) s = '+92' + s.slice(1);
    else if (/^923\d{9}$/.test(s)) s = '+' + s;
    else if (/^\d{10,15}$/.test(s) && !s.startsWith('+')) s = '+' + s;
    const digits = s.replace(/\D/g, '');
    return { ok: digits.length >= 10 && digits.length <= 15, value: s };
  }

  app.use('/api/login', async (req, res, next) => {
    try {
     if (req.method === 'POST') {
        const scPre = await resolveSchool(req);
        if (scPre && scPre.plan_status === 'trial' && scPre.trial_ends_at && Date.now() > new Date(scPre.trial_ends_at).getTime()) {
          const cfgPre = await getConfig();
          if (cfgPre.auto_lock_expired && scPre.status !== 'locked') {
            await masterDb.execute({ sql: "UPDATE super_schools SET status='locked' WHERE id=?", args: [scPre.id] });
            await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role!='SuperAdmin'", args: [scPre.id] }).catch(() => {});
            scPre.status = 'locked';
          }
        }
      }
      if (req.method === 'POST' && req.body?.role === 'Parent') {
        const sc = await resolveSchool(req);
        if (sc) {
          const sdb = await getSchoolClient(sc); await ensureSchoolSaasMeta(sdb);
          const meta = (await sdb.execute('SELECT login_key_type FROM school ORDER BY id ASC LIMIT 1')).rows[0];
          if ((meta?.login_key_type || 'cnic') === 'cnic') {
            const key = String(req.body.user || req.body.cnic || req.body.username || '').trim();
            if (!/^\d{13}$/.test(key)) return res.status(400).json({ error: 'Parent CNIC must be exactly 13 digits (numbers only, no dashes).' });
          }
        }
      }
    } catch (e) {}
    next();
  });

  const normCls = s => String(s || '').trim().replace(/\s+/g, ' ');

  function getCountryDefaultSubjectsForClass(sys, className) {
    const cn = normCls(className), tpl = SYSTEM_TEMPLATES[sys] || SYSTEM_TEMPLATES.PK_BOARDS;
    if (sys === 'PK_BOARDS') {
      if (['Playgroup', 'Nursery', 'Prep', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].includes(cn)) return [];
      if (/ics|computer/i.test(cn)) return ['English', 'Urdu', 'Islamiat', 'Computer Science', 'Mathematics', 'Physics', 'Statistics'];
      if (/med|bio/i.test(cn)) return ['English', 'Urdu', 'Islamiat', 'Biology', 'Chemistry', 'Physics'];
      if (/eng|fsc/i.test(cn)) return ['English', 'Urdu', 'Islamiat', 'Mathematics', 'Chemistry', 'Physics'];
      if (/com|i\.?com/i.test(cn)) return ['English', 'Urdu', 'Islamiat', 'Accounting', 'Economics', 'Business Math', 'Commerce'];
      if (/hifz|quran|nazra/i.test(cn)) return ['Hifz-ul-Quran', 'Tajweed', 'Islamiat', 'Urdu', 'English', 'Mathematics'];
      return ['English', 'Urdu', 'Islamiat', 'Mathematics', 'General Science'];
    }
    if (typeof tpl.subjectsByClass === 'function') {
      const hasNum = /\d+/.test(cn);
      if (!hasNum && /senior|high|honors|ap\b|diploma|sixth|a-?level|ib\b|college|prep/i.test(cn)) {
        return tpl.subjectsByClass(sys === 'UK_GCSE' ? 'Year 12' : sys === 'IN_CBSE' ? 'Class 12' : 'Grade 12');
      }
      return tpl.subjectsByClass(cn);
    }
    if (tpl.subjectsByClass && tpl.subjectsByClass[cn]) return tpl.subjectsByClass[cn];
    if (sys === 'PK_OLEVELS') return ['English (1123)', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science'];
    return ['English', 'Mathematics', 'Science'];
  }

  async function getAllowedClassesForSchool(db, sc) {
    await ensureSchoolSaasMeta(db);
    const meta = (await db.execute('SELECT system_type, login_key_type, id_label FROM school ORDER BY id ASC LIMIT 1')).rows[0] || {};
    const sys = meta.system_type || sc?.system_type || 'PK_BOARDS';
    const tpl = SYSTEM_TEMPLATES[sys] || SYSTEM_TEMPLATES.PK_BOARDS;
    const base = tpl.classes || [];
    const csRows = (await db.execute("SELECT class, subject FROM custom_subjects WHERE class IN ('__CLASS__','__DEL_CLASS__')")).rows;
    const delSet = new Set(csRows.filter(r => r.class === '__DEL_CLASS__').map(r => normCls(r.subject).toLowerCase()));
    const cust = csRows.filter(r => r.class === '__CLASS__').map(r => normCls(r.subject)).filter(Boolean);
    const allowed = [], lookup = new Map();
    for (const c of [...base.filter(x => !delSet.has(normCls(x).toLowerCase())), ...cust]) {
      const clean = normCls(c), low = clean.toLowerCase();
      if (clean && !lookup.has(low)) { lookup.set(low, clean); allowed.push(clean); }
    }
    return { sys, keyType: meta.login_key_type || tpl.login_key_type || 'cnic', idLabel: meta.id_label || tpl.id_label || 'Parent ID', allowed, lookup };
  }

  async function applyClassesToSchoolDb(sc, classNames, action = 'add', defaultSubjects = []) {
    const sdb = await getSchoolClient(sc);
    await ensureSchoolSaasMeta(sdb);
    const cleanNames = [...new Set((Array.isArray(classNames) ? classNames : String(classNames || '').split(',')).map(normCls).filter(Boolean))];
    if (!cleanNames.length) return 0;
    const { sys } = await getAllowedClassesForSchool(sdb, sc);
    const tpl = SYSTEM_TEMPLATES[sys] || SYSTEM_TEMPLATES.PK_BOARDS;
    const manualSubs = (Array.isArray(defaultSubjects) ? defaultSubjects : String(defaultSubjects || '').split(',')).map(normCls).filter(Boolean);
    for (const cn of cleanNames) {
      if (action === 'remove') {
        await sdb.execute({ sql: "DELETE FROM custom_subjects WHERE class='__CLASS__' AND LOWER(TRIM(subject))=LOWER(?)", args: [cn] });
        if ((tpl.classes || []).some(b => normCls(b).toLowerCase() === cn.toLowerCase())) {
          const exDel = await sdb.execute({ sql: "SELECT id FROM custom_subjects WHERE class='__DEL_CLASS__' AND LOWER(TRIM(subject))=LOWER(?)", args: [cn] });
          if (!exDel.rows.length) await sdb.execute({ sql: "INSERT INTO custom_subjects(class,subject) VALUES('__DEL_CLASS__',?)", args: [cn] });
        }
      } else {
        await sdb.execute({ sql: "DELETE FROM custom_subjects WHERE class='__DEL_CLASS__' AND LOWER(TRIM(subject))=LOWER(?)", args: [cn] });
        const inBase = (tpl.classes || []).some(b => normCls(b).toLowerCase() === cn.toLowerCase());
        const ex = await sdb.execute({ sql: "SELECT id FROM custom_subjects WHERE class='__CLASS__' AND LOWER(TRIM(subject))=LOWER(?)", args: [cn] });
        if (!inBase && !ex.rows.length) await sdb.execute({ sql: "INSERT INTO custom_subjects(class,subject) VALUES('__CLASS__',?)", args: [cn] });
        const subsToAdd = manualSubs.length ? manualSubs : getCountryDefaultSubjectsForClass(sys, cn);
        if (subsToAdd.length) {
          const exSubCnt = Number((await sdb.execute({ sql: "SELECT COUNT(*) c FROM custom_subjects WHERE LOWER(TRIM(class))=LOWER(?)", args: [cn] })).rows[0]?.c || 0);
          if (manualSubs.length || exSubCnt === 0) {
            for (const sb of subsToAdd) {
              const exSub = await sdb.execute({ sql: 'SELECT id FROM custom_subjects WHERE LOWER(TRIM(class))=LOWER(?) AND LOWER(TRIM(subject))=LOWER(?)', args: [cn, sb] });
              if (!exSub.rows.length) await sdb.execute({ sql: 'INSERT INTO custom_subjects(class,subject) VALUES(?,?)', args: [cn, sb] });
            }
          }
        }
      }
    }
    return cleanNames.length;
  }

  async function renameClassInSchoolDb(sc, oldName, newName) {
    const sdb = await getSchoolClient(sc);
    await ensureSchoolSaasMeta(sdb);
    const oldClean = normCls(oldName), newClean = normCls(newName);
    if (!oldClean || !newClean) throw new Error('Both old and new class names are required');
    if (oldClean === newClean) throw new Error('New class name is same as current');
    const { sys } = await getAllowedClassesForSchool(sdb, sc);
    const tpl = SYSTEM_TEMPLATES[sys] || SYSTEM_TEMPLATES.PK_BOARDS;
    const oldIsBase = (tpl.classes || []).some(b => normCls(b).toLowerCase() === oldClean.toLowerCase());
    const newIsBase = (tpl.classes || []).some(b => normCls(b).toLowerCase() === newClean.toLowerCase());

    await sdb.execute({ sql: "DELETE FROM custom_subjects WHERE class='__CLASS__' AND LOWER(TRIM(subject))=LOWER(?)", args: [oldClean] });
    if (oldIsBase && oldClean.toLowerCase() !== newClean.toLowerCase()) {
      const exDel = await sdb.execute({ sql: "SELECT id FROM custom_subjects WHERE class='__DEL_CLASS__' AND LOWER(TRIM(subject))=LOWER(?)", args: [oldClean] });
      if (!exDel.rows.length) await sdb.execute({ sql: "INSERT INTO custom_subjects(class,subject) VALUES('__DEL_CLASS__',?)", args: [oldClean] });
    }
    await sdb.execute({ sql: "DELETE FROM custom_subjects WHERE class='__DEL_CLASS__' AND LOWER(TRIM(subject))=LOWER(?)", args: [newClean] });
    if (!newIsBase) {
      const exNew = await sdb.execute({ sql: "SELECT id FROM custom_subjects WHERE class='__CLASS__' AND LOWER(TRIM(subject))=LOWER(?)", args: [newClean] });
      if (!exNew.rows.length) await sdb.execute({ sql: "INSERT INTO custom_subjects(class,subject) VALUES('__CLASS__',?)", args: [newClean] });
    }
    await sdb.execute({ sql: "UPDATE custom_subjects SET class=? WHERE class NOT IN ('__CLASS__','__DEL_CLASS__') AND LOWER(TRIM(class))=LOWER(?)", args: [newClean, oldClean] }).catch(() => {});
    await sdb.execute({ sql: 'UPDATE deleted_default_subjects SET class=? WHERE LOWER(TRIM(class))=LOWER(?)', args: [newClean, oldClean] }).catch(() => {});
    await sdb.execute({ sql: 'UPDATE renamed_default_subjects SET class=? WHERE LOWER(TRIM(class))=LOWER(?)', args: [newClean, oldClean] }).catch(() => {});
    await sdb.execute({ sql: 'UPDATE students SET class=? WHERE LOWER(TRIM(class))=LOWER(?)', args: [newClean, oldClean] }).catch(() => {});
    await sdb.execute({ sql: 'UPDATE records SET class=? WHERE LOWER(TRIM(class))=LOWER(?)', args: [newClean, oldClean] }).catch(() => {});
    await sdb.execute({ sql: 'UPDATE fees SET class=? WHERE LOWER(TRIM(class))=LOWER(?)', args: [newClean, oldClean] }).catch(() => {});
    sendWebPushToTargets("role='Admin' AND school_id=?", [sc.id], '✏️ Class Renamed', `"${oldClean}" → "${newClean}"`, `/?school=${sc.slug}`).catch(() => {});
  }

  app.locals.validateStudentClass = async (db, sc, rawClass) => {
    const { sys, allowed, lookup } = await getAllowedClassesForSchool(db, sc);
    const canonical = lookup.get(normCls(rawClass).toLowerCase());
    if (!canonical) return { ok: false, error: `Class "${normCls(rawClass)}" is not allowed for ${sys}. Allowed classes: ${allowed.join(', ')}` };
    return { ok: true, canonical };
  };

  app.locals.validateStudentPayload = async (req, rawRows, isUpdate = false) => {
    const sc = req.school || await resolveSchool(req);
    const sdb = req.db || (sc ? await getSchoolClient(sc) : null);
    if (!sdb || !sc) return { ok: false, status: 404, error: 'School not found' };
    const rows = Array.isArray(rawRows) ? rawRows.map(r => ({ ...r })) : [];
    if (!rows.length) return { ok: false, status: 400, error: 'No student data' };
    if (!isUpdate) {
      const maxSt = Number(sc.max_students) || 0;
      if (maxSt > 0) {
        const curCnt = Number((await sdb.execute('SELECT COUNT(*) c FROM students')).rows[0]?.c || 0);
        if (curCnt > maxSt) await masterDb.execute({ sql: 'UPDATE super_schools SET over_limit_spotted=1, over_limit_count=? WHERE id=?', args: [curCnt, sc.id] }).catch(() => {});
        if (curCnt + rows.length > maxSt) {
          await masterDb.execute({ sql: 'UPDATE super_schools SET over_limit_spotted=1, over_limit_count=? WHERE id=?', args: [Math.max(curCnt, curCnt + rows.length), sc.id] }).catch(() => {});
          return { ok: false, status: 403, error: `Student limit reached (${curCnt}/${maxSt} students allowed in your plan). Upgrade plan in App & Billing!` };
        }
      }
    }
    const { sys, keyType, idLabel, allowed, lookup } = await getAllowedClassesForSchool(sdb, sc);
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      if (!String(row.name || '').trim()) return { ok: false, status: 400, error: `Row ${i + 1}: Student Name is required.` };
      const rawCls = normCls(row.class), canonical = lookup.get(rawCls.toLowerCase());
      if (!canonical) return { ok: false, status: 400, error: `Row ${i + 1} (${row.name}): Class "${rawCls}" is not allowed for ${sys}. Exact allowed classes: ${allowed.join(', ')}. (Upgrade classes in Manage Classes)` };
      row.class = canonical;
      const keyVal = String(row.cnic || '').trim();
      if (keyType === 'cnic' && !/^\d{13}$/.test(keyVal)) return { ok: false, status: 400, error: `Row ${i + 1} (${row.name}): Pakistan ${idLabel} must be exactly 13 digits (numbers only).` };
      if (keyType === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(keyVal)) return { ok: false, status: 400, error: `Row ${i + 1} (${row.name}): Valid ${idLabel} (email) required.` };
      if (keyType === 'phone' && keyVal.replace(/\D/g, '').length < 7) return { ok: false, status: 400, error: `Row ${i + 1} (${row.name}): Valid ${idLabel} required.` };
      if (!keyVal) return { ok: false, status: 400, error: `Row ${i + 1} (${row.name}): ${idLabel} is required.` };
    }
    const excludeId = isUpdate ? Number(req.params?.id || 0) : 0;
    const exStudents = (await sdb.execute('SELECT id, name, class, roll, cnic FROM students')).rows;
    const seenStu = new Set(), seenRoll = new Set();
    for (const s of exStudents) {
      if (excludeId && Number(s.id) === excludeId) continue;
      seenStu.add(`${normCls(s.name).toLowerCase()}|${normCls(s.class).toLowerCase()}|${String(s.cnic || '').trim().toLowerCase()}`);
      const rl = String(s.roll || '').trim().toLowerCase();
      if (rl) seenRoll.add(`${normCls(s.class).toLowerCase()}|${rl}`);
    }
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i], sk = `${normCls(r.name).toLowerCase()}|${r.class.toLowerCase()}|${String(r.cnic || '').trim().toLowerCase()}`;
      if (seenStu.has(sk)) return { ok: false, status: 409, error: `Row ${i + 1} (${r.name}): Duplicate student already exists in Class ${r.class} with same ${idLabel}!` };
      seenStu.add(sk);
      const rl = String(r.roll || '').trim().toLowerCase();
      if (rl) {
        const rk = `${r.class.toLowerCase()}|${rl}`;
        if (seenRoll.has(rk)) return { ok: false, status: 409, error: `Row ${i + 1} (${r.name}): Roll No "${r.roll}" already exists in Class ${r.class}!` };
        seenRoll.add(rk);
      }
    }
    return { ok: true, rows };
  };
  const schoolMetaReady = new WeakSet();
  async function ensureSchoolSaasMeta(db) {
    if (schoolMetaReady.has(db)) return;
    for (const sql of [`ALTER TABLE school ADD COLUMN country TEXT DEFAULT 'PK'`,`ALTER TABLE school ADD COLUMN system_type TEXT DEFAULT 'PK_BOARDS'`,`ALTER TABLE school ADD COLUMN currency TEXT DEFAULT 'Rs.'`,`ALTER TABLE school ADD COLUMN id_label TEXT DEFAULT 'Parent CNIC'`,`ALTER TABLE school ADD COLUMN login_key_type TEXT DEFAULT 'cnic'`,`ALTER TABLE school ADD COLUMN attendance_mode TEXT DEFAULT 'daily'`,`ALTER TABLE school ADD COLUMN period_count INTEGER DEFAULT 8`,`ALTER TABLE school ADD COLUMN result_template TEXT DEFAULT 'classic-royal'`,`ALTER TABLE school ADD COLUMN voucher_template TEXT DEFAULT 'classic-official'`,`ALTER TABLE school ADD COLUMN stamp_image TEXT`,`ALTER TABLE school ADD COLUMN signature_image TEXT`,`ALTER TABLE school ADD COLUMN pc_hub_look TEXT DEFAULT 'real-glass'`,`ALTER TABLE school ADD COLUMN exams TEXT`,`ALTER TABLE school ADD COLUMN weekend_days TEXT DEFAULT 'Sunday'`,`ALTER TABLE school ADD COLUMN principal_name TEXT DEFAULT ''`,`ALTER TABLE school ADD COLUMN principal_message TEXT DEFAULT ''`,`ALTER TABLE admins ADD COLUMN pass_enc TEXT`,`ALTER TABLE teachers ADD COLUMN pass_enc TEXT`,`ALTER TABLE salaries ADD COLUMN teacher_name TEXT`,`ALTER TABLE salaries ADD COLUMN paid_by TEXT`,`ALTER TABLE teacher_attendance ADD COLUMN teacher_name TEXT`,`ALTER TABLE teacher_attendance ADD COLUMN note TEXT`]) { try { await db.execute(sql); } catch (e) {} }
    await db.batch([
      `CREATE TABLE IF NOT EXISTS school_chats(id INTEGER PRIMARY KEY AUTOINCREMENT, room_type TEXT, parent_cnic TEXT, parent_name TEXT, teacher_id INTEGER, teacher_name TEXT, sender_role TEXT, sender_name TEXT, message TEXT, is_read INTEGER DEFAULT 0, created_at TEXT)`,
      `CREATE TABLE IF NOT EXISTS school_complaints(id INTEGER PRIMARY KEY AUTOINCREMENT, student_id INTEGER, student_name TEXT, student_class TEXT, student_roll TEXT, parent_cnic TEXT, parent_name TEXT, filed_by_role TEXT, filed_by_name TEXT, category TEXT, priority TEXT DEFAULT 'Normal', subject TEXT, description TEXT, status TEXT DEFAULT 'Open', response TEXT, responded_by TEXT, created_at TEXT, updated_at TEXT)`,
      `CREATE TABLE IF NOT EXISTS portal_presence(user_key TEXT PRIMARY KEY, role TEXT, name TEXT, extra TEXT, last_seen TEXT)`,
      `CREATE TABLE IF NOT EXISTS download_history(id INTEGER PRIMARY KEY AUTOINCREMENT, file_name TEXT, folder_path TEXT, size_bytes INTEGER DEFAULT 0, source TEXT, is_auto INTEGER DEFAULT 0, actor_name TEXT, device_type TEXT, date TEXT, time TEXT, created_at TEXT)`,
      `CREATE TABLE IF NOT EXISTS parent_accounts(login_key TEXT PRIMARY KEY, pass_hash TEXT, pass_enc TEXT, last_login_at TEXT, last_login_device TEXT, updated_at TEXT)`
    ], 'write');
    for (const s of ['ALTER TABLE school_chats ADD COLUMN is_read INTEGER DEFAULT 0', "ALTER TABLE school_chats ADD COLUMN media_type TEXT DEFAULT ''", "ALTER TABLE school_chats ADD COLUMN media_data TEXT DEFAULT ''", "ALTER TABLE school_chats ADD COLUMN hidden_for TEXT DEFAULT ''", 'ALTER TABLE school_complaints ADD COLUMN admin_read INTEGER DEFAULT 0', 'ALTER TABLE school_complaints ADD COLUMN parent_read INTEGER DEFAULT 0', 'ALTER TABLE school ADD COLUMN notif_last_read_id INTEGER DEFAULT 0']) { try { await db.execute(s); } catch (e) {} }
    schoolMetaReady.add(db);
  }

  function normalizePaymentMethod(m) { if (Array.isArray(m.fields)) return m; const f = []; if (m.account_value) f.push({ label: m.account_label || 'Account', value: m.account_value }); if (m.extra_note) f.push({ label: 'Details', value: m.extra_note }); return { ...m, fields: f }; }
  function buildDefaultTiers(p, disc) {
    const base = Number(p?.price) || 4000, sf = Number(p?.setup_fee) || 0;
    const mk = (id, name, maxS, mul) => { const pr = Math.round(base * mul); return { id, name, max_students: maxS, setup_fee: sf, price: pr, six_month_price: calcDiscountedCycle(pr, '6months', disc), yearly_price: calcDiscountedCycle(pr, 'yearly', disc), five_year_price: calcDiscountedCycle(pr, '5years', disc), polar_url: '', polar_6m_url: '', polar_yearly_url: '', paddle_url: '', paddle_6m_url: '', paddle_yearly_url: '' }; };
    return [mk('t1', 'Starter (Up to 250)', 250, 1), mk('t2', 'Growth (Up to 600)', 600, 1.6), mk('t3', 'Campus (Up to 1500)', 1500, 2.5), mk('t4', 'Unlimited Campus', 0, 3.5)];
  }
  function resolveTierObj(cfg, sysKey, tierId = '') {
    const p = cfg.pricing[sysKey] || cfg.pricing.CUSTOM, tiers = Array.isArray(p.tiers) && p.tiers.length ? p.tiers : buildDefaultTiers(p);
    const t = (tierId ? tiers.find(x => x.id === tierId) : null) || tiers[0] || p;
    return { p, tiers, tier: { ...p, ...t, currency: p.currency, country: p.country, checkout_mode: p.checkout_mode } };
  }
  async function getConfig() { await ensureSaasMaster(); const r = await masterDb.execute({ sql: "SELECT value FROM saas_config WHERE key='main'" }); const baseCfg = JSON.parse(JSON.stringify(DEFAULT_CONFIG)); try { const s = r.rows.length ? JSON.parse(r.rows[0].value || '{}') : {}, mp = {}; for (const [k, d] of Object.entries(DEFAULT_CONFIG.pricing)) { const merged = { ...d, ...(s.pricing?.[k] || {}) }; if (k === 'ME_INTL') merged.label = d.label; if (!Array.isArray(merged.tiers) || !merged.tiers.length) merged.tiers = buildDefaultTiers(merged, s.discounts || baseCfg.discounts); mp[k] = merged; } const rp = Array.isArray(s.custom_payments) ? s.custom_payments : baseCfg.custom_payments; return { ...baseCfg, ...s, custom_payments: rp.map(normalizePaymentMethod), pricing: mp }; } catch (e) { for (const k of Object.keys(baseCfg.pricing)) baseCfg.pricing[k].tiers = buildDefaultTiers(baseCfg.pricing[k], baseCfg.discounts); return baseCfg; } }
  async function saveConfig(cfg) { await ensureSaasMaster(); await masterDb.execute({ sql: "INSERT OR REPLACE INTO saas_config(key,value) VALUES('main',?)", args: [JSON.stringify(cfg)] }); }
  async function getKv(k, fb = '') { await ensureSaasMaster(); const r = await masterDb.execute({ sql: 'SELECT value FROM saas_config WHERE key=?', args: [k] }); return r.rows.length ? r.rows[0].value : fb; }
  async function setKv(k, v) { await ensureSaasMaster(); await masterDb.execute({ sql: 'INSERT OR REPLACE INTO saas_config(key,value) VALUES(?,?)', args: [k, String(v)] }); }
  function isSafeImageDataUrl(img) { if (!img) return true; const s = String(img).trim(); return s.length <= 4 * 1024 * 1024 && /^data:image\/(png|jpe?g|webp|gif);base64,[a-zA-Z0-9+/=\s]+$/i.test(s); }
  function isSafeAudioDataUrl(aud) { if (!aud) return true; const s = String(aud).trim(); return s.length <= 3 * 1024 * 1024 && /^data:audio\/[a-z0-9.+-]+(?:\s*;\s*codecs=[^;]+)?\s*;base64,[a-zA-Z0-9+/=\s]+$/i.test(s); }
  const isHiddenFor = (hf, k) => String(hf || '').split(',').includes(String(k));
  const addHiddenKey = (hf, k) => { const s = new Set(String(hf || '').split(',').filter(Boolean)); s.add(String(k)); return Array.from(s).join(','); };

  function pad32(buf) { return buf.length >= 32 ? buf.slice(-32) : Buffer.concat([Buffer.alloc(32 - buf.length), buf]); }
  async function getVapidKeys() {
    const raw = await getKv('vapid_keys', ''); if (raw) { try { return JSON.parse(raw); } catch (e) {} }
    const { publicKey, privateKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' }), jwk = publicKey.export({ format: 'jwk' });
    const pubRaw = Buffer.concat([Buffer.from([0x04]), pad32(Buffer.from(jwk.x, 'base64url')), pad32(Buffer.from(jwk.y, 'base64url'))]);
    const keys = { publicKey: pubRaw.toString('base64url'), privatePem: privateKey.export({ type: 'pkcs8', format: 'pem' }) };
    await setKv('vapid_keys', JSON.stringify(keys)); return keys;
  }
  async function sendWebPushToTargets(whereSql, args, title, body, url = '/', icon = '/icon-192.png') {
    try {
      await ensureSaasMaster();
      const rows = (await masterDb.execute({ sql: `SELECT id, sub_key, subscription FROM saas_push_subs WHERE ${whereSql}`, args })).rows;
      if (!rows.length) return;
      const keys = await getVapidKeys(), ic = String(icon || '/icon-192.png');
      for (const r of rows) {
        try {
          await masterDb.execute({ sql: 'UPDATE saas_push_subs SET last_title=?, last_body=?, last_url=?, last_icon=? WHERE id=?', args: [String(title).slice(0, 120), String(body).slice(0, 220), String(url || '/'), ic, r.id] });
          const sub = JSON.parse(r.subscription || '{}'); if (!sub.endpoint) continue;
          const aud = new URL(sub.endpoint).origin, hdr = Buffer.from(JSON.stringify({ typ: 'JWT', alg: 'ES256' })).toString('base64url'), pld = Buffer.from(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 43200, sub: 'mailto:' + (process.env.SUPPORT_EMAIL || 'schoolfieldofficial@gmail.com') })).toString('base64url');
          const jwt = `${hdr}.${pld}.${crypto.sign('sha256', Buffer.from(`${hdr}.${pld}`), { key: keys.privatePem, dsaEncoding: 'ieee-p1363' }).toString('base64url')}`;
          const resp = await fetch(sub.endpoint, { method: 'POST', headers: { TTL: '86400', Urgency: 'high', 'Content-Length': '0', Authorization: `vapid t=${jwt}, k=${keys.publicKey}` } });
          if (resp.status === 404 || resp.status === 410) await masterDb.execute({ sql: 'DELETE FROM saas_push_subs WHERE id=?', args: [r.id] }).catch(() => {});
        } catch (e) {}
      }
    } catch (e) {}
  }

  function filterMethodsForPrice(cfg, sysKey) {
    const priceInfo = cfg.pricing[sysKey] || cfg.pricing.CUSTOM, countryCode = priceInfo.country || (sysKey.startsWith('PK') ? 'PK' : 'INTL'), isPk = countryCode === 'PK', mode = priceInfo.checkout_mode || 'both';
    const allowedIds = Array.isArray(priceInfo.allowed_methods) && priceInfo.allowed_methods.length ? priceInfo.allowed_methods : null;
    const methods = (cfg.custom_payments || []).filter(m => {
      if (!m.enabled) return false;
      const isAutoM = m.type === 'checkout_link' || ['polar', 'paddle', 'card'].includes(m.gateway);
      if (mode === 'manual' && isAutoM) return false;
      if (mode === 'auto' && !isAutoM) return false;
      if (allowedIds) return allowedIds.includes(m.id);
      return m.scope === 'ALL' || (m.scope === 'GLOBAL' && !isPk) || m.scope === countryCode;
    });
    return { priceInfo, pricing: priceInfo, countryCode, isPk, mode, checkout_mode: mode, methods };
  }

  async function applyTemplateToSchoolDb(db, systemKey, schoolName, overrides = {}) {
    await ensureSchoolSaasMeta(db);
    const tpl = SYSTEM_TEMPLATES[systemKey] || SYSTEM_TEMPLATES.PK_BOARDS;
    await db.execute({
      sql: `UPDATE school SET name=COALESCE(NULLIF(?,''),name), grading=?, country=?, system_type=?, currency=?, id_label=?, login_key_type=?, attendance_mode=?, exams=?, weekend_days=? WHERE id=(SELECT id FROM school ORDER BY id ASC LIMIT 1)`,
      args: [schoolName || '', JSON.stringify(tpl.grading), overrides.country || tpl.country, systemKey, overrides.currency || tpl.currency, overrides.id_label || tpl.id_label, overrides.login_key_type || tpl.login_key_type || 'family_id', overrides.attendance_mode || tpl.attendance_mode || 'daily', JSON.stringify(tpl.exams), tpl.weekend_days]
    });
    await db.execute("DELETE FROM custom_subjects WHERE class IN ('__CLASS__','__DEL_CLASS__')").catch(() => {});
    await db.execute("DELETE FROM deleted_default_subjects").catch(() => {});
    await db.execute("DELETE FROM renamed_default_subjects").catch(() => {});
    const PK_DEFAULTS = ['Playgroup', 'Nursery', 'Prep', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
    if (systemKey === 'PK_BOARDS') await db.execute(`DELETE FROM custom_subjects WHERE class NOT IN (${PK_DEFAULTS.map(() => '?').join(',')})`, PK_DEFAULTS).catch(() => {});
    else {
      await db.execute(`DELETE FROM custom_subjects WHERE class NOT IN (${tpl.classes.map(() => '?').join(',')})`, tpl.classes).catch(() => {});
      for (const dc of PK_DEFAULTS) if (!tpl.classes.includes(dc)) await db.execute({ sql: "INSERT INTO custom_subjects(class,subject) VALUES('__DEL_CLASS__',?)", args: [dc] });
      for (const nc of tpl.classes) {
        if (!PK_DEFAULTS.includes(nc)) await db.execute({ sql: "INSERT INTO custom_subjects(class,subject) VALUES('__CLASS__',?)", args: [nc] });
        const subs = typeof tpl.subjectsByClass === 'function' ? tpl.subjectsByClass(nc) : (tpl.subjectsByClass?.[nc] || ['English', 'Mathematics', 'Science']);
        await db.execute({ sql: 'DELETE FROM custom_subjects WHERE class=?', args: [nc] });
        for (const sub of subs) await db.execute({ sql: 'INSERT INTO custom_subjects(class,subject) VALUES(?,?)', args: [nc, sub] });
      }
    }
  }

  function resolvePlatformUrl(req, cfg) {
    if (cfg?.platform_url && cfg.platform_url.trim()) return cfg.platform_url.trim().replace(/\/+$/, '');
    if (process.env.APP_BASE_URL) return process.env.APP_BASE_URL.trim().replace(/\/+$/, '');
    const proto = (req && req.headers['x-forwarded-proto']) || (req && req.protocol) || 'https', host = (req && req.get('host')) || '';
    return host ? `${proto}://${host}` : '';
  }

  async function triggerGithubApkBuild(schoolRow, req) {
    const ghToken = process.env.GITHUB_TOKEN, repo = process.env.GITHUB_APK_REPO || 'Ashuu5/schoolhub-apk-builder', workflow = process.env.GITHUB_APK_WORKFLOW || 'build-apk.yml';
    if (!ghToken) throw new Error('Set GITHUB_TOKEN in Vercel Environment Variables.');
    const cfg = await getConfig(), portalUrl = resolvePlatformUrl(req, cfg);
    if (!portalUrl) throw new Error('Set Platform URL in SuperAdmin.');
    const res = await fetch(`https://api.github.com/repos/${repo}/actions/workflows/${workflow}/dispatches`, {
      method: 'POST', headers: { Authorization: `Bearer ${ghToken}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ ref: 'main', inputs: { portal_url: portalUrl, school_slug: String(schoolRow.slug), school_name: String(schoolRow.name || '').slice(0, 40) } })
    });
    if (!res.ok) { const et = await res.text().catch(() => ''); throw new Error(`GitHub APK Trigger Failed (${res.status}): ${et.slice(0, 160)}`); }
    await masterDb.execute({ sql: "UPDATE super_schools SET apk_status='building', last_apk_build_at=? WHERE id=?", args: [new Date().toISOString(), schoolRow.id] });
    return { portalUrl };
  }

  const apkRelCache = new Map();
  async function checkApkReleaseReady(slug, useCache = false) {
    const k = String(slug || '').trim().toLowerCase(), hit = apkRelCache.get(k);
    if (useCache && hit && (Date.now() - hit.ts) < 60000) return hit.val;
    const repo = process.env.GITHUB_APK_REPO || 'Ashuu5/schoolhub-apk-builder', headers = { 'User-Agent': 'SchoolHub-Server' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    try {
      const r = await fetch(`https://api.github.com/repos/${repo}/releases/tags/school-${encodeURIComponent(k)}`, { headers });
      if (!r.ok) return null;
      const d = await r.json(), a = (d.assets || []).find(x => String(x.name).endsWith('.apk'));
      if (a) {
        const val = { ready: true, apkUrl: a.browser_download_url, version: String(a.updated_at || a.id || '') };
        apkRelCache.set(k, { ts: Date.now(), val });
        return val;
      }
    } catch (e) {}
    return null;
  }

  async function ensureApkIfMissingOnRenew(sc, req) {
    if (sc.apk_status === 'ready' || sc.apk_status === 'building') return ' (Existing APK active)';
    const rel = await checkApkReleaseReady(sc.slug);
    if (rel) { await masterDb.execute({ sql: "UPDATE super_schools SET apk_status='ready' WHERE id=?", args: [sc.id] }); return ' (Existing APK active)'; }
    try { await triggerGithubApkBuild(sc, req); return ' & APK Build started!'; } catch (err) { return ` (${err.message})`; }
  }

  async function syncSchoolStateFromPlans(sid, fallbackDue = '') {
    const todayStr = new Date().toISOString().slice(0, 10);
    const rem = (await masterDb.execute({ sql: "SELECT id, next_due_after FROM school_payments WHERE school_id=? AND COALESCE(status,'active')='active' ORDER BY next_due_after DESC, id DESC", args: [sid] })).rows;
    const maxRemDue = rem.find(r => r.next_due_after)?.next_due_after ? String(rem.find(r => r.next_due_after).next_due_after).slice(0, 10) : '';
    if (maxRemDue && maxRemDue >= todayStr) {
      await masterDb.execute({ sql: "UPDATE super_schools SET status='active', plan_status='paid', next_due_date=? WHERE id=?", args: [maxRemDue, sid] });
      return { active: true, next_due_date: maxRemDue };
    }
    const endDue = maxRemDue || fallbackDue || '';
    if (endDue) await masterDb.execute({ sql: "UPDATE super_schools SET next_due_date=? WHERE id=?", args: [endDue, sid] });
    return { active: false, next_due_date: endDue };
  }

  async function provisionApprovedPendingSignup(ps, req) {
    const cfg = await getConfig(), tpl = SYSTEM_TEMPLATES[ps.system_type] || SYSTEM_TEMPLATES.PK_BOARDS, todayStr = new Date().toISOString().slice(0, 10), cycle = ps.billing_cycle || 'monthly';
    const existing = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE LOWER(slug)=LOWER(?) LIMIT 1', args: [ps.slug] })).rows[0];
    let scRow, apkMsg = '';
    if (existing) {
      const nextDue = calcNextDueDate(existing.next_due_date, existing.plan_status, cycle);
      const trEx = resolveTierObj(cfg, ps.system_type, ps.tier_id || ''), maxEx = (ps.max_students !== undefined && ps.max_students !== null && String(ps.max_students) !== '') ? Number(ps.max_students) : (Number(trEx.tier?.max_students) || 0);
      await masterDb.execute({ sql: "UPDATE super_schools SET name=?, phone=COALESCE(NULLIF(?,''),phone), email=COALESCE(NULLIF(?,''),email), ref_code=?, sales_code=COALESCE(NULLIF(?,''),sales_code), status='active', plan_status='paid', plan_cycle=?, monthly_fee=?, max_students=?, tier_id=?, tier_name=?, over_limit_spotted=0, last_paid_date=?, next_due_date=? WHERE id=?", args: [ps.name, ps.phone || '', ps.email || '', ps.ref_code || existing.ref_code || '', ps.sales_code || '', cycle, ps.amount, maxEx, trEx.tier?.id || ps.tier_id || '', trEx.tier?.name || '', todayStr, nextDue, existing.id] });
      scRow = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [existing.id] })).rows[0];
      try { const sdb = await getSchoolClient(scRow); if (ps.logo) await sdb.execute({ sql: 'UPDATE school SET logo=? WHERE id=(SELECT id FROM school ORDER BY id ASC LIMIT 1)', args: [ps.logo] }); } catch (e) {}
      apkMsg = await ensureApkIfMissingOnRenew(scRow, req);
    } else {
      const dbInfo = await provisionTursoDatabase(ps.slug), schoolDb = createClient({ url: dbInfo.db_url, authToken: dbInfo.db_token || undefined });
      await initSchool(schoolDb, ps.name); await ensureSchoolSaasMeta(schoolDb);
      await schoolDb.execute({ sql: 'UPDATE admins SET user=?, name=?, pass=?, pass_enc=? WHERE user=?', args: [ps.admin_user, ps.admin_name || 'Head Admin', ps.admin_pass_hash, ps.admin_pass_enc || '', 'admin'] });
      await schoolDb.execute({ sql: 'UPDATE school SET name=?, logo=?, phone=?, email=? WHERE id=(SELECT id FROM school ORDER BY id ASC LIMIT 1)', args: [ps.name, ps.logo || '', ps.phone || '', ps.email || ''] });
      await applyTemplateToSchoolDb(schoolDb, ps.system_type, ps.name, { currency: ps.currency || tpl.currency });
      const nextDue = calcNextDueDate('', 'paid', cycle);
      const tr = resolveTierObj(cfg, ps.system_type, ps.tier_id || ''), maxStPlan = (ps.max_students !== undefined && ps.max_students !== null && String(ps.max_students) !== '') ? Number(ps.max_students) : (Number(tr.tier?.max_students) || 0);
      await masterDb.execute({ sql: `INSERT INTO super_schools(name,slug,ref_code,sales_code,admin_user,admin_pass,db_name,db_url,db_token,status,phone,email,country,ip_country,system_type,currency,monthly_fee,max_students,tier_id,tier_name,plan_status,plan_cycle,trial_ends_at,last_paid_date,next_due_date,apk_status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, args: [ps.name, ps.slug, ps.ref_code || '', ps.sales_code || '', `reg_${ps.slug}_${Date.now()}`, 'n/a', dbInfo.db_name, dbInfo.db_url, dbInfo.db_token, 'active', ps.phone || '', ps.email || '', tpl.country, ps.ip_country || '', ps.system_type, ps.currency || tpl.currency, ps.amount, maxStPlan, tr.tier?.id || ps.tier_id || '', tr.tier?.name || '', 'paid', cycle, '', todayStr, nextDue, 'none', new Date().toISOString()] });
      scRow = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE slug=?', args: [ps.slug] })).rows[0];
      try { await triggerGithubApkBuild(scRow, req); apkMsg = ' & APK Build started!'; } catch (err) { apkMsg = ` (${err.message})`; }
    }
   await masterDb.execute({ sql: "INSERT INTO school_payments(school_id,school_name,sales_code,month,year,amount,install_fee,paid_date,method,note,next_due_after,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)", args: [scRow.id, scRow.name, ps.sales_code || scRow.sales_code || '', cycleLabel(cycle), String(new Date().getFullYear()), ps.amount, Number(ps.setup_fee) || 0, todayStr, ps.pay_method, `Ref: ${ps.ref_code} | Trx: ${ps.trx_id}`, scRow.next_due_date, 'active', new Date().toISOString()] });
    await masterDb.execute({ sql: "UPDATE pending_signups SET status='approved', reviewed_at=?, approved_school_id=? WHERE id=?", args: [new Date().toISOString(), scRow.id, ps.id] });
    return { scRow, apkMsg, portalUrl: `${resolvePlatformUrl(req, cfg)}/?school=${encodeURIComponent(scRow.slug)}` };
  }

  const DEMO_COUNTRY_PACKS = {
    PK_BOARDS: { schoolName: 'Lahore Grammar Demo Academy', admin: 'Principal Tariq Mahmood', fee: '4500', exam: '1st Term', pSub: null, teachers: [['Ayesha Khan', 'teacher', '03001234567'], ['Usman Siddiqui', 'usman', '03214567890']], students: [['Zain Ali', '5', '101', '3520112345671', 'Tariq Ali', '03009876543', 1], ['Sara Ali (Sister)', '3', '105', '3520112345671', 'Tariq Ali', '03009876543', 1], ['Hira Fatima', '5', '102', '3520112345672', 'Salman Raza', '03011122334', 0], ['Bilal Ahmed', '9', '201', '3520112345673', 'Nadeem Ahmed', '03331112233', 1]], marks: { English: { gained: 92, total: 100 }, Urdu: { gained: 85, total: 100 }, Maths: { gained: 96, total: 100 }, Science: { gained: 88, total: 100 } }, diarySub: 'English', diaryTxt: 'Read Chapter 3 & complete exercise A in neat notebook.' },
    PK_OLEVELS: { schoolName: 'Beaconhouse Cambridge Demo', admin: 'Dean Kamran Qureshi', fee: '12500', exam: 'Mid-Term Exam', pSub: 'Subject: Mathematics D (4024)', teachers: [['Sarah Mansoor', 'teacher', '03005551122'], ['Omer Farooq', 'omer', '03215553344']], students: [['Rayyan Sheikh', 'O-Level I', '201', 'FAM-PK-101', 'Imran Sheikh', '03005559988', 1], ['Zoya Sheikh (Sister)', 'O-Level II', '304', 'FAM-PK-101', 'Imran Sheikh', '03005559988', 1], ['Amina Raza', 'O-Level I', '202', 'FAM-PK-102', 'Hassan Raza', '03334445566', 0]], marks: { 'English (1123)': { gained: 89, total: 100 }, 'Mathematics D (4024)': { gained: 94, total: 100 }, 'Physics (5054)': { gained: 91, total: 100 }, 'Chemistry (5070)': { gained: 86, total: 100 } }, diarySub: 'Physics (5054)', diaryTxt: 'Solve Past Paper 2 (Kinematics Q1–Q4).' },
    UK_GCSE: { schoolName: 'Oxfordshire Crown Grammar Demo', admin: 'Headteacher Arthur Pendelton', fee: '350', exam: 'Autumn Term', pSub: 'Period 1', teachers: [['Eleanor Wright', 'teacher', '+447700900111'], ['Oliver Harrison', 'oliver', '+447700900222']], students: [['Oliver Bennett', 'Year 7', '101', '07700900101', 'Margaret Bennett', '+447700900101', 1], ['Charlotte Bennett (Sister)', 'Year 10', '204', '07700900101', 'Margaret Bennett', '+447700900101', 1], ['Harry Thompson', 'Year 7', '102', '07700900102', 'George Thompson', '+447700900102', 0], ['Amelia Clarke', 'Year 9', '301', '07700900103', 'Edward Clarke', '+447700900103', 1]], marks: { 'English Literature': { gained: 88, total: 100 }, Mathematics: { gained: 93, total: 100 }, Physics: { gained: 85, total: 100 }, History: { gained: 90, total: 100 } }, diarySub: 'English Literature', diaryTxt: 'Write a 400-word analysis of Macbeth Act 2, Scene 1.' },
    US_K12: { schoolName: 'Oakridge Charter K-12 Demo', admin: 'Principal Robert Miller', fee: '420', exam: 'Quarter 1', pSub: 'Period 1', teachers: [['Madison Reed', 'teacher', '+15552345678'], ['Ethan Brooks', 'ethan', '+15552349999']], students: [['Liam Carter', 'Grade 5', '101', 'carter.family@demo.edu', 'Daniel Carter', '+15551112233', 1], ['Sophia Carter (Sister)', 'Grade 8', '203', 'carter.family@demo.edu', 'Daniel Carter', '+15551112233', 1], ['Noah Reynolds', 'Grade 5', '102', 'reynolds@demo.edu', 'Jennifer Reynolds', '+15554445566', 0], ['Emma Mitchell', 'Grade 10', '401', 'mitchell@demo.edu', 'David Mitchell', '+15557778899', 1]], marks: { 'English Language Arts': { gained: 94, total: 100 }, Mathematics: { gained: 91, total: 100 }, Science: { gained: 89, total: 100 }, 'US History': { gained: 95, total: 100 } }, diarySub: 'Mathematics', diaryTxt: 'Complete Algebra worksheet #14 (linear equations).' },
    ME_INTL: { schoolName: 'Al Noor Emirates International Demo', admin: 'Director Khalid Al Mansoor', fee: '1450', exam: 'Term 1 Exam', pSub: null, teachers: [['Fatima Al Zaabi', 'teacher', '+971501234567'], ['Tariq Al Hashimi', 'tariq', '+971507654321']], students: [['Omar Al Mansoor', 'Grade 5', '101', '784-1990-1234567-1', 'Rashid Al Mansoor', '+971509876543', 1], ['Mariam Al Mansoor (Sister)', 'Grade 8', '205', '784-1990-1234567-1', 'Rashid Al Mansoor', '+971509876543', 1], ['Zayd Al Qasimi', 'Grade 5', '102', '784-1992-7654321-2', 'Nasser Al Qasimi', '+971551112233', 0]], marks: { English: { gained: 91, total: 100 }, Arabic: { gained: 95, total: 100 }, Mathematics: { gained: 89, total: 100 }, Science: { gained: 92, total: 100 } }, diarySub: 'Arabic', diaryTxt: 'Practice reading Lesson 4 and complete grammar exercises.' },
    IN_CBSE: { schoolName: 'Delhi Public Heritage Demo', admin: 'Principal Rajeshwar Nair', fee: '3500', exam: 'Half-Yearly Exam', pSub: null, teachers: [['Priya Iyer', 'teacher', '9876543210'], ['Vikram Kulkarni', 'vikram', '9811223344']], students: [['Aarav Sharma', 'Class 6', '101', '9876543210', 'Rajesh Sharma', '9876543210', 1], ['Ananya Sharma (Sister)', 'Class 10', '204', '9876543210', 'Rajesh Sharma', '9876543210', 1], ['Vihaan Patel', 'Class 6', '102', '9822334455', 'Suresh Patel', '9822334455', 0]], marks: { English: { gained: 90, total: 100 }, Hindi: { gained: 88, total: 100 }, Mathematics: { gained: 96, total: 100 }, Science: { gained: 93, total: 100 } }, diarySub: 'Mathematics', diaryTxt: 'Solve NCERT Chapter 5 Exercise 5.2 (Q1 to Q6).' },
    CUSTOM: { schoolName: 'Global Horizon Academy Demo', admin: 'Principal Clara Jensen', fee: '300', exam: 'Term 1', pSub: null, teachers: [['Elena Novak', 'teacher', '+49151234567'], ['Marcus Silva', 'marcus', '+49159876543']], students: [['Lucas Silva', 'Grade 5', '101', 'FAM-1001', 'Rafael Silva', '+49151112233', 1], ['Mia Silva (Sister)', 'Grade 8', '202', 'FAM-1001', 'Rafael Silva', '+49151112233', 1], ['Ethan Park', 'Grade 5', '102', 'FAM-1002', 'Minji Park', '+49154445566', 0]], marks: { English: { gained: 91, total: 100 }, Mathematics: { gained: 94, total: 100 }, Science: { gained: 87, total: 100 }, Computer: { gained: 96, total: 100 } }, diarySub: 'Science', diaryTxt: 'Prepare solar system model notes for tomorrow.' }
  };

  async function resetDemoData(demoDb, systemType = 'PK_BOARDS') {
    await ensureSchoolSaasMeta(demoDb);
    const sys = DEMO_COUNTRY_PACKS[systemType] ? systemType : 'PK_BOARDS', pk = DEMO_COUNTRY_PACKS[sys], tpl = SYSTEM_TEMPLATES[sys] || SYSTEM_TEMPLATES.PK_BOARDS;
    const nowDt = new Date(), todayStr = nowDt.toISOString().slice(0, 10), yestStr = new Date(Date.now() - 86400000).toISOString().slice(0, 10), nowIso = nowDt.toISOString();
    const curMIdx = nowDt.getMonth(), curM = MONTHS[curMIdx], curY = String(nowDt.getFullYear()), prevM = MONTHS[(curMIdx + 11) % 12], prevY = String(curMIdx === 0 ? nowDt.getFullYear() - 1 : nowDt.getFullYear());
    await demoDb.batch(['DELETE FROM students', 'DELETE FROM teachers', 'DELETE FROM records', 'DELETE FROM fees', 'DELETE FROM salaries', 'DELETE FROM teacher_attendance', 'DELETE FROM notifications', 'DELETE FROM school_messages', 'DELETE FROM school_documents', 'DELETE FROM school_chats', 'DELETE FROM school_complaints', 'DELETE FROM custom_subjects', 'DELETE FROM deleted_default_subjects', 'DELETE FROM renamed_default_subjects'], 'write');
    await demoDb.execute('DELETE FROM expenses').catch(() => {});
    await demoDb.execute('DELETE FROM extra_collections').catch(() => {});
    await demoDb.execute({ sql: 'UPDATE admins SET user=?, name=?, pass=?, pass_enc=? WHERE id=(SELECT id FROM admins ORDER BY id ASC LIMIT 1)', args: ['admin', pk.admin, bcrypt.hashSync('demo123', 10), encPwd('demo123')] });
    await applyTemplateToSchoolDb(demoDb, sys, pk.schoolName);
    try {
      const defRow = (await masterDb.execute("SELECT * FROM super_schools WHERE slug!='demo' ORDER BY id ASC LIMIT 1")).rows[0];
      if (defRow) {
        const brandLogo = (await (await getSchoolClient(defRow)).execute('SELECT logo FROM school ORDER BY id ASC LIMIT 1')).rows[0]?.logo || '';
        if (brandLogo) await demoDb.execute({ sql: 'UPDATE school SET logo=? WHERE id=(SELECT id FROM school ORDER BY id ASC LIMIT 1)', args: [brandLogo] });
      }
    } catch (e) {}
    await masterDb.execute({ sql: "UPDATE super_schools SET name=?, country=?, system_type=?, currency=? WHERE slug='demo'", args: [pk.schoolName, tpl.country, sys, tpl.currency] }).catch(() => {});
    const salAmt = String((Number(pk.fee) || 1000) * 8);
    for (let i = 0; i < pk.teachers.length; i++) {
      const [tn, tu, tp] = pk.teachers[i];
      await demoDb.execute({ sql: 'INSERT INTO teachers(id,name,email,phone,joining_date,pass,pass_enc,active) VALUES(?,?,?,?,?,?,?,1)', args: [i + 1, tn, tu, tp, yestStr, bcrypt.hashSync('demo123', 10), encPwd('demo123')] });
      await demoDb.execute({ sql: 'INSERT INTO salaries(teacher_id,teacher_name,month,year,amount,date,paid_by) VALUES(?,?,?,?,?,?,?)', args: [i + 1, tn, curM, curY, salAmt, todayStr, pk.admin] }).catch(async () => { await demoDb.execute({ sql: 'INSERT INTO salaries(teacher_id,month,year,amount,date) VALUES(?,?,?,?,?)', args: [i + 1, curM, curY, salAmt, todayStr] }); });
      await demoDb.execute({ sql: 'INSERT INTO teacher_attendance(teacher_id,teacher_name,date,status,note) VALUES(?,?,?,?,?)', args: [i + 1, tn, todayStr, 'Present', 'On time'] }).catch(async () => { await demoDb.execute({ sql: 'INSERT INTO teacher_attendance(teacher_id,date,status) VALUES(?,?,?)', args: [i + 1, todayStr, 'Present'] }); });
    }
    const subKeys = Object.keys(pk.marks || {}), secondExam = (tpl.exams || []).find(e => e !== pk.exam) || `${curM} Test`;
    for (let i = 0; i < pk.students.length; i++) {
      const [sn, sc, sr, sk, sp, sph, fp] = pk.students[i];
      await demoDb.execute({ sql: 'INSERT INTO students(id,name,class,roll,cnic,parent_name,phone,joining_date,feePaid,portalLocked) VALUES(?,?,?,?,?,?,?,?,?,0)', args: [i + 1, sn, sc, sr, sk, sp, sph, yestStr, fp] });
      await demoDb.execute({ sql: 'INSERT INTO fees(student_id,month,year,amount,date,received_by,class) VALUES(?,?,?,?,?,?,?)', args: [i + 1, prevM, prevY, pk.fee, yestStr, pk.admin, sc] });
      if (fp) await demoDb.execute({ sql: 'INSERT INTO fees(student_id,month,year,amount,date,received_by,class) VALUES(?,?,?,?,?,?,?)', args: [i + 1, curM, curY, pk.fee, todayStr, pk.admin, sc] });
      await demoDb.execute({ sql: 'INSERT INTO records(type,date,class,subject,student_id,student_name,teacher_id,data,updated_at) VALUES(?,?,?,?,?,?,1,?,?)', args: ['attendance', todayStr, sc, pk.pSub, i + 1, sn, JSON.stringify({ status: i === 2 ? 'Absent' : 'Present' }), nowIso] });
      await demoDb.execute({ sql: 'INSERT INTO records(type,date,class,subject,student_id,student_name,teacher_id,data,updated_at) VALUES(?,?,?,?,?,?,1,?,?)', args: ['attendance', yestStr, sc, pk.pSub, i + 1, sn, JSON.stringify({ status: i === 1 ? 'Leave' : 'Present' }), nowIso] });
      const m1 = {}, m2 = {};
      subKeys.forEach((sb, idx) => { const base = Number(pk.marks[sb]?.gained) || 85, tot = Number(pk.marks[sb]?.total) || 100; m1[sb] = { gained: Math.max(45, Math.min(tot, base - i * 4 + (idx % 2))), total: tot }; m2[sb] = { gained: Math.max(50, Math.min(tot, base - i * 2)), total: tot }; });
      await demoDb.execute({ sql: 'INSERT INTO records(type,date,class,subject,student_id,student_name,teacher_id,data,updated_at) VALUES(?,?,?,?,?,?,1,?,?)', args: ['test', todayStr, sc, pk.exam, i + 1, sn, JSON.stringify({ testType: pk.exam, year: curY, remarks: i === 0 ? 'Top Performer! Excellent progress.' : 'Good effort, keep practicing.', marks: m1 }), nowIso] });
      await demoDb.execute({ sql: 'INSERT INTO records(type,date,class,subject,student_id,student_name,teacher_id,data,updated_at) VALUES(?,?,?,?,?,?,1,?,?)', args: ['test', yestStr, sc, secondExam, i + 1, sn, JSON.stringify({ testType: secondExam, year: curY, remarks: 'Consistent performance.', marks: m2 }), nowIso] });
      await demoDb.execute({ sql: 'INSERT INTO records(type,date,class,subject,student_id,student_name,teacher_id,data,updated_at) VALUES(?,?,?,?,?,?,1,?,?)', args: ['assignment', todayStr, sc, pk.diarySub, i + 1, sn, JSON.stringify({ title: `${pk.diarySub} Practice Sheet`, text: pk.diaryTxt, marks: { gained: Math.max(12, 19 - i), total: 20 } }), nowIso] });
    }
    const [s1Name, s1Class, , s1Key, s1Parent] = pk.students[0];
    await demoDb.execute({ sql: 'INSERT INTO records(type,date,class,subject,student_id,student_name,teacher_id,data,updated_at) VALUES(?,?,?,?,null,?,1,?,?)', args: ['diary', todayStr, s1Class, pk.diarySub, 'All', JSON.stringify({ text: pk.diaryTxt }), nowIso] });
    if (subKeys[1]) await demoDb.execute({ sql: 'INSERT INTO records(type,date,class,subject,student_id,student_name,teacher_id,data,updated_at) VALUES(?,?,?,?,null,?,1,?,?)', args: ['diary', todayStr, s1Class, subKeys[1], 'All', JSON.stringify({ text: `Revise ${subKeys[1]} key concepts for ${pk.exam}.` }), nowIso] });
    await demoDb.execute({ sql: 'INSERT INTO expenses(title,category,amount,date,note) VALUES(?,?,?,?,?)', args: ['Utilities & Campus Supplies', 'Utilities', String(Number(pk.fee) * 2), todayStr, `${sys} Demo Expense`] }).catch(() => {});
    await demoDb.execute({ sql: 'INSERT INTO extra_collections(title,category,amount,date,note) VALUES(?,?,?,?,?)', args: ['Lab & Activity Fund', 'Events', String(Number(pk.fee)), todayStr, `${sys} Demo Collection`] }).catch(() => {});
    await demoDb.execute({ sql: 'INSERT INTO school_messages(title,message,target,posted_by,created_at) VALUES(?,?,?,?,?)', args: [`Welcome to ${pk.schoolName}!`, `Explore ${sys} curriculum (${tpl.currency}), exam results, fee ledger, chat & switch between Admin, Teacher & Parent portals!`, 'All', pk.admin, nowIso] });
    await demoDb.execute({ sql: 'INSERT INTO school_messages(title,message,target,posted_by,created_at) VALUES(?,?,?,?,?)', args: [`${pk.exam} Schedule & Fee Notice`, `All parents can view ${pk.exam} results & download fee vouchers from the Parent Portal.`, 'Parent', pk.admin, nowIso] });
    await demoDb.execute({ sql: 'INSERT INTO school_chats(room_type,parent_cnic,parent_name,sender_role,sender_name,message,is_read,created_at) VALUES(?,?,?,?,?,?,0,?)', args: ['admin_parent', s1Key, s1Parent, 'Admin', pk.admin, `Welcome ${s1Parent}! Both of your children are linked under your single Parent login.`, nowIso] });
    await demoDb.execute({ sql: 'INSERT INTO school_chats(room_type,teacher_id,teacher_name,sender_role,sender_name,message,is_read,created_at) VALUES(?,?,?,?,?,?,0,?)', args: ['admin_teacher', 1, pk.teachers[0][0], 'Admin', pk.admin, `Good morning ${pk.teachers[0][0]}! Please submit today's attendance, homework diary & ${pk.exam} marks.`, nowIso] });
    await demoDb.execute({ sql: 'INSERT INTO school_complaints(student_id,student_name,student_class,student_roll,parent_cnic,parent_name,filed_by_role,filed_by_name,category,priority,subject,description,status,admin_read,parent_read,created_at,updated_at) VALUES(1,?,?,?,?,?,?,?,?,?,?,?,?,0,1,?,?)', args: [s1Name, s1Class, pk.students[0][2], s1Key, s1Parent, 'Parent', s1Parent, 'Academics', 'Normal', 'Request for Extra Practice Worksheet', 'Please share extra revision worksheets for upcoming term exams.', 'Open', nowIso, nowIso] });
    await demoDb.execute({ sql: 'INSERT INTO school_complaints(student_id,student_name,student_class,student_roll,parent_cnic,parent_name,filed_by_role,filed_by_name,category,priority,subject,description,status,response,responded_by,admin_read,parent_read,created_at,updated_at) VALUES(2,?,?,?,?,?,?,?,?,?,?,?,?,?,?,1,1,?,?)', args: [pk.students[1][0], pk.students[1][1], pk.students[1][2], pk.students[1][3], pk.students[1][4], 'Parent', pk.students[1][4], 'Transport', 'Normal', 'Bus Route Timing Confirmation', 'Kindly confirm morning pickup timing.', 'Resolved', 'Pickup confirmed at 7:20 AM.', pk.admin, nowIso, nowIso] });
    await demoDb.execute({ sql: 'INSERT INTO notifications(actor_name,message,date) VALUES(?,?,?)', args: [pk.admin, `Published ${pk.exam} results & attendance for ${pk.schoolName}`, nowIso] }).catch(() => {});
    await setKv('last_demo_reset_ts', String(Date.now()));
    await setKv('last_demo_system', sys);
  }

  async function getOrCreateDemoSchool(forceResetCheck = true, systemType = '') {
    await ensureSaasMaster();
    let r = await masterDb.execute({ sql: "SELECT * FROM super_schools WHERE slug='demo' LIMIT 1" }), created = false;
    const targetSys = SYSTEM_TEMPLATES[systemType] ? systemType : (await getKv('last_demo_system', 'PK_BOARDS') || 'PK_BOARDS');
    if (!r.rows.length) {
      const dbInfo = await provisionTursoDatabase('demo'), ddb = createClient({ url: dbInfo.db_url, authToken: dbInfo.db_token || undefined });
      await initSchool(ddb, 'SchoolField Live Demo Academy');
      await masterDb.execute({ sql: "INSERT INTO super_schools(name,slug,admin_user,admin_pass,db_name,db_url,db_token,status,country,system_type,currency,plan_status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)", args: ['SchoolField Live Demo Academy', 'demo', `demo_sys_${Date.now()}`, 'n/a', dbInfo.db_name, dbInfo.db_url, dbInfo.db_token, 'active', 'PK', targetSys, 'Rs.', 'demo', new Date().toISOString()] });
      r = await masterDb.execute({ sql: "SELECT * FROM super_schools WHERE slug='demo' LIMIT 1" }); created = true;
    }
    const demoRow = r.rows[0], demoDb = await getSchoolClient(demoRow);
    const curDemoSys = await getKv('last_demo_system', 'PK_BOARDS');
    if (created || (systemType && systemType !== curDemoSys)) await resetDemoData(demoDb, targetSys);
    else if (forceResetCheck) {
      const lastReset = Number(await getKv('last_demo_reset_ts', '0'));
      const [stC, tcC, rcC] = await Promise.all([demoDb.execute('SELECT COUNT(*) c FROM students').catch(() => ({ rows: [{ c: 0 }] })), demoDb.execute('SELECT COUNT(*) c FROM teachers').catch(() => ({ rows: [{ c: 0 }] })), demoDb.execute('SELECT COUNT(*) c FROM records').catch(() => ({ rows: [{ c: 0 }] }))]);
      if (Date.now() - lastReset > 60 * 60 * 1000 || Number(stC.rows[0]?.c || 0) > 60 || Number(tcC.rows[0]?.c || 0) > 25 || Number(rcC.rows[0]?.c || 0) > 300) await resetDemoData(demoDb, curDemoSys);
    }
    return { demoRow: (await masterDb.execute({ sql: "SELECT * FROM super_schools WHERE slug='demo' LIMIT 1" })).rows[0], demoDb, system_type: await getKv('last_demo_system', 'PK_BOARDS') };
  }

  async function runSaasMaintenance(force = false) {
    await ensureSaasMaster();
    const lastRun = Number(await getKv('last_maintenance_ts', '0'));
    if (!force && Date.now() - lastRun < 60 * 60 * 1000) return { skipped: true };
    await setKv('last_maintenance_ts', String(Date.now()));
    const cfg = await getConfig(), todayStr = new Date().toISOString().slice(0, 10), schools = await masterDb.execute('SELECT * FROM super_schools ORDER BY id ASC'), summary = [];
    await masterDb.execute({ sql: 'DELETE FROM sessions WHERE created_at < ?', args: [Date.now() - 12 * 60 * 60 * 1000] }).catch(() => {});
    await masterDb.execute({ sql: "DELETE FROM pending_signups WHERE status!='approved' AND created_at < ?", args: [new Date(Date.now() - 14 * 86400000).toISOString()] }).catch(() => {});
    for (const s of schools.rows) {
      if (s.slug === 'default' || s.admin_user === 'superadmin') continue;
      if (s.slug === 'demo' || s.plan_status === 'demo') { try { if (Date.now() - Number(await getKv('last_demo_reset_ts', '0')) > 60 * 60 * 1000) { await resetDemoData(await getSchoolClient(s)); summary.push('Demo reset'); } } catch (e) {} continue; }
      if (s.plan_status === 'trial' && s.trial_ends_at) {
        const expMs = new Date(s.trial_ends_at).getTime();
        if (!isNaN(expMs) && Date.now() > expMs) {
          if (Date.now() > expMs + (Number(cfg.trial_delete_after_days) || 3) * 86400000) {
            try { if (s.db_url && s.db_url.startsWith('libsql://') && s.db_name && !s.db_name.startsWith('manual-')) await deleteTursoDatabase(s.db_name); schoolClientCache.delete(`${s.db_url || ''}::${s.db_token || ''}`); await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role!='SuperAdmin'", args: [s.id] }); await masterDb.execute({ sql: 'DELETE FROM super_schools WHERE id=?', args: [s.id] }); summary.push(`Deleted expired trial: ${s.slug}`); continue; } catch (e) {}
          } else if (cfg.auto_lock_expired && s.status !== 'locked') { await masterDb.execute({ sql: "UPDATE super_schools SET status='locked' WHERE id=?", args: [s.id] }); await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role!='SuperAdmin'", args: [s.id] }); summary.push(`Locked expired trial: ${s.slug}`); }
        }
      }
      if ((s.plan_status === 'paid' || s.plan_status === 'unsubscribed') && s.next_due_date) {
        const diffD = daysDiffFromToday(s.next_due_date);
        if (diffD < -5 && s.status !== 'locked' && (cfg.auto_lock_expired || s.plan_status === 'unsubscribed')) {
          await masterDb.execute({ sql: "UPDATE super_schools SET status='locked' WHERE id=?", args: [s.id] });
          await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role!='SuperAdmin'", args: [s.id] });
          summary.push(`Locked (>5d expired): ${s.slug}`);
        } else if (diffD <= 5 && diffD >= -5 && s.status === 'active') {
          try {
            const logK = 'exp_notif_' + todayStr, rawL = await getKv(logK, '{}');
            const mapL = JSON.parse(rawL || '{}'), ent = mapL[s.id] || { count: 0, lastTs: 0 };
            if (ent.count < 3 && Date.now() - ent.lastTs >= 3 * 3600 * 1000) {
              const title = diffD >= 0 ? `⚠️ Plan Expiring in ${diffD} Day(s)!` : `🚨 Plan Expired ${Math.abs(diffD)} Day(s) Ago!`;
              const body = diffD >= 0 ? `Renew ${s.name} before ${s.next_due_date} to keep portal active.` : `Grace period ends in ${5 + diffD} day(s) — renew now!`;
              sendWebPushToTargets("role='Admin' AND school_id=?", [s.id], title, body, `/?school=${s.slug}`).catch(() => {});
              mapL[s.id] = { count: ent.count + 1, lastTs: Date.now() };
              await setKv(logK, JSON.stringify(mapL));
            }
          } catch (e) {}
        }
      }
      try { await (await getSchoolClient(s)).execute({ sql: 'DELETE FROM notifications WHERE date < ?', args: [new Date(Date.now() - Math.max(7, Number(cfg.log_retention_days) || 30) * 86400000).toISOString()] }); } catch (e) {}
    }
    return { ok: 1, summary };
  }

  app.post('/api/saas/auto-rebuild-apk', auth(['Admin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const sc = req.school;
      if (!sc || sc.slug === 'demo') return res.json({ skipped: true });
      if (!(sc.plan_status === 'paid' || sc.slug === 'default' || sc.apk_status === 'ready' || sc.apk_status === 'building')) return res.json({ skipped: true });
      const lastTs = sc.last_apk_build_at ? new Date(sc.last_apk_build_at).getTime() : 0;
      if (lastTs && (Date.now() - lastTs) < 45 * 1000) return res.json({ skipped: true, reason: 'cooldown' });
      await triggerGithubApkBuild(sc, req);
      apkRelCache.delete(String(sc.slug).toLowerCase());
      res.json({ ok: 1, started: true });
    } catch (e) { res.json({ ok: 0, error: e.message }); }
  });

  app.get('/api/saas/apk-update-check', async (req, res) => {
    try {
      res.setHeader('Cache-Control', 'no-store');
      const slug = String(req.query.school || 'default').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
      if (!slug || slug === 'demo') return res.json({ ready: false });
      const rel = await checkApkReleaseReady(slug, true);
      if (!rel || !rel.ready) return res.json({ ready: false });
      res.json({ ready: true, version: rel.version || '', downloadUrl: `/api/apk/${encodeURIComponent(slug)}` });
    } catch (e) { res.json({ ready: false }); }
  });

  app.get('/api/saas/apk-pending-alerts', async (req, res) => {
    try {
      await ensureSaasMaster();
      res.setHeader('Cache-Control', 'no-store');
      const slug = String(req.query.school || 'default').trim().toLowerCase(), role = String(req.query.role || '').trim(), userKey = String(req.query.user_key || '').trim();
      const sc = await resolveSchool({ query: { school: slug }, headers: req.headers });
      if (!sc || !role) return res.json({ alerts: [] });
      const sdb = await getSchoolClient(sc); await ensureSchoolSaasMeta(sdb);
      const alerts = [], baseUrl = resolvePlatformUrl(req, await getConfig()), scIcon = (sc.slug && sc.slug !== 'default') ? `${baseUrl}/api/saas/pwa-icon/${encodeURIComponent(sc.slug)}/192.png` : `${baseUrl}/icon-192.png`, sfIcon = `${baseUrl}/icon-192.png`;
      const cutoff = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
      if (role === 'Parent' && userKey) {
        const [ch, msgs, cmps] = await Promise.all([
          sdb.execute({ sql: "SELECT id, sender_name, message FROM school_chats WHERE room_type='admin_parent' AND parent_cnic=? AND sender_role='Admin' AND is_read=0 ORDER BY id DESC LIMIT 3", args: [userKey] }).catch(() => ({ rows: [] })),
          sdb.execute({ sql: "SELECT id, title, message FROM school_messages WHERE target IN ('All','Parent') AND created_at>=? ORDER BY id DESC LIMIT 2", args: [cutoff] }).catch(() => ({ rows: [] })),
          sdb.execute({ sql: "SELECT id, student_name, subject, status, response FROM school_complaints WHERE parent_cnic=? AND COALESCE(parent_read,0)=0 ORDER BY id DESC LIMIT 3", args: [userKey] }).catch(() => ({ rows: [] }))
        ]);
        ch.rows.forEach(c => alerts.push({ id: `pc_${c.id}`, title: `💬 ${sc.name} • ${c.sender_name || 'Admin'}`, body: c.message || 'New media message', url: `/?school=${sc.slug}`, icon: scIcon }));
        msgs.rows.forEach(m => alerts.push({ id: `pm_${m.id}`, title: `📣 ${sc.name} • ${m.title || 'Notice'}`, body: m.message, url: `/?school=${sc.slug}`, icon: scIcon }));
        cmps.rows.forEach(k => alerts.push({ id: `pk_${k.id}_${k.status}`, title: `📢 ${sc.name} • Complaint ${k.status}: ${k.student_name}`, body: k.response || k.subject, url: `/?school=${sc.slug}`, icon: scIcon }));
      } else if (role === 'Teacher' && userKey) {
        const tc = (await sdb.execute({ sql: 'SELECT id FROM teachers WHERE id=? OR LOWER(email)=LOWER(?) LIMIT 1', args: [Number(userKey) || 0, userKey] }).catch(() => ({ rows: [] }))).rows[0];
        const msgs = (await sdb.execute({ sql: "SELECT id, title, message FROM school_messages WHERE target IN ('All','Teacher') AND created_at>=? ORDER BY id DESC LIMIT 2", args: [cutoff] }).catch(() => ({ rows: [] }))).rows;
        msgs.forEach(m => alerts.push({ id: `tm_${m.id}`, title: `📣 ${sc.name} • ${m.title || 'Notice'}`, body: m.message, url: `/?school=${sc.slug}`, icon: scIcon }));
        if (tc) {
          const ch = (await sdb.execute({ sql: "SELECT id, sender_name, message FROM school_chats WHERE room_type='admin_teacher' AND teacher_id=? AND sender_role='Admin' AND is_read=0 ORDER BY id DESC LIMIT 3", args: [tc.id] }).catch(() => ({ rows: [] }))).rows;
          ch.rows.forEach(c => alerts.push({ id: `tc_${c.id}`, title: `💬 ${sc.name} • ${c.sender_name || 'Admin'}`, body: c.message || 'New media message', url: `/?school=${sc.slug}`, icon: scIcon }));
        }
      } else if (role === 'Admin') {
        const [ch, sup, cmps] = await Promise.all([
          sdb.execute("SELECT id, sender_name, message FROM school_chats WHERE sender_role!='Admin' AND is_read=0 ORDER BY id DESC LIMIT 3").catch(() => ({ rows: [] })),
          masterDb.execute({ sql: "SELECT id, sender_name, message FROM saas_support_chats WHERE school_id=? AND sender_role='SuperAdmin' AND is_read=0 ORDER BY id DESC LIMIT 2", args: [sc.id] }).catch(() => ({ rows: [] })),
          sdb.execute("SELECT id, student_name, subject FROM school_complaints WHERE COALESCE(admin_read,0)=0 ORDER BY id DESC LIMIT 3").catch(() => ({ rows: [] }))
        ]);
        ch.rows.forEach(c => alerts.push({ id: `ac_${c.id}`, title: `💬 ${sc.name} • ${c.sender_name}`, body: c.message || 'New media message', url: `/?school=${sc.slug}`, icon: scIcon }));
        sup.rows.forEach(s => alerts.push({ id: `as_${s.id}`, title: '🤖 SchoolField Support', body: s.message || 'New media message', url: `/?school=${sc.slug}`, icon: sfIcon }));
        cmps.rows.forEach(k => alerts.push({ id: `ak_${k.id}`, title: `📢 ${sc.name} • Complaint: ${k.student_name}`, body: k.subject, url: `/?school=${sc.slug}`, icon: scIcon }));
      } else if (role === 'SuperAdmin') {
        const [sup, p1, p2] = await Promise.all([
          masterDb.execute("SELECT id, school_name, school_slug, sender_name, message FROM saas_support_chats WHERE sender_role IN ('Admin','Visitor') AND is_read=0 ORDER BY id DESC LIMIT 3").catch(() => ({ rows: [] })),
          masterDb.execute("SELECT id, name, amount, currency FROM pending_signups WHERE status='pending' ORDER BY id DESC LIMIT 2").catch(() => ({ rows: [] })),
          masterDb.execute("SELECT id, school_name, school_slug, amount, currency FROM payment_requests WHERE status='pending' ORDER BY id DESC LIMIT 2").catch(() => ({ rows: [] }))
        ]);
        sup.rows.forEach(s => alerts.push({ id: `sas_${s.id}`, title: `🤖 ${s.school_name || s.sender_name}`, body: s.message || 'New media message', url: '/', icon: (s.school_slug && s.school_slug !== 'visitor' && s.school_slug !== 'default') ? `${baseUrl}/api/saas/pwa-icon/${encodeURIComponent(s.school_slug)}/192.png` : sfIcon }));
        p1.rows.forEach(x => alerts.push({ id: `sap_${x.id}`, title: `🆕 New Signup: ${x.name}`, body: `${x.currency} ${x.amount}`, url: '/', icon: sfIcon }));
        p2.rows.forEach(x => alerts.push({ id: `sar_${x.id}`, title: `💳 Renewal: ${x.school_name}`, body: `${x.currency} ${x.amount}`, url: '/', icon: x.school_slug ? `${baseUrl}/api/saas/pwa-icon/${encodeURIComponent(x.school_slug)}/192.png` : sfIcon }));
      }
      res.json({ alerts });
    } catch (e) { res.json({ alerts: [] }); }
  });
  app.get('/api/saas/push/vapid-key', async (req, res) => { try { await ensureSaasMaster(); const k = await getVapidKeys(); res.json({ publicKey: k.publicKey }); } catch (e) { res.status(500).json({ error: e.message }); } });
  app.post('/api/saas/push/subscribe', auth(['Admin', 'Teacher', 'Parent', 'SuperAdmin']), async (req, res) => {
    try { await ensureSaasMaster(); const sub = req.body?.subscription; if (!sub || !sub.endpoint) return res.status(400).json({ error: 'Invalid subscription' }); const subKey = crypto.createHash('sha256').update(String(sub.endpoint)).digest('hex').slice(0, 32), uKey = String(req.sess.cnic || req.sess.user || req.sess.id || ''), uUrl = String(req.body?.portal_url || (req.school?.slug && req.school.slug !== 'default' ? `/?school=${req.school.slug}` : '/')); await masterDb.execute({ sql: `INSERT INTO saas_push_subs(sub_key,role,school_id,user_key,subscription,last_title,last_body,last_url,created_at) VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(sub_key) DO UPDATE SET role=excluded.role, school_id=excluded.school_id, user_key=excluded.user_key, subscription=excluded.subscription, last_url=excluded.last_url`, args: [subKey, req.sess.role, Number(req.sess.school_id || 0), uKey, JSON.stringify(sub), 'SchoolField Alerts', 'Notifications active!', uUrl, new Date().toISOString()] }); res.json({ ok: 1, sub_key: subKey }); } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.post('/api/saas/push/unsubscribe', auth(['Admin', 'Teacher', 'Parent', 'SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const ep = req.body?.endpoint, uKey = String(req.sess.cnic || req.sess.user || req.sess.id || '');
      if (ep) { const subKey = crypto.createHash('sha256').update(String(ep)).digest('hex').slice(0, 32); await masterDb.execute({ sql: 'DELETE FROM saas_push_subs WHERE sub_key=?', args: [subKey] }); }
      else await masterDb.execute({ sql: 'DELETE FROM saas_push_subs WHERE role=? AND school_id=? AND user_key=?', args: [req.sess.role, Number(req.sess.school_id || 0), uKey] });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.post('/api/saas/push/notify-portal', auth(['Admin', 'Teacher']), async (req, res) => {
    try {
      const { kind, target = 'All', title = '', body = '', student_id, items = [] } = req.body, sid = Number(req.sess.school_id || 0), url = req.school?.slug ? `/?school=${req.school.slug}` : '/', scIcon = (req.school?.slug && req.school.slug !== 'default') ? `/api/saas/pwa-icon/${encodeURIComponent(req.school.slug)}/192.png` : '/icon-192.png';
      if (kind === 'message') {
        const msgTitle = `📣 ${String(title || 'School Notice').slice(0, 80)}`, msgBody = String(body || 'Check Messages & Documents').slice(0, 180);
        if (target === 'All' || target === 'Teacher') sendWebPushToTargets("role='Teacher' AND school_id=?", [sid], msgTitle, msgBody, url).catch(() => {});
        if (target === 'All' || target === 'Parent') sendWebPushToTargets("role='Parent' AND school_id=?", [sid], msgTitle, msgBody, url).catch(() => {});
      } else if (kind === 'fee' && student_id) {
        const st = (await req.db.execute({ sql: 'SELECT name, cnic FROM students WHERE id=?', args: [student_id] })).rows[0];
        if (st?.cnic) sendWebPushToTargets("role='Parent' AND school_id=? AND user_key=?", [sid, String(st.cnic)], `💵 Fee Receipt: ${st.name}`, String(body || 'Fee payment recorded').slice(0, 180), url).catch(() => {});
      } else if (kind === 'record' && Array.isArray(items) && items.length) {
        const stIds = [...new Set(items.map(x => x.student_id).filter(Boolean))];
        if (stIds.length) {
          const ph = stIds.map(() => '?').join(','), sts = (await req.db.execute({ sql: `SELECT id, name, cnic FROM students WHERE id IN (${ph})`, args: stIds })).rows;
          const byCnic = new Map();
          for (const it of items) {
            const st = sts.find(x => String(x.id) === String(it.student_id)); if (!st?.cnic) continue;
            if (it.type === 'attendance' && it.data?.status === 'Absent') byCnic.set(String(st.cnic), { t: `❌ Absent Alert: ${st.name}`, b: `${it.date || ''} • Class ${it.class || ''} ${it.subject || ''}` });
            else if (it.type === 'test') byCnic.set(String(st.cnic), { t: `📊 New Exam/Test Result: ${st.name}`, b: `${it.subject || it.data?.testType || 'Test'} (${it.date || ''})` });
          }
          for (const [cnic, info] of byCnic.entries()) sendWebPushToTargets("role='Parent' AND school_id=? AND user_key=?", [sid, cnic], info.t, info.b, url).catch(() => {});
        } else if (items[0]?.type === 'diary' && items[0]?.class) {
          const sts = (await req.db.execute({ sql: 'SELECT DISTINCT cnic FROM students WHERE class=?', args: [items[0].class] })).rows;
          for (const st of sts) if (st.cnic) sendWebPushToTargets("role='Parent' AND school_id=? AND user_key=?", [sid, String(st.cnic)], `📘 New Homework Diary (Class ${items[0].class})`, `${items[0].subject || ''}: ${String(items[0].data?.text || '').slice(0, 120)}`, url).catch(() => {});
        }
      }
      res.json({ ok: 1 });
    } catch (e) { res.json({ ok: 0 }); }
  });
  app.get('/api/saas/push-latest', async (req, res) => {
    try {
      await ensureSaasMaster();
      res.setHeader('Cache-Control', 'no-store');
      const k = String(req.query.k || '').trim();
      if (!k) return res.json({ title: 'SchoolField Notification', body: 'New message received.', url: '/', icon: '/icon-192.png' });
      const r = (await masterDb.execute({ sql: 'SELECT role, last_title, last_body, last_url, last_icon FROM saas_push_subs WHERE sub_key=? LIMIT 1', args: [k] })).rows[0];
      const u = r?.last_url || '/', t = r?.last_title || 'SchoolField Notification';
      res.json({ title: t, body: r?.last_body || 'Open portal to view update.', url: u, icon: r?.last_icon || '/icon-192.png' });
    } catch (e) { res.json({ title: 'SchoolField Notification', body: 'New update received.', url: '/', icon: '/icon-192.png' }); }
  });
app.get('/api/saas/app-sw.js', (req, res) => {
    res.setHeader('Content-Type', 'application/javascript');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Service-Worker-Allowed', '/');
    res.send(`self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.includes('/api/'))return;e.respondWith(fetch(e.request));});`);
  });
  app.get(['/school/:slug/sw.js', '/api/saas/pwa/:slug/sw.js'], (req, res) => {
    res.setHeader('Content-Type', 'application/javascript');
    res.setHeader('Cache-Control', 'no-store');
    res.send(`self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.includes('/api/'))return;e.respondWith(fetch(e.request));});`);
  });
  app.get(['/school/:slug', '/school/:slug/', '/api/saas/pwa/:slug', '/api/saas/pwa/:slug/'], async (req, res) => {
    try {
      const slug = String(req.params.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
      if (!slug) return res.redirect('/');
      if (!req.path.endsWith('/') || req.path.startsWith('/api/saas/pwa/')) {
        const qs = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
        return res.redirect(302, `/school/${encodeURIComponent(slug)}/${qs}`);
      }
      const fs = require('fs'), path = require('path');
      const idxPath = [path.join(process.cwd(), 'public', 'index.html'), path.join(__dirname, 'public', 'index.html')].find(p => fs.existsSync(p));
      let html = '';
      if (idxPath) html = fs.readFileSync(idxPath, 'utf8');
      else {
        const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
        const r = await fetch(`${proto}://${req.get('host')}/index.html`);
        html = await r.text();
      }
      const mfTag = `<base href="/"><link rel="manifest" href="/api/saas/manifest.json?school=${encodeURIComponent(slug)}">`;
      html = html.replace(/<link[^>]*rel=["']manifest["'][^>]*>/gi, '');
      html = /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, m => m + mfTag) : (mfTag + html);
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.send(html);
    } catch (e) { res.redirect(`/?school=${encodeURIComponent(req.params.slug || '')}`); }
  });
  app.get('/api/saas/push-sw.js', (req, res) => { res.setHeader('Content-Type', 'application/javascript'); res.setHeader('Cache-Control', 'no-store'); res.setHeader('Service-Worker-Allowed', '/api/saas/push/'); res.send(`self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));self.addEventListener('push',e=>{e.waitUntil((async()=>{let d={title:'SchoolField Alert',body:'New notification received!',url:'/'};try{if(e.data)d=e.data.json();else{const sub=await self.registration.pushManager.getSubscription();if(sub){const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(sub.endpoint));const k=Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,32);const r=await fetch('/api/saas/push-latest?k='+k+'&_t='+Date.now(),{cache:'no-store'});if(r.ok)d=await r.json();}}}catch(err){}const ic=d.icon||'/icon-192.png';await self.registration.showNotification(d.title||'SchoolField',{body:d.body||'',icon:ic,badge:ic,vibrate:[200,100,200],tag:'sf-push-'+Date.now(),renotify:true,data:{url:d.url||'/'}});})());});self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||'/';e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus'in c){try{c.navigate(u);}catch(er){}return c.focus();}}if(clients.openWindow)return clients.openWindow(u);}));});`); });

  async function checkParentAccountLock(schoolId, key) {
    await masterReady;
    const ak = `par:${schoolId}:${String(key || '').trim().toLowerCase()}`, now = Date.now(), win = 15 * 60 * 1000;
    const r = await masterDb.execute({ sql: 'SELECT count, first_at FROM login_attempts WHERE ip=?', args: [ak] }).catch(() => ({ rows: [] }));
    if (!r.rows.length) return { ok: true, ak };
    const rec = r.rows[0];
    if (now - Number(rec.first_at) > win) {
      await masterDb.execute({ sql: 'DELETE FROM login_attempts WHERE ip=?', args: [ak] }).catch(() => {});
      return { ok: true, ak };
    }
    return { ok: Number(rec.count) < 5, ak, count: Number(rec.count) };
  }

  async function recordParentFail(ak, schoolId, schoolDb, schoolSlug, key, ip) {
    await masterReady;
    const now = Date.now(), win = 15 * 60 * 1000;
    const r = await masterDb.execute({ sql: 'SELECT count, first_at FROM login_attempts WHERE ip=?', args: [ak] }).catch(() => ({ rows: [] }));
    let newCnt = 1;
    if (!r.rows.length || now - Number(r.rows[0].first_at) > win) {
      await masterDb.execute({ sql: 'INSERT OR REPLACE INTO login_attempts(ip, count, first_at) VALUES(?,1,?)', args: [ak, now] }).catch(() => {});
    } else {
      newCnt = Number(r.rows[0].count) + 1;
      await masterDb.execute({ sql: 'UPDATE login_attempts SET count=? WHERE ip=?', args: [newCnt, ak] }).catch(() => {});
    }
    await recordFailedLogin(ip);
    if (newCnt === 5) {
      const msg = `🚨 Security Alert: 5 failed Parent login attempts on ID "${key}" (IP: ${ip}) — locked for 15 mins.`;
      await schoolDb.execute({ sql: 'INSERT INTO notifications(actor_name,message,date) VALUES(?,?,?)', args: ['Security System', msg, new Date().toISOString()] }).catch(() => {});
      sendWebPushToTargets("role='Admin' AND school_id=?", [schoolId], '🚨 Parent Login Security Alert', `5 wrong attempts on ID ${key} — locked 15m`, `/?school=${schoolSlug}`).catch(() => {});
    }
  }

  function shortDeviceName(req) {
    const ua = String(req.headers['user-agent'] || '');
    if (/wv\)|Android/i.test(ua)) return 'Android / Mobile';
    if (/iPhone|iPad/i.test(ua)) return 'iPhone / iPad';
    if (/Windows/i.test(ua)) return 'Windows PC';
    if (/Mac/i.test(ua)) return 'Mac';
    return 'Web Browser';
  }

  app.locals.handleParentLogin = async (req, res, schoolRow, schoolDb, ip) => {
    await ensureSchoolSaasMeta(schoolDb);
    const key = String(req.body?.user || '').trim(), pass = String(req.body?.pass || '').trim();
    const accLock = await checkParentAccountLock(schoolRow.id, key);
    if (!accLock.ok) return res.status(429).json({ error: 'Account temporarily locked (5 wrong attempts). Wait 15 minutes or contact School Admin.' });

    const r = await schoolDb.execute({ sql: 'SELECT * FROM students WHERE LOWER(TRIM(cnic))=LOWER(?)', args: [key] });
    if (!r.rows.length) {
      await recordParentFail(accLock.ak, schoolRow.id, schoolDb, schoolRow.slug, key, ip);
      return res.status(401).json({ error: 'Parent ID / CNIC not registered' });
    }
    if (r.rows.every(st => st.portalLocked)) {
      const scInfo = await schoolDb.execute('SELECT phone FROM school WHERE id=1');
      const scPh = scInfo.rows[0]?.phone ? ` (${scInfo.rows[0].phone})` : '';
      return res.status(403).json({ error: `Portal LOCKED due to fee/admin restriction. Contact School${scPh}.` });
    }

    const canonKey = String(r.rows[0].cnic || key).trim();
    const acc = (await schoolDb.execute({ sql: 'SELECT * FROM parent_accounts WHERE LOWER(TRIM(login_key))=LOWER(?) LIMIT 1', args: [canonKey] })).rows[0];
    if (!acc || !acc.pass_hash) {
      const meta = (await schoolDb.execute('SELECT id_label FROM school ORDER BY id ASC LIMIT 1')).rows[0];
      const hasPhone = r.rows.some(s => String(s.phone || '').replace(/\D/g, '').length >= 4);
      return res.json({ needsSetup: true, user: canonKey, idLabel: meta?.id_label || 'Parent ID', hasPhone, school: schoolRow.slug });
    }
    if (!pass || !bcrypt.compareSync(pass, acc.pass_hash)) {
      await recordParentFail(accLock.ak, schoolRow.id, schoolDb, schoolRow.slug, canonKey, ip);
      return res.status(401).json({ error: !pass ? 'Enter your Parent Password / PIN (Contact School Admin if forgotten).' : 'Incorrect Parent Password / PIN!' });
    }

    await masterDb.execute({ sql: 'DELETE FROM login_attempts WHERE ip IN (?,?)', args: [ip, accLock.ak] }).catch(() => {});
    const nowIso = new Date().toISOString(), dev = shortDeviceName(req);
    await schoolDb.execute({ sql: 'UPDATE parent_accounts SET last_login_at=?, last_login_device=? WHERE LOWER(TRIM(login_key))=LOWER(?)', args: [nowIso, dev, canonKey] }).catch(() => {});
    const pName = r.rows[0].parent_name || r.rows[0].name;
    const t = await createSession({ role: 'Parent', school_id: schoolRow.id, school_slug: schoolRow.slug, user_key: canonKey, name: pName });
    sendWebPushToTargets("role='Parent' AND school_id=? AND LOWER(user_key)=LOWER(?)", [schoolRow.id, canonKey], `🔐 New Login — ${schoolRow.name}`, `Parent Portal accessed from ${dev}`, `/?school=${schoolRow.slug}`).catch(() => {});
    return res.json({ token: t, role: 'Parent', name: pName, school: schoolRow.slug });
  };

  app.post('/api/saas/parent-first-setup', async (req, res) => {
    const ip = getClientIp(req);
    if (!(await checkRateLimit(ip))) return res.status(429).json({ error: 'Too many requests. Wait 15 minutes.' });
    try {
      const sc = await resolveSchool(req);
      if (!sc) return res.status(404).json({ error: 'School not found' });
      if (sc.status === 'locked') return res.status(403).json({ error: 'School portal is LOCKED by Super Admin.' });
      const sdb = await getSchoolClient(sc); await ensureSchoolSaasMeta(sdb);

      const { user, phone_last4 = '', verify_detail = '', new_pass = '' } = req.body || {};
      const key = String(user || '').trim();
      const accLock = await checkParentAccountLock(sc.id, key);
      if (!accLock.ok) return res.status(429).json({ error: 'Too many wrong verification attempts! Locked for 15 minutes.' });
      if (!new_pass || String(new_pass).length < 6) return res.status(400).json({ error: 'Create a 6-digit PIN or 6+ character Password.' });

      const r = await sdb.execute({ sql: 'SELECT * FROM students WHERE LOWER(TRIM(cnic))=LOWER(?)', args: [key] });
      if (!r.rows.length) { await recordParentFail(accLock.ak, sc.id, sdb, sc.slug, key, ip); return res.status(404).json({ error: 'Parent ID not found' }); }
      if (r.rows.every(st => st.portalLocked)) return res.status(403).json({ error: 'Portal is locked. Contact School.' });

      const canonKey = String(r.rows[0].cnic || key).trim();
      const existing = (await sdb.execute({ sql: 'SELECT pass_hash FROM parent_accounts WHERE LOWER(TRIM(login_key))=LOWER(?) LIMIT 1', args: [canonKey] })).rows[0];
      if (existing?.pass_hash) return res.status(403).json({ error: 'PIN / Password already set! Please login directly or contact School Admin to reset.' });

      const activeKids = r.rows.filter(st => !st.portalLocked);
      const savedPhones = activeKids.map(s => String(s.phone || '').replace(/\D/g, '')).filter(d => d.length >= 4);
      if (savedPhones.length) {
        const inp4 = String(phone_last4 || '').replace(/\D/g, '').slice(-4);
        if (inp4.length !== 4 || !savedPhones.some(p => p.slice(-4) === inp4)) {
          await recordParentFail(accLock.ak, sc.id, sdb, sc.slug, canonKey, ip);
          return res.status(401).json({ error: 'Verification failed: Phone last 4 digits do not match school record!' });
        }
      }

      const vClean = String(verify_detail || '').trim().toLowerCase();
      if (!vClean) return res.status(400).json({ error: 'Enter Child First Name, Roll No, or Joining Date (YYYY-MM-DD)!' });
      const matchedKid = activeKids.some(s => {
        const full = String(s.name || '').trim().toLowerCase(), first = full.split(/\s+/)[0] || '';
        const roll = String(s.roll || '').trim().toLowerCase(), jd = String(s.joining_date || '').trim().toLowerCase();
        return vClean === first || vClean === full || (roll && vClean === roll) || (jd && vClean === jd);
      });
      if (!matchedKid) {
        await recordParentFail(accLock.ak, sc.id, sdb, sc.slug, canonKey, ip);
        return res.status(401).json({ error: 'Verification failed: Child name / Roll No / Joining Date did not match!' });
      }

      const nowIso = new Date().toISOString(), dev = shortDeviceName(req);
      await sdb.execute({
        sql: `INSERT INTO parent_accounts(login_key,pass_hash,pass_enc,last_login_at,last_login_device,updated_at) VALUES(?,?,?,?,?,?)
              ON CONFLICT(login_key) DO UPDATE SET pass_hash=excluded.pass_hash, pass_enc=excluded.pass_enc, last_login_at=excluded.last_login_at, last_login_device=excluded.last_login_device, updated_at=excluded.updated_at`,
        args: [canonKey, bcrypt.hashSync(String(new_pass), 10), encPwd(String(new_pass)), nowIso, dev, nowIso]
      });
      await masterDb.execute({ sql: 'DELETE FROM login_attempts WHERE ip IN (?,?)', args: [ip, accLock.ak] }).catch(() => {});
      await sdb.execute({ sql: 'INSERT INTO notifications(actor_name,message,date) VALUES(?,?,?)', args: ['Parent Security', `🔑 Parent "${r.rows[0].parent_name || canonKey}" verified & activated Portal PIN`, nowIso] }).catch(() => {});
      const pName = r.rows[0].parent_name || r.rows[0].name;
      const t = await createSession({ role: 'Parent', school_id: sc.id, school_slug: sc.slug, user_key: canonKey, name: pName });
      res.json({ ok: 1, token: t, role: 'Parent', name: pName, school: sc.slug });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/parent/security', auth(['Parent']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const key = String(req.sess.cnic || req.sess.user || '');
      const [acc, ses] = await Promise.all([
        req.db.execute({ sql: 'SELECT last_login_at, last_login_device, updated_at FROM parent_accounts WHERE LOWER(TRIM(login_key))=LOWER(?) LIMIT 1', args: [key] }),
        masterDb.execute({ sql: "SELECT COUNT(*) c FROM sessions WHERE school_id=? AND role='Parent' AND LOWER(user_key)=LOWER(?)", args: [req.sess.school_id, key] })
      ]);
      res.json({ ...(acc.rows[0] || {}), active_sessions: Number(ses.rows[0]?.c || 1) });
    } catch (e) { res.json({ active_sessions: 1 }); }
  });

  app.post('/api/saas/parent/change-pin', auth(['Parent']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const key = String(req.sess.cnic || req.sess.user || ''), { current_pass = '', new_pass = '' } = req.body || {};
      if (String(new_pass).length < 6) return res.status(400).json({ error: 'New PIN / Password must be at least 6 characters!' });
      const acc = (await req.db.execute({ sql: 'SELECT pass_hash FROM parent_accounts WHERE LOWER(TRIM(login_key))=LOWER(?) LIMIT 1', args: [key] })).rows[0];
      if (acc?.pass_hash && !bcrypt.compareSync(String(current_pass), acc.pass_hash)) return res.status(401).json({ error: 'Current PIN / Password is incorrect!' });
      const nowIso = new Date().toISOString();
      await req.db.execute({
        sql: `INSERT INTO parent_accounts(login_key,pass_hash,pass_enc,updated_at) VALUES(?,?,?,?)
              ON CONFLICT(login_key) DO UPDATE SET pass_hash=excluded.pass_hash, pass_enc=excluded.pass_enc, updated_at=excluded.updated_at`,
        args: [key, bcrypt.hashSync(String(new_pass), 10), encPwd(String(new_pass)), nowIso]
      });
      const curTok = req.headers.authorization?.replace('Bearer ', '') || '';
      await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role='Parent' AND LOWER(user_key)=LOWER(?) AND token!=?", args: [req.sess.school_id, key, curTok] }).catch(() => {});
      res.json({ ok: 1, message: '✅ PIN updated & other devices logged out!' });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/parent/logout-all', auth(['Parent']), async (req, res) => {
    try {
      const key = String(req.sess.cnic || req.sess.user || ''), curTok = req.headers.authorization?.replace('Bearer ', '') || '';
      await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role='Parent' AND LOWER(user_key)=LOWER(?) AND token!=?", args: [req.sess.school_id, key, curTok] });
      res.json({ ok: 1, message: '🚪 Logged out from all other phones/browsers!' });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/admin-parent-accounts', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const [stRes, paRes] = await Promise.all([
        req.db.execute('SELECT id, name, class, roll, cnic, parent_name, phone, portalLocked FROM students ORDER BY parent_name, name'),
        req.db.execute('SELECT * FROM parent_accounts')
      ]);
      const accMap = new Map(paRes.rows.map(a => [String(a.login_key || '').trim().toLowerCase(), a]));
      const pMap = new Map();
      for (const s of stRes.rows) {
        const key = String(s.cnic || '').trim(), kl = key.toLowerCase();
        if (!key) continue;
        if (!pMap.has(kl)) {
          const a = accMap.get(kl);
          pMap.set(kl, { login_key: key, parent_name: s.parent_name || s.name, phone: s.phone || '', pass_plain: a ? decPwd(a.pass_enc) : '', has_pass: !!(a && a.pass_hash), last_login_at: a?.last_login_at || '', last_login_device: a?.last_login_device || '', children: [] });
        }
        pMap.get(kl).children.push({ id: s.id, name: s.name, class: s.class, roll: s.roll || '', locked: !!s.portalLocked });
      }
      res.json({ parents: Array.from(pMap.values()) });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/admin-parent-security', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const { login_key, action, new_pass } = req.body || {}, key = String(login_key || '').trim();
      if (!key) return res.status(400).json({ error: 'Parent ID required' });
      const ak = `par:${req.sess.school_id}:${key.toLowerCase()}`;
      if (action === 'logout_all') {
        await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role='Parent' AND LOWER(user_key)=LOWER(?)", args: [req.sess.school_id, key] });
        return res.json({ ok: 1, message: `🚪 Logged out all active sessions for ${key}!` });
      }
      if (action === 'unlock_attempts') {
        await masterDb.execute({ sql: 'DELETE FROM login_attempts WHERE ip=?', args: [ak] });
        return res.json({ ok: 1, message: `🔓 Login lock cleared for ${key}!` });
      }
      if (!new_pass || String(new_pass).length < 6) return res.status(400).json({ error: 'PIN / Password must be at least 6 characters!' });
      const nowIso = new Date().toISOString();
      await req.db.execute({
        sql: `INSERT INTO parent_accounts(login_key,pass_hash,pass_enc,updated_at) VALUES(?,?,?,?)
              ON CONFLICT(login_key) DO UPDATE SET pass_hash=excluded.pass_hash, pass_enc=excluded.pass_enc, updated_at=excluded.updated_at`,
        args: [key, bcrypt.hashSync(String(new_pass), 10), encPwd(String(new_pass)), nowIso]
      });
      await masterDb.execute({ sql: 'DELETE FROM login_attempts WHERE ip=?', args: [ak] }).catch(() => {});
      await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role='Parent' AND LOWER(user_key)=LOWER(?)", args: [req.sess.school_id, key] }).catch(() => {});
      res.json({ ok: 1, pass_plain: String(new_pass), message: `✅ Parent PIN updated for ${key}!` });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/vault-sync', auth(['Admin', 'Teacher']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const { target_role, target_user, plain_pass } = req.body; if (!plain_pass) return res.json({ ok: 0 });
      const role = target_role === 'Teacher' ? 'Teacher' : (req.sess.role === 'Teacher' ? 'Teacher' : 'Admin');
      if (req.sess.role === 'Teacher' && role !== 'Teacher') return res.status(403).json({ error: 'Forbidden' });
      if (role === 'Admin') {
        const u = String(target_user || req.sess.user || '').trim(), r = (await req.db.execute({ sql: 'SELECT id, pass FROM admins WHERE LOWER(user)=LOWER(?) LIMIT 1', args: [u] })).rows[0];
        if (r && bcrypt.compareSync(String(plain_pass), r.pass)) await req.db.execute({ sql: 'UPDATE admins SET pass_enc=? WHERE id=?', args: [encPwd(String(plain_pass)), r.id] });
      } else {
        const u = String(target_user || req.sess.user || '').trim();
        const r = req.sess.role === 'Teacher' ? (await req.db.execute({ sql: 'SELECT id, pass FROM teachers WHERE id=? LIMIT 1', args: [req.sess.id] })).rows[0] : (await req.db.execute({ sql: 'SELECT id, pass FROM teachers WHERE LOWER(email)=LOWER(?) OR LOWER(name)=LOWER(?) ORDER BY id DESC LIMIT 1', args: [u, u] })).rows[0];
        if (r && bcrypt.compareSync(String(plain_pass), r.pass)) await req.db.execute({ sql: 'UPDATE teachers SET pass_enc=? WHERE id=?', args: [encPwd(String(plain_pass)), r.id] });
      }
      res.json({ ok: 1 });
    } catch (e) { res.json({ ok: 0 }); }
  });

  app.get('/api/saas/admin-exams-results', auth(['Admin']), async (req, res) => {
    try {
      const [stRes, recRes] = await Promise.all([req.db.execute('SELECT id, name, class, roll, parent_name FROM students ORDER BY class, name'), req.db.execute("SELECT id, date, class, subject, student_id, student_name, data FROM records WHERE type='test' ORDER BY date DESC, id DESC LIMIT 1000")]);
      const stMap = new Map(stRes.rows.map(s => [String(s.id), s]));
      const rows = recRes.rows.map(r => {
        let d = {}; try { d = JSON.parse(r.data || '{}'); } catch (e) {}
        const marks = d.marks || {}, subs = Object.keys(marks);
        let got = 0, tot = 0; subs.forEach(s => { got += Number(marks[s]?.gained) || 0; tot += Number(marks[s]?.total) || 0; });
        const st = stMap.get(String(r.student_id));
        return { id: r.id, student_id: r.student_id, student_name: st?.name || r.student_name || '-', parent_name: st?.parent_name || '-', class: r.class || st?.class || '-', roll: st?.roll || '-', date: r.date, exam: d.testType || r.subject || '-', year: d.year || '', remarks: d.remarks || '', marks, gained: got, total: tot, pct: tot ? Math.round((got / tot) * 100) : 0 };
      });
      res.json({ rows, classes: [...new Set(rows.map(x => x.class))], exams: [...new Set(rows.map(x => x.exam))] });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/admin-teacher-full/:id', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const tid = Number(req.params.id), t = (await req.db.execute({ sql: 'SELECT * FROM teachers WHERE id=?', args: [tid] })).rows[0];
      if (!t) return res.status(404).json({ error: 'Teacher not found' });
      const [salaries, attendance, activity] = await Promise.all([
        req.db.execute({ sql: 'SELECT * FROM salaries WHERE teacher_id=? ORDER BY id DESC LIMIT 50', args: [tid] }).catch(() => ({ rows: [] })),
        req.db.execute({ sql: 'SELECT * FROM teacher_attendance WHERE teacher_id=? ORDER BY date DESC LIMIT 60', args: [tid] }).catch(() => ({ rows: [] })),
        req.db.execute({ sql: 'SELECT id, type, date, class, subject, student_name, updated_at FROM records WHERE teacher_id=? ORDER BY id DESC LIMIT 120', args: [tid] }).catch(() => ({ rows: [] }))
      ]);
      const { pass, pass_enc, ...safeT } = t;
      res.json({ teacher: { ...safeT, pass_plain: decPwd(pass_enc) }, salaries: salaries.rows, attendance: attendance.rows, activity: activity.rows });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.put('/api/saas/admin-teacher/:id', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const tid = Number(req.params.id), { name, email, phone, joining_date, active, new_pass } = req.body;
      const t = (await req.db.execute({ sql: 'SELECT * FROM teachers WHERE id=?', args: [tid] })).rows[0];
      if (!t) return res.status(404).json({ error: 'Teacher not found' });
      await req.db.execute({ sql: 'UPDATE teachers SET name=COALESCE(?,name), email=COALESCE(?,email), phone=COALESCE(?,phone), joining_date=COALESCE(?,joining_date), active=COALESCE(?,active) WHERE id=?', args: [name !== undefined ? String(name).trim() : null, email !== undefined ? String(email).trim() : null, phone !== undefined ? String(phone).trim() : null, joining_date !== undefined ? String(joining_date).trim() : null, active !== undefined ? (active ? 1 : 0) : null, tid] });
      if (new_pass && String(new_pass).length >= 4) await req.db.execute({ sql: 'UPDATE teachers SET pass=?, pass_enc=? WHERE id=?', args: [bcrypt.hashSync(String(new_pass), 10), encPwd(String(new_pass)), tid] });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.post('/api/saas/admin-teacher/:id/pay-salary', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const tid = Number(req.params.id), { month, year, amount, date } = req.body;
      if (!month || !year || !amount) return res.status(400).json({ error: 'Month, Year & Amount required' });
      const t = (await req.db.execute({ sql: 'SELECT id, name FROM teachers WHERE id=?', args: [tid] })).rows[0]; if (!t) return res.status(404).json({ error: 'Teacher not found' });
      const dt = (date && /^\d{4}-\d{2}-\d{2}$/.test(String(date))) ? String(date) : new Date().toISOString().slice(0, 10), actor = req.sess.name || req.sess.user || 'Admin';
      await req.db.execute({ sql: 'INSERT INTO salaries(teacher_id,teacher_name,month,year,amount,date,paid_by) VALUES(?,?,?,?,?,?,?)', args: [t.id, t.name, String(month), String(year), String(amount), dt, actor] }).catch(async () => { await req.db.execute({ sql: 'INSERT INTO salaries(teacher_id,month,year,amount,date) VALUES(?,?,?,?,?)', args: [t.id, String(month), String(year), String(amount), dt] }); });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.post('/api/saas/admin-teacher/:id/attendance', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const tid = Number(req.params.id), { date, status = 'Present', note = '' } = req.body;
      if (!date) return res.status(400).json({ error: 'Date required' });
      const t = (await req.db.execute({ sql: 'SELECT id, name FROM teachers WHERE id=?', args: [tid] })).rows[0]; if (!t) return res.status(404).json({ error: 'Teacher not found' });
      await req.db.execute({ sql: 'DELETE FROM teacher_attendance WHERE teacher_id=? AND date=?', args: [tid, date] }).catch(() => {});
      await req.db.execute({ sql: 'INSERT INTO teacher_attendance(teacher_id,teacher_name,date,status,note) VALUES(?,?,?,?,?)', args: [t.id, t.name, date, status, String(note || '').trim()] }).catch(async () => { await req.db.execute({ sql: 'INSERT INTO teacher_attendance(teacher_id,date,status) VALUES(?,?,?)', args: [t.id, date, status] }); });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  	
  app.delete('/api/saas/admin-teacher/:id', auth(['Admin']), async (req, res) => { try { await req.db.execute({ sql: 'DELETE FROM teachers WHERE id=?', args: [Number(req.params.id)] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });

app.get('/api/saas/activity-cards', auth(['Admin', 'Teacher']), async (req, res) => {
    try {
res.setHeader('Cache-Control', 'no-store');
      await ensureSchoolSaasMeta(req.db);
      const isTch = req.sess.role === 'Teacher';
      const [recRes, stRes, tcRes] = await Promise.all([
        isTch
          ? req.db.execute({ sql: 'SELECT id, type, date, class, subject, student_id, student_name, teacher_id, data, updated_at FROM records WHERE teacher_id=? ORDER BY date DESC, id DESC LIMIT 600', args: [Number(req.sess.id)] })
          : req.db.execute('SELECT id, type, date, class, subject, student_id, student_name, teacher_id, data, updated_at FROM records ORDER BY date DESC, id DESC LIMIT 900'),
        req.db.execute('SELECT id, name, class, roll FROM students').catch(() => ({ rows: [] })),
        req.db.execute('SELECT id, name FROM teachers ORDER BY name').catch(() => ({ rows: [] }))
      ]);
      const stMap = new Map(stRes.rows.map(s => [String(s.id), s]));
      const tcMap = new Map(tcRes.rows.map(t => [String(t.id), t.name]));
      const rows = recRes.rows.map(r => {
        let d = {}; try { d = JSON.parse(r.data || '{}'); } catch (e) {}
        const st = stMap.get(String(r.student_id));
        return {
          id: r.id,
          type: r.type || '',
          date: r.date || '',
          class: r.class || st?.class || '-',
          subject: r.subject || '',
          student_id: r.student_id,
          student_name: r.student_name || st?.name || 'All',
          roll: st?.roll || '',
          teacher_id: r.teacher_id,
          teacher_name: tcMap.get(String(r.teacher_id)) || 'Admin / Staff',
          data: d,
          updated_at: r.updated_at || ''
        };
      });
      res.json({ rows, teachers: tcRes.rows, classes: [...new Set(rows.map(x => x.class).filter(Boolean))] });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.put('/api/saas/activity-record/:id', auth(['Admin']), async (req, res) => {
    try {
      const id = Number(req.params.id);
      const rec = (await req.db.execute({ sql: 'SELECT * FROM records WHERE id=?', args: [id] })).rows[0];
      if (!rec) return res.status(404).json({ error: 'Record not found' });
      let cur = {}; try { cur = JSON.parse(rec.data || '{}'); } catch (e) {}
      const nextData = { ...cur, ...(req.body?.data || {}) };
      const now = new Date().toISOString();
      await req.db.execute({ sql: 'UPDATE records SET data=?, updated_at=? WHERE id=?', args: [JSON.stringify(nextData), now, id] });
      const actor = req.sess.name || req.sess.user || 'Admin';
      await req.db.execute({ sql: 'INSERT INTO notifications(actor_name,message,date) VALUES(?,?,?)', args: [`${actor} (Admin)`, `✏️ Edited ${rec.type} (${rec.class || '-'} • ${rec.student_name || 'All'} • ${rec.date})`, now] }).catch(() => {});
      res.json({ ok: 1, data: nextData });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.delete('/api/saas/activity-record/:id', auth(['Admin']), async (req, res) => {
    try {
      const id = Number(req.params.id);
      const rec = (await req.db.execute({ sql: 'SELECT type, date, class, student_name FROM records WHERE id=?', args: [id] })).rows[0];
      if (!rec) return res.status(404).json({ error: 'Record not found' });
      await req.db.execute({ sql: 'DELETE FROM records WHERE id=?', args: [id] });
      const actor = req.sess.name || req.sess.user || 'Admin';
      await req.db.execute({ sql: 'INSERT INTO notifications(actor_name,message,date) VALUES(?,?,?)', args: [`${actor} (Admin)`, `🗑️ Deleted ${rec.type} (${rec.class || '-'} • ${rec.student_name || 'All'} • ${rec.date})`, new Date().toISOString()] }).catch(() => {});
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.use('/api/ping', async (req, res, next) => { try { await runSaasMaintenance(false); } catch (e) {} next(); });
  app.get('/api/saas/cron', async (req, res) => { const sec = process.env.CRON_SECRET; if (sec && req.headers.authorization !== `Bearer ${sec}` && req.query.secret !== sec) return res.status(401).json({ error: 'Unauthorized' }); try { res.json(await runSaasMaintenance(true)); } catch (e) { res.status(500).json({ error: e.message }); } });

  app.get('/api/saas/pwa-icon/:slug/:file', async (req, res) => {
    try {
      const slug = String(req.params.slug || '').trim().toLowerCase(), sz = Math.min(512, Math.max(48, parseInt(req.params.file, 10) || 192));
      const sc = slug ? await resolveSchool({ query: { school: slug }, headers: req.headers }) : null;
      let logo = '';
      if (sc && sc.slug !== 'demo') {
        try { logo = (await (await getSchoolClient(sc)).execute('SELECT logo FROM school ORDER BY id ASC LIMIT 1')).rows[0]?.logo || ''; } catch (e) {}
      }
      const m = String(logo || '').match(/^data:(image\/(?:png|jpe?g|webp|gif));base64,(.+)$/i);
      if (!m) return res.redirect(sz >= 400 ? '/icon-512.png' : '/icon-192.png');
      let buf = Buffer.from(m[2].replace(/\s+/g, ''), 'base64'), mime = m[1].toLowerCase();
      try {
        const sharp = require('sharp');
        buf = await sharp(buf).resize(sz, sz, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } }).png().toBuffer();
        mime = 'image/png';
      } catch (e) {}
      res.setHeader('Content-Type', mime);
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.send(buf);
    } catch (e) { res.redirect('/icon-192.png'); }
  });

  app.get('/api/saas/manifest.json', async (req, res) => {
    try {
      const slug = req.query.school ? String(req.query.school).trim().toLowerCase() : '';
      const schoolRow = slug ? await resolveSchool({ query: { school: slug }, headers: req.headers }) : null;
      const isCustom = !!(schoolRow && schoolRow.slug && (slug || schoolRow.slug !== 'default'));
      const appName = isCustom ? schoolRow.name : 'SchoolField Cloud';
      const scopeUrl = isCustom ? `/school/${encodeURIComponent(schoolRow.slug)}/` : '/';
      const startUrl = scopeUrl;
      let icons = [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }];
      if (isCustom) {
        try {
          const logo = (await (await getSchoolClient(schoolRow)).execute('SELECT logo FROM school ORDER BY id ASC LIMIT 1')).rows[0]?.logo || '';
          const m = String(logo).match(/^data:(image\/(?:png|jpe?g|webp|gif));base64,(.+)$/i);
          if (m) {
            const hash = crypto.createHash('sha1').update(logo).digest('hex').slice(0, 8);
            let mime = m[1].toLowerCase(), hasSharp = false, szStr = '192x192';
            try { require.resolve('sharp'); hasSharp = true; } catch (e) {}
            if (hasSharp) {
              icons = [
                { src: `/api/saas/pwa-icon/${encodeURIComponent(schoolRow.slug)}/192.png?v=${hash}`, sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
                { src: `/api/saas/pwa-icon/${encodeURIComponent(schoolRow.slug)}/512.png?v=${hash}`, sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
              ];
            } else {
              const buf = Buffer.from(m[2].replace(/\s+/g, ''), 'base64');
              if (buf.length > 24 && buf.toString('ascii', 1, 4) === 'PNG') {
                const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
                if (w >= 48 && h >= 48) szStr = `${w}x${h}`;
              }
             icons = [
                { src: `/api/saas/pwa-icon/${encodeURIComponent(schoolRow.slug)}/192.png?v=${hash}`, sizes: '192x192', type: 'image/png', purpose: 'any' },
                { src: `/api/saas/pwa-icon/${encodeURIComponent(schoolRow.slug)}/512.png?v=${hash}`, sizes: '512x512', type: 'image/png', purpose: 'any' }
              ];
            }
          }
        } catch (e) {}
      }
      res.setHeader('Content-Type', 'application/manifest+json');
      res.setHeader('Cache-Control', 'no-store');
      res.json({ id: scopeUrl, name: appName, short_name: String(appName).slice(0, 12), start_url: startUrl, scope: scopeUrl, display: 'standalone', orientation: 'portrait', background_color: '#F7F1E3', theme_color: '#19472F', icons });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/qr/:slug', async (req, res) => {
    try { const slug = String(req.params.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, ''); if (!slug) return res.status(400).send('Invalid slug'); const target = `${resolvePlatformUrl(req, await getConfig())}/api/apk/${encodeURIComponent(slug)}`, qrRes = await fetch(`https://api.qrserver.com/v1/create-qr-code/?size=360x360&margin=12&data=${encodeURIComponent(target)}`); if (!qrRes.ok) return res.status(502).send('QR error'); res.setHeader('Content-Type', 'image/png'); if (req.query.download === '1') res.setHeader('Content-Disposition', `attachment; filename="${slug}-app-qr.png"`); res.send(Buffer.from(await qrRes.arrayBuffer())); } catch (e) { res.status(500).send(e.message); }
  });

  app.get('/api/saas/media', async (req, res) => { try { await ensureSaasMaster(); res.json((await masterDb.execute('SELECT * FROM saas_media ORDER BY id DESC LIMIT 40')).rows); } catch (e) { res.json([]); } });
  app.post('/api/saas/superadmin/media', auth(['SuperAdmin']), async (req, res) => { try { await ensureSaasMaster(); const { title, media_type = 'image', view_type = 'pc', media_url = '', media_data = '', description = '' } = req.body; if (!title || (!media_url && !media_data)) return res.status(400).json({ error: 'Title and Image/Video required' }); if (media_data && String(media_data).length > 5 * 1024 * 1024) return res.status(400).json({ error: 'Max 4MB upload (use URL for large videos)' }); await masterDb.execute({ sql: 'INSERT INTO saas_media(title,media_type,view_type,media_url,media_data,description,created_at) VALUES(?,?,?,?,?,?,?)', args: [String(title).trim(), media_type, view_type === 'mobile' ? 'mobile' : 'pc', String(media_url).trim(), media_data || '', String(description).trim(), new Date().toISOString()] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });
  app.delete('/api/saas/superadmin/media/:id', auth(['SuperAdmin']), async (req, res) => { try { await masterDb.execute({ sql: 'DELETE FROM saas_media WHERE id=?', args: [req.params.id] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });

  app.get('/api/saas/bootstrap', async (req, res) => {
    try {
      res.setHeader('Cache-Control', 'no-store');
      const cfg = await getConfig(), requestedSlug = String(req.query.school || req.headers['x-school'] || '').trim().toLowerCase(), schoolRow = requestedSlug ? await resolveSchool({ query: { school: requestedSlug }, headers: req.headers }) : await resolveSchool(req), defaultRow = (await masterDb.execute('SELECT * FROM super_schools ORDER BY id ASC LIMIT 1')).rows[0];
      let brandLogo = ''; if (defaultRow) { try { brandLogo = (await (await getSchoolClient(defaultRow)).execute('SELECT logo FROM school ORDER BY id ASC LIMIT 1')).rows[0]?.logo || ''; } catch (e) {} }
      let schoolMeta = null;
      if (schoolRow) {
        const sdb = await getSchoolClient(schoolRow); await ensureSchoolSaasMeta(sdb);
        const row = (await sdb.execute('SELECT logo, country, system_type, currency, id_label, login_key_type, attendance_mode, period_count, result_template, voucher_template, stamp_image, signature_image, pc_hub_look, exams, weekend_days, principal_name, principal_message FROM school ORDER BY id ASC LIMIT 1')).rows[0] || {};
        let exams = []; try { exams = JSON.parse(row.exams || '[]'); } catch (e) {}
        const effLogo = (schoolRow.slug === 'demo' && brandLogo) ? brandLogo : (row.logo || '');
        const logo_hash = effLogo ? crypto.createHash('sha1').update(String(effLogo)).digest('hex').slice(0, 8) : '';
        schoolMeta = { slug: schoolRow.slug, logo: effLogo, logo_hash, ref_code: schoolRow.ref_code || '', name: schoolRow.name, status: schoolRow.status, plan_status: schoolRow.plan_status || 'active', plan_cycle: schoolRow.plan_cycle || 'monthly', trial_ends_at: schoolRow.trial_ends_at || '', apk_status: schoolRow.apk_status || 'none', country: row.country || schoolRow.country || 'PK', system_type: row.system_type || schoolRow.system_type || 'PK_BOARDS', currency: row.currency || schoolRow.currency || 'Rs.', id_label: row.id_label || 'Parent CNIC', login_key_type: row.login_key_type || 'cnic', attendance_mode: row.attendance_mode || 'daily', period_count: Number(row.period_count) || 8, result_template: row.result_template || 'classic-royal', voucher_template: row.voucher_template || 'classic-official', stamp_image: row.stamp_image || '', signature_image: row.signature_image || '', pc_hub_look: row.pc_hub_look || 'real-glass', exams: exams.length ? exams : (SYSTEM_TEMPLATES[row.system_type || 'PK_BOARDS']?.exams || []), weekend_days: row.weekend_days || 'Sunday', principal_name: row.principal_name || '', principal_message: row.principal_message || '' };
      }
      const [mediaRows, activeCountRes] = await Promise.all([masterDb.execute('SELECT * FROM saas_media ORDER BY id DESC LIMIT 30').catch(() => ({ rows: [] })), masterDb.execute("SELECT COUNT(*) c FROM super_schools WHERE slug!='demo' AND status='active'").catch(() => ({ rows: [{ c: 1 }] }))]);
      res.json({ app_version: APP_VERSION, brandLogo, platform_url: resolvePlatformUrl(req, cfg), promo_banner: cfg.promo_banner?.enabled ? cfg.promo_banner : null, free_trial_enabled: !!cfg.free_trial_enabled, trial_hours: cfg.trial_hours || 24, demo_minutes: cfg.demo_minutes || 60, sales_commission_pct: Number(cfg.sales_commission_pct) || 20, sales_install_commission_pct: (cfg.sales_install_commission_pct !== undefined && cfg.sales_install_commission_pct !== null) ? Number(cfg.sales_install_commission_pct) : (Number(cfg.sales_commission_pct) || 20), discounts: cfg.discounts || null, pricing: cfg.pricing, activeSchoolsCount: Number(activeCountRes.rows[0]?.c || 1), media: mediaRows.rows, templates: Object.fromEntries(Object.entries(SYSTEM_TEMPLATES).map(([k, v]) => [k, { country: v.country, currency: v.currency, id_label: v.id_label, login_key_type: v.login_key_type, attendance_mode: v.attendance_mode, classes: v.classes, exams: v.exams, grading: v.grading }])), schoolMeta });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/checkout-methods', async (req, res) => { try { const cfg = await getConfig(), sys = String(req.query.system_type || 'PK_BOARDS'), tid = String(req.query.tier_id || ''), out = filterMethodsForPrice(cfg, sys), tr = resolveTierObj(cfg, sys, tid); res.json({ ...out, pricing: tr.tier, priceInfo: tr.tier, tiers: tr.tiers, selected_tier_id: tr.tier.id || '' }); } catch (e) { res.status(500).json({ error: e.message }); } });

  app.post('/api/saas/students/bulk-promote', auth(['Admin']), async (req, res) => {
    try {
      const { student_ids, new_class, status = 'Promoted', date = '' } = req.body || {};
      const ids = Array.isArray(student_ids) ? [...new Set(student_ids.map(x => Number(x)).filter(n => Number.isInteger(n) && n > 0))] : [];
      const targetCls = String(new_class || '').trim();
      const allowedSt = ['Promoted', 'Demoted', 'Failed (Repeated)'];
      const cleanSt = allowedSt.includes(status) ? status : 'Promoted';
      const pDate = /^\d{4}-\d{2}-\d{2}$/.test(String(date).trim()) ? String(date).trim() : new Date().toISOString().slice(0, 10);
      if (!ids.length) return res.status(400).json({ error: 'Select at least 1 student!' });
      if (!targetCls) return res.status(400).json({ error: 'Select target class!' });
      const clsChk = await app.locals.validateStudentClass(req.db, req.school, targetCls);
      if (!clsChk.ok) return res.status(400).json({ error: clsChk.error });
      const ph = ids.map(() => '?').join(',');
      const stRes = await req.db.execute({ sql: `SELECT id, name, class, promotion_history FROM students WHERE id IN (${ph})`, args: ids });
      if (!stRes.rows.length) return res.status(404).json({ error: 'Students not found!' });
      const actor = req.sess.name || req.sess.user || 'Admin';
      const ops = stRes.rows.map(st => {
        let hist = [];
        try { hist = JSON.parse(st.promotion_history || '[]'); if (!Array.isArray(hist)) hist = []; } catch (e) { hist = []; }
        hist.push({ from: st.class, to: targetCls, date: pDate, by: actor, status: cleanSt });
        return { sql: 'UPDATE students SET class=?, promotion_history=? WHERE id=?', args: [targetCls, JSON.stringify(hist), st.id] };
      });
      await req.db.batch(ops, 'write');
      const fromCls = [...new Set(stRes.rows.map(s => s.class))].join(', ');
      const names = stRes.rows.slice(0, 6).map(s => s.name).join(', ') + (stRes.rows.length > 6 ? ` +${stRes.rows.length - 6} more` : '');
      await req.db.execute({ sql: 'INSERT INTO notifications(actor_name,message,date) VALUES(?,?,?)', args: [actor, `Admin ${actor} marked ${stRes.rows.length} student(s) as ${cleanSt} (${fromCls} → ${targetCls}): ${names}`, new Date().toISOString()] }).catch(() => {});
      res.json({ ok: 1, updated: stRes.rows.length, status: cleanSt, new_class: targetCls });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/admin-quick-search', auth(['Admin']), async (req, res) => {
    try { const q = String(req.query.q || '').trim().toLowerCase(), showAll = req.query.all === '1', [stRes, tcRes] = await Promise.all([req.db.execute('SELECT id, name, parent_name, class, roll, cnic, phone, joining_date, feePaid, portalLocked FROM students ORDER BY class, name'), req.db.execute('SELECT id, name, email, phone, joining_date, active FROM teachers ORDER BY name')]); const stF = q ? stRes.rows.filter(s => `${s.name} ${s.parent_name} ${s.class} ${s.roll} ${s.cnic} ${s.phone}`.toLowerCase().includes(q)) : stRes.rows, tcF = q ? tcRes.rows.filter(t => `${t.name} ${t.email} ${t.phone}`.toLowerCase().includes(q)) : tcRes.rows; res.json({ students: showAll ? stF : stF.slice(0, 80), teachers: showAll ? tcF : tcF.slice(0, 40) }); } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/admin-analytics', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const todayStr = new Date().toISOString().slice(0, 10), curMonth = MONTHS[new Date().getMonth()], curYear = String(new Date().getFullYear());
      const [studentsRes, teachersRes, attRes, feesRes, salRes, compRes] = await Promise.all([req.db.execute('SELECT id, class, portalLocked FROM students'), req.db.execute('SELECT id FROM teachers WHERE active=1'), req.db.execute({ sql: "SELECT student_id, data FROM records WHERE type='attendance' AND date=?", args: [todayStr] }), req.db.execute({ sql: 'SELECT student_id, amount FROM fees WHERE month=? AND CAST(year AS TEXT)=?', args: [curMonth, curYear] }), req.db.execute({ sql: 'SELECT amount FROM salaries WHERE month=? AND CAST(year AS TEXT)=?', args: [curMonth, curYear] }), req.db.execute('SELECT status, COALESCE(admin_read,0) AS admin_read FROM school_complaints').catch(() => ({ rows: [] }))]);
      const classCounts = {}; let lockedCount = 0; studentsRes.rows.forEach(s => { classCounts[s.class] = (classCounts[s.class] || 0) + 1; if (s.portalLocked) lockedCount++; });
      const attMap = new Map(); attRes.rows.forEach(r => { try { const d = JSON.parse(r.data); if (!attMap.has(r.student_id)) attMap.set(r.student_id, d.status); } catch (e) {} });
      let pCount = 0, aCount = 0, lCount = 0; attMap.forEach(st => { if (st === 'Present') pCount++; else if (st === 'Absent') aCount++; else if (st === 'Leave') lCount++; });
      const paidIds = new Set(feesRes.rows.map(f => f.student_id));
      res.json({ totalStudents: studentsRes.rows.length, totalTeachers: teachersRes.rows.length, lockedCount, openComplaints: compRes.rows.filter(c => !c.admin_read).length, attendanceToday: { present: pCount, absent: aCount, leave: lCount, totalMarked: attMap.size }, feesMonth: { month: curMonth, year: curYear, totalCollected: feesRes.rows.reduce((s, f) => s + (parseFloat(f.amount) || 0), 0), paidStudents: paidIds.size, unpaidStudents: Math.max(0, studentsRes.rows.length - paidIds.size), salariesPaid: salRes.rows.reduce((s, x) => s + (parseFloat(x.amount) || 0), 0) }, classBreakdown: Object.entries(classCounts).map(([cls, count]) => ({ class: cls, count })) });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/portal-alerts', auth(['Admin', 'Teacher', 'Parent', 'SuperAdmin']), async (req, res) => {
    try {
      res.setHeader('Cache-Control', 'no-store');
      await ensureSaasMaster();
      const role = req.sess.role;
      if (role === 'SuperAdmin') {
        const [uRows, pend1, pend2, sigRows] = await Promise.all([
          masterDb.execute("SELECT COUNT(*) c, MAX(id) m FROM saas_support_chats WHERE sender_role IN ('Admin','Visitor') AND is_read=0").catch(() => ({ rows: [{ c: 0, m: 0 }] })),
          masterDb.execute("SELECT COUNT(*) c, MAX(id) m FROM pending_signups WHERE status='pending'").catch(() => ({ rows: [{ c: 0, m: 0 }] })),
          masterDb.execute("SELECT COUNT(*) c, MAX(id) m FROM payment_requests WHERE status='pending'").catch(() => ({ rows: [{ c: 0, m: 0 }] })),
          masterDb.execute(`SELECT
            (SELECT COUNT(*)||':'||COALESCE(MAX(id),0)||':'||COALESCE(GROUP_CONCAT(status||plan_status||COALESCE(next_due_date,'')||COALESCE(parent_school_id,0)||COALESCE(hq_access_enabled,0)||COALESCE(branch_name,'')),'') FROM super_schools) sc,
            (SELECT COUNT(*)||':'||COALESCE(MAX(id),0) FROM school_payments) py,
            (SELECT COUNT(*)||':'||COALESCE(MAX(id),0)||':'||COALESCE(GROUP_CONCAT(status||commission_pct||COALESCE(install_commission_pct,'')),'') FROM saas_sales_team) st,
            (SELECT COUNT(*)||':'||COALESCE(MAX(id),0)||':'||COALESCE(GROUP_CONCAT(status),'') FROM saas_sales_withdrawals) sw,
            (SELECT COUNT(*)||':'||COALESCE(MAX(id),0) FROM saas_media) md,
            (SELECT COUNT(*)||':'||COALESCE(MAX(id),0) FROM saas_super_ledger) lg,
            (SELECT COUNT(*)||':'||COALESCE(MAX(id),0)||':'||COALESCE(GROUP_CONCAT(status),'') FROM saas_class_requests) cr,
            (SELECT LENGTH(COALESCE(value,'')) FROM saas_config WHERE key='main') cf`).catch(() => ({ rows: [{}] }))
        ]);
        const latest = Number(uRows.rows[0]?.m || 0), latestSignupId = Number(pend1.rows[0]?.m || 0), latestRenewalId = Number(pend2.rows[0]?.m || 0);
        let latestMsg = null, latestSignupText = '', latestRenewalText = '';
        if (latest) latestMsg = (await masterDb.execute({ sql: 'SELECT school_id, visitor_key, sender_name, school_name, school_slug, message FROM saas_support_chats WHERE id=?', args: [latest] })).rows[0] || null;
        if (latestSignupId) { const ps = (await masterDb.execute({ sql: 'SELECT name, billing_cycle, currency, amount FROM pending_signups WHERE id=?', args: [latestSignupId] })).rows[0]; if (ps) latestSignupText = `${ps.name} (${ps.billing_cycle} • ${ps.currency} ${ps.amount})`; }
        if (latestRenewalId) { const pr = (await masterDb.execute({ sql: 'SELECT school_name, billing_cycle, currency, amount FROM payment_requests WHERE id=?', args: [latestRenewalId] })).rows[0]; if (pr) latestRenewalText = `${pr.school_name} (${pr.billing_cycle} • ${pr.currency} ${pr.amount})`; }
        const p1 = Number(pend1.rows[0]?.c || 0), p2 = Number(pend2.rows[0]?.c || 0), sr = sigRows.rows[0] || {};
        const sa_sig = `${p1}:${latestSignupId}|${p2}:${latestRenewalId}|${sr.sc || ''}|${sr.py || ''}|${sr.st || ''}|${sr.sw || ''}|${sr.md || ''}|${sr.lg || ''}|${sr.cr || ''}|${sr.cf || ''}`;
        return res.json({ unreadSupport: Number(uRows.rows[0]?.c || 0), latestSupportId: latest, latestMsg, pendingSignupsCount: p1, pendingRenewalsCount: p2, pendingApprovals: p1 + p2, latestSignupId, latestSignupText, latestRenewalId, latestRenewalText, sa_sig });
      }
      await ensureSchoolSaasMeta(req.db);
      const nowIso = new Date().toISOString(), ipC = String(req.headers['x-vercel-ip-country'] || req.headers['cf-ipcountry'] || '').trim().toUpperCase();
      if (req.sess.school_id && ipC) {
        masterDb.execute({ sql: "UPDATE super_schools SET last_ip_country=?, last_ip_seen_at=? WHERE id=? AND COALESCE(last_ip_country,'')!=?", args: [ipC, nowIso, req.sess.school_id, ipC] }).catch(() => {});
      }
      const pKey = `${role}:${String(req.sess.cnic || req.sess.id || req.sess.user || '')}`;
      req.db.execute({ sql: 'INSERT INTO portal_presence(user_key,role,name,extra,last_seen) VALUES(?,?,?,?,?) ON CONFLICT(user_key) DO UPDATE SET name=excluded.name, extra=excluded.extra, last_seen=excluded.last_seen', args: [pKey, role, String(req.sess.name || req.sess.user || role), role === 'Parent' ? String(req.sess.cnic || '') : '', nowIso] }).catch(() => {});
      let unreadChats = 0, latestChatId = 0, latestChatMeta = null, latestCompId = 0, openCompCount = 0, unreadSupport = 0, latestSupportId = 0, latestBroadcastId = 0, unreadNotifications = 0, latestAlertText = '', latestCompText = '', onlineUsers = [];
      if (role === 'Admin') {
        const [c1, c2, s1, n1] = await Promise.all([req.db.execute("SELECT COUNT(*) c, MAX(id) m FROM school_chats WHERE sender_role!='Admin' AND is_read=0").catch(() => ({ rows: [{ c: 0, m: 0 }] })), req.db.execute("SELECT MAX(id) m, SUM(CASE WHEN COALESCE(admin_read,0)=0 THEN 1 ELSE 0 END) o FROM school_complaints").catch(() => ({ rows: [{ m: 0, o: 0 }] })), masterDb.execute({ sql: "SELECT COUNT(*) c, MAX(id) m FROM saas_support_chats WHERE school_id=? AND sender_role!='Admin' AND is_read=0", args: [req.sess.school_id] }).catch(() => ({ rows: [{ c: 0, m: 0 }] })), req.db.execute("SELECT COUNT(*) c FROM notifications WHERE id>COALESCE((SELECT notif_last_read_id FROM school ORDER BY id ASC LIMIT 1),0) AND message NOT LIKE '💬%' AND message NOT LIKE '%📷%' AND message NOT LIKE '%🎤%' AND message NOT LIKE '%Chat Message%' AND message NOT LIKE '%Voice Message%'").catch(() => ({ rows: [{ c: 0 }] }))]);
        unreadChats = Number(c1.rows[0]?.c || 0); latestChatId = Number(c1.rows[0]?.m || 0); latestCompId = Number(c2.rows[0]?.m || 0); openCompCount = Number(c2.rows[0]?.o || 0); unreadSupport = Number(s1.rows[0]?.c || 0); latestSupportId = Number(s1.rows[0]?.m || 0); unreadNotifications = Number(n1.rows[0]?.c || 0);
        if (latestChatId) { const lm = (await req.db.execute({ sql: 'SELECT room_type, parent_cnic, parent_name, teacher_id, teacher_name, sender_role, sender_name, message FROM school_chats WHERE id=?', args: [latestChatId] })).rows[0]; if (lm) { latestAlertText = `${lm.sender_name}: ${lm.message}`; latestChatMeta = lm; } }
        if (latestCompId) { const lc = (await req.db.execute({ sql: 'SELECT student_name, student_class, subject FROM school_complaints WHERE id=?', args: [latestCompId] })).rows[0]; if (lc) latestCompText = `${lc.student_name} (${lc.student_class}): ${lc.subject}`; }
      } else if (role === 'Parent') {
        const [c1, c2, m1] = await Promise.all([req.db.execute({ sql: "SELECT COUNT(*) c, MAX(id) m FROM school_chats WHERE room_type='admin_parent' AND parent_cnic=? AND sender_role='Admin' AND is_read=0", args: [String(req.sess.cnic)] }).catch(() => ({ rows: [{ c: 0, m: 0 }] })), req.db.execute({ sql: "SELECT MAX(id) m, SUM(CASE WHEN COALESCE(parent_read,0)=0 THEN 1 ELSE 0 END) o FROM school_complaints WHERE parent_cnic=?", args: [String(req.sess.cnic)] }).catch(() => ({ rows: [{ m: 0, o: 0 }] })), req.db.execute("SELECT MAX(id) m FROM school_messages WHERE target IN ('All','Parent')").catch(() => ({ rows: [{ m: 0 }] }))]);
        unreadChats = Number(c1.rows[0]?.c || 0); latestChatId = Number(c1.rows[0]?.m || 0); latestCompId = Number(c2.rows[0]?.m || 0); openCompCount = Number(c2.rows[0]?.o || 0); latestBroadcastId = Number(m1.rows[0]?.m || 0);
        if (latestChatId) { const lm = (await req.db.execute({ sql: 'SELECT sender_name, message FROM school_chats WHERE id=?', args: [latestChatId] })).rows[0]; if (lm) latestAlertText = `${lm.sender_name}: ${lm.message}`; }
        if (latestCompId) { const lc = (await req.db.execute({ sql: 'SELECT student_name, subject, status FROM school_complaints WHERE id=?', args: [latestCompId] })).rows[0]; if (lc) latestCompText = `${lc.student_name}: ${lc.subject} [${lc.status}]`; }
      } else {
        const [c1, m1] = await Promise.all([req.db.execute({ sql: "SELECT COUNT(*) c, MAX(id) m FROM school_chats WHERE room_type='admin_teacher' AND teacher_id=? AND sender_role='Admin' AND is_read=0", args: [Number(req.sess.id)] }).catch(() => ({ rows: [{ c: 0, m: 0 }] })), req.db.execute("SELECT MAX(id) m FROM school_messages WHERE target IN ('All','Teacher')").catch(() => ({ rows: [{ m: 0 }] }))]);
        unreadChats = Number(c1.rows[0]?.c || 0); latestChatId = Number(c1.rows[0]?.m || 0); latestBroadcastId = Number(m1.rows[0]?.m || 0);
        if (latestChatId) { const lm = (await req.db.execute({ sql: 'SELECT sender_name, message FROM school_chats WHERE id=?', args: [latestChatId] })).rows[0]; if (lm) latestAlertText = `${lm.sender_name}: ${lm.message}`; }
      }
      if (role === 'Admin') {
        const cut = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
        onlineUsers = (await req.db.execute({ sql: "SELECT role, name, extra, last_seen FROM portal_presence WHERE role IN ('Parent','Teacher') AND last_seen>=? ORDER BY last_seen DESC LIMIT 100", args: [cut] }).catch(() => ({ rows: [] }))).rows;
      }
      let expiryDaysLeft = null, nextDueDate = '', planStatus = '';
      if (role === 'Admin' && req.school?.next_due_date && !['demo', 'trial'].includes(req.school.plan_status)) {
        nextDueDate = String(req.school.next_due_date).slice(0, 10);
        planStatus = req.school.plan_status || 'paid';
        expiryDaysLeft = daysDiffFromToday(nextDueDate);
        if (expiryDaysLeft <= 5 && expiryDaysLeft >= -5) {
          try {
            const todayStr = new Date().toISOString().slice(0, 10), logK = 'exp_notif_' + todayStr, mapL = JSON.parse(await getKv(logK, '{}') || '{}'), ent = mapL[req.school.id] || { count: 0, lastTs: 0 };
            if (ent.count < 3 && Date.now() - ent.lastTs >= 3 * 3600 * 1000) {
              const t = expiryDaysLeft >= 0 ? `⚠️ Plan Expiring in ${expiryDaysLeft} Day(s)!` : `🚨 Plan Expired (${5 + expiryDaysLeft}d Grace Left)`;
              const b = `Valid until: ${nextDueDate}. Renew in App, QR & Payments!`;
              sendWebPushToTargets("role='Admin' AND school_id=?", [req.school.id], t, b, `/?school=${req.school.slug}`).catch(() => {});
              mapL[req.school.id] = { count: ent.count + 1, lastTs: Date.now() };
              await setKv(logK, JSON.stringify(mapL));
            }
          } catch (e) {}
        }
      }
      const [scMetaRes, dataSigRes] = await Promise.all([
        req.db.execute('SELECT name, LENGTH(COALESCE(logo,"")) l_len, grading, currency, system_type, attendance_mode, period_count, id_label, login_key_type, result_template, voucher_template, pc_hub_look, exams, LENGTH(COALESCE(stamp_image,"")) st_len, LENGTH(COALESCE(signature_image,"")) sg_len FROM school ORDER BY id ASC LIMIT 1').catch(() => ({ rows: [{}] })),
        req.db.execute(`SELECT
          (SELECT COUNT(*)||':'||COALESCE(MAX(id),0)||':'||COALESCE(SUM(portalLocked),0) FROM students) st,
          (SELECT COUNT(*)||':'||COALESCE(MAX(id),0)||':'||COALESCE(SUM(active),0) FROM teachers) tc,
          (SELECT COUNT(*)||':'||COALESCE(MAX(id),0)||':'||COALESCE(MAX(updated_at),'') FROM records) rc,
          (SELECT COUNT(*)||':'||COALESCE(MAX(id),0) FROM fees) fe,
          (SELECT COUNT(*)||':'||COALESCE(MAX(id),0) FROM salaries) sa,
          (SELECT COUNT(*)||':'||COALESCE(MAX(id),0) FROM teacher_attendance) ta,
          (SELECT COUNT(*)||':'||COALESCE(MAX(id),0) FROM school_messages) sm,
          (SELECT COUNT(*)||':'||COALESCE(MAX(id),0) FROM school_documents) sd,
          (SELECT COUNT(*)||':'||COALESCE(MAX(id),0) FROM custom_subjects) cs,
          (SELECT COUNT(*)||':'||COALESCE(MAX(id),0) FROM school_complaints) cp,
          (SELECT COUNT(*)||':'||COALESCE(MAX(id),0) FROM notifications) nt`).catch(() => ({ rows: [{}] }))
      ]);
      const scMetaRow = scMetaRes.rows[0] || {}, dsRow = dataSigRes.rows[0] || {};
      const school_sig = `${req.school?.status || ''}|${req.school?.plan_status || ''}|${req.school?.next_due_date || ''}|${req.school?.hq_access_enabled || 0}|${req.school?.parent_school_id || 0}|${scMetaRow.name || ''}|${scMetaRow.l_len || 0}|${scMetaRow.currency || ''}|${scMetaRow.system_type || ''}|${scMetaRow.attendance_mode || ''}|${scMetaRow.period_count || 8}|${scMetaRow.id_label || ''}|${scMetaRow.login_key_type || ''}|${scMetaRow.result_template || ''}|${scMetaRow.voucher_template || ''}|${scMetaRow.pc_hub_look || ''}|${scMetaRow.exams || ''}|${scMetaRow.grading || ''}|${scMetaRow.st_len || 0}|${scMetaRow.sg_len || 0}`;
      const data_sig = `${dsRow.st || ''}|${dsRow.tc || ''}|${dsRow.rc || ''}|${dsRow.fe || ''}|${dsRow.sa || ''}|${dsRow.ta || ''}|${dsRow.sm || ''}|${dsRow.sd || ''}|${dsRow.cs || ''}|${dsRow.cp || ''}|${dsRow.nt || ''}`;
      res.json({ unreadChats, latestChatId, latestChatMeta, latestCompId, openCompCount, unreadSupport, latestSupportId, latestBroadcastId, unreadNotifications, latestAlertText, latestCompText, onlineUsers, expiryDaysLeft, nextDueDate, planStatus, school_sig, data_sig });
    } catch (e) { res.json({ unreadChats: 0, latestChatId: 0, latestCompId: 0, openCompCount: 0, unreadSupport: 0, latestSupportId: 0, latestBroadcastId: 0 }); }
  });

  app.get('/api/saas/chat/contacts', auth(['Admin', 'Teacher', 'Parent']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      if (req.sess.role === 'Admin') {
        const [stRes, tcRes, chatsRes] = await Promise.all([req.db.execute('SELECT id, name, class, cnic, parent_name, phone FROM students ORDER BY parent_name, name'), req.db.execute('SELECT id, name, email FROM teachers WHERE active=1 ORDER BY name'), req.db.execute('SELECT room_type, parent_cnic, teacher_id, sender_role, message, media_type, hidden_for, is_read, created_at FROM school_chats ORDER BY id DESC LIMIT 500')]);
        const pMeta = {}, tMeta = {};
        for (const c of chatsRes.rows) {
          if (isHiddenFor(c.hidden_for, 'Admin')) continue;
          const prev = c.message || (c.media_type === 'image' ? '📷 Image' : c.media_type === 'audio' ? '🎤 Voice Message' : '');
          if (c.room_type === 'admin_parent' && c.parent_cnic) { if (!pMeta[c.parent_cnic]) pMeta[c.parent_cnic] = { unread: 0, lastMsg: prev, lastAt: c.created_at }; if (c.sender_role !== 'Admin' && !c.is_read) pMeta[c.parent_cnic].unread++; }
          else if (c.room_type === 'admin_teacher' && c.teacher_id) { if (!tMeta[c.teacher_id]) tMeta[c.teacher_id] = { unread: 0, lastMsg: prev, lastAt: c.created_at }; if (c.sender_role !== 'Admin' && !c.is_read) tMeta[c.teacher_id].unread++; }
        }
        const parentMap = new Map();
        for (const s of stRes.rows) { const key = String(s.cnic || s.phone || s.id).trim(); if (!parentMap.has(key)) { const m = pMeta[key] || { unread: 0, lastMsg: '', lastAt: '' }; parentMap.set(key, { parent_cnic: key, parent_name: s.parent_name || s.name, phone: s.phone || '', children: [], unread: m.unread, lastMsg: m.lastMsg, lastAt: m.lastAt }); } parentMap.get(key).children.push(`${s.name} (Class ${s.class})`); }
        return res.json({ parents: Array.from(parentMap.values()).sort((a, b) => (b.unread - a.unread) || String(b.lastAt).localeCompare(String(a.lastAt))), teachers: tcRes.rows.map(t => ({ ...t, ...(tMeta[t.id] || { unread: 0, lastMsg: '', lastAt: '' }) })).sort((a, b) => (b.unread - a.unread) || String(b.lastAt).localeCompare(String(a.lastAt))) });
      }
      res.json({ parents: [], teachers: [] });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/chat/messages', auth(['Admin', 'Teacher', 'Parent']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      let room_type = String(req.query.room_type || 'admin_parent'); if (req.sess.role === 'Parent') room_type = 'admin_parent'; if (req.sess.role === 'Teacher') room_type = 'admin_teacher';
      const parent_cnic = req.sess.role === 'Parent' ? String(req.sess.cnic) : String(req.query.parent_cnic || '').trim(), teacher_id = req.sess.role === 'Teacher' ? Number(req.sess.id) : (req.query.teacher_id ? Number(req.query.teacher_id) : null);
      const viewerKey = req.sess.role === 'Admin' ? 'Admin' : (req.sess.role === 'Parent' ? `Parent:${req.sess.cnic}` : `Teacher:${req.sess.id}`);
      let sql = 'SELECT * FROM school_chats WHERE room_type=?', args = [room_type];
      if (room_type === 'admin_parent') { if (!parent_cnic) return res.json([]); sql += ' AND parent_cnic=?'; args.push(parent_cnic); await req.db.execute({ sql: "UPDATE school_chats SET is_read=1 WHERE room_type='admin_parent' AND parent_cnic=? AND sender_role!=?", args: [parent_cnic, req.sess.role] }).catch(() => {}); }
      else if (room_type === 'admin_teacher') { if (!teacher_id) return res.json([]); sql += ' AND teacher_id=?'; args.push(teacher_id); await req.db.execute({ sql: "UPDATE school_chats SET is_read=1 WHERE room_type='admin_teacher' AND teacher_id=? AND sender_role!=?", args: [teacher_id, req.sess.role] }).catch(() => {}); }
      else return res.json([]);
      sql += ' ORDER BY id ASC LIMIT 120';
      const rows = (await req.db.execute({ sql, args })).rows.filter(r => !isHiddenFor(r.hidden_for, viewerKey));
      res.json(rows);
    } catch (e) { res.json([]); }
  });

  app.get('/api/saas/chat/export', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const scope = String(req.query.scope || 'thread'), room_type = String(req.query.room_type || ''), parent_cnic = String(req.query.parent_cnic || '').trim(), teacher_id = req.query.teacher_id ? Number(req.query.teacher_id) : null;
      let rows = [];
      if (scope === 'all') rows = (await req.db.execute('SELECT room_type, parent_cnic, parent_name, teacher_id, teacher_name, sender_role, sender_name, message, created_at FROM school_chats ORDER BY id ASC LIMIT 5000')).rows;
      else if (room_type === 'admin_parent' && parent_cnic) rows = (await req.db.execute({ sql: "SELECT room_type, parent_cnic, parent_name, teacher_id, teacher_name, sender_role, sender_name, message, created_at FROM school_chats WHERE room_type='admin_parent' AND parent_cnic=? ORDER BY id ASC LIMIT 2000", args: [parent_cnic] })).rows;
      else if (room_type === 'admin_teacher' && teacher_id) rows = (await req.db.execute({ sql: "SELECT room_type, parent_cnic, parent_name, teacher_id, teacher_name, sender_role, sender_name, message, created_at FROM school_chats WHERE room_type='admin_teacher' AND teacher_id=? ORDER BY id ASC LIMIT 2000", args: [teacher_id] })).rows;
      res.json({ rows });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/chat/messages', auth(['Admin', 'Teacher', 'Parent']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      let room_type = String(req.body.room_type || 'admin_parent'); if (req.sess.role === 'Parent') room_type = 'admin_parent'; if (req.sess.role === 'Teacher') room_type = 'admin_teacher';
      if (!['admin_parent', 'admin_teacher'].includes(room_type)) return res.status(403).json({ error: 'Parent-Teacher chat is disabled.' });
      const msg = String(req.body.message || '').trim(), mType = ['image', 'audio'].includes(req.body.media_type) ? req.body.media_type : '', mData = mType ? String(req.body.media_data || '').trim() : '';
      if (!msg && !mData) return res.status(400).json({ error: 'Message or media empty' });
      if (mType === 'image' && !isSafeImageDataUrl(mData)) return res.status(400).json({ error: 'Invalid image (max 3MB)' });
      if (mType === 'audio' && !isSafeAudioDataUrl(mData)) return res.status(400).json({ error: 'Invalid voice clip (max 2MB)' });
      const parent_cnic = req.sess.role === 'Parent' ? String(req.sess.cnic) : String(req.body.parent_cnic || '').trim(), tid = req.sess.role === 'Teacher' ? Number(req.sess.id) : (req.body.teacher_id ? Number(req.body.teacher_id) : null), sName = req.sess.name || req.sess.user || req.sess.role, now = new Date().toISOString();
      await req.db.execute({ sql: 'INSERT INTO school_chats(room_type,parent_cnic,parent_name,teacher_id,teacher_name,sender_role,sender_name,message,media_type,media_data,is_read,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,0,?)', args: [room_type, parent_cnic, req.sess.role === 'Parent' ? sName : (req.body.parent_name || ''), tid, req.sess.role === 'Teacher' ? sName : (req.body.teacher_name || ''), req.sess.role, sName, msg, mType, mData, now] });
      const preview = msg || (mType === 'image' ? '📷 Image' : '🎤 Voice Message');
      const scName = req.school?.name || 'School Portal', scIcon = (req.school?.slug && req.school.slug !== 'default') ? `/api/saas/pwa-icon/${encodeURIComponent(req.school.slug)}/192.png` : '/icon-192.png';
      if (req.sess.role === 'Admin') {
        if (room_type === 'admin_parent' && parent_cnic) sendWebPushToTargets("role='Parent' AND school_id=? AND user_key=?", [req.sess.school_id, parent_cnic], `💬 ${scName} (Admin)`, preview, `/?school=${req.school?.slug || ''}`, scIcon).catch(() => {});
        if (room_type === 'admin_teacher' && tid) sendWebPushToTargets("role='Teacher' AND school_id=?", [req.sess.school_id], `💬 ${scName} (Admin)`, preview, `/?school=${req.school?.slug || ''}`, scIcon).catch(() => {});
      } else sendWebPushToTargets("role='Admin' AND school_id=?", [req.sess.school_id], `💬 ${sName} • ${scName}`, preview, `/?school=${req.school?.slug || ''}&chat_room=${room_type}&chat_cnic=${encodeURIComponent(parent_cnic || '')}&chat_tid=${tid || ''}`, scIcon).catch(() => {});
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.delete('/api/saas/chat/messages/:id', auth(['Admin', 'Teacher', 'Parent']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const id = Number(req.params.id), scope = req.query.scope === 'everyone' ? 'everyone' : 'me';
      const m = (await req.db.execute({ sql: 'SELECT * FROM school_chats WHERE id=?', args: [id] })).rows[0];
      if (!m) return res.json({ ok: 1 });
      if (req.sess.role === 'Parent' && String(m.parent_cnic) !== String(req.sess.cnic)) return res.status(403).json({ error: 'Forbidden' });
      if (req.sess.role === 'Teacher' && Number(m.teacher_id) !== Number(req.sess.id)) return res.status(403).json({ error: 'Forbidden' });
      if (scope === 'everyone') {
        if (req.sess.role !== 'Admin' && m.sender_role !== req.sess.role) return res.status(403).json({ error: 'Only Admin or sender can delete for everyone' });
        await req.db.execute({ sql: 'DELETE FROM school_chats WHERE id=?', args: [id] });
      } else {
        const viewerKey = req.sess.role === 'Admin' ? 'Admin' : (req.sess.role === 'Parent' ? `Parent:${req.sess.cnic}` : `Teacher:${req.sess.id}`);
        await req.db.execute({ sql: 'UPDATE school_chats SET hidden_for=? WHERE id=?', args: [addHiddenKey(m.hidden_for, viewerKey), id] });
      }
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.delete('/api/saas/chat/thread', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const rt = String(req.query.room_type || '');
      if (rt === 'admin_parent' && req.query.parent_cnic) await req.db.execute({ sql: "DELETE FROM school_chats WHERE room_type='admin_parent' AND parent_cnic=?", args: [String(req.query.parent_cnic)] });
      else if (rt === 'admin_teacher' && req.query.teacher_id) await req.db.execute({ sql: "DELETE FROM school_chats WHERE room_type='admin_teacher' AND teacher_id=?", args: [Number(req.query.teacher_id)] });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
app.post('/api/saas/chat/mark-all-read', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      await req.db.execute("UPDATE school_chats SET is_read=1 WHERE sender_role!='Admin' AND is_read=0");
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/visitor-chat', async (req, res) => { try { await ensureSaasMaster(); const vk = String(req.query.visitor_key || '').trim(); if (!vk) return res.json([]); await masterDb.execute({ sql: "UPDATE saas_support_chats SET is_read=1 WHERE visitor_key=? AND sender_role='SuperAdmin'", args: [vk] }).catch(() => {}); res.json((await masterDb.execute({ sql: 'SELECT * FROM saas_support_chats WHERE visitor_key=? ORDER BY id ASC LIMIT 80', args: [vk] })).rows.filter(r => !isHiddenFor(r.hidden_for, `Visitor:${vk}`))); } catch (e) { res.json([]); } });
  app.post('/api/saas/visitor-chat', async (req, res) => {
    if (!(await checkRateLimit(getClientIp(req)))) return res.status(429).json({ error: 'Too many requests.' });
    try {
      await ensureSaasMaster();
      const vk = String(req.body.visitor_key || '').trim().slice(0, 48), vname = String(req.body.visitor_name || 'Website Visitor').trim().slice(0, 40), msg = String(req.body.message || '').trim();
      const mType = ['image', 'audio'].includes(req.body.media_type) ? req.body.media_type : '', mData = mType ? String(req.body.media_data || '').trim() : '';
      if (!vk || (!msg && !mData)) return res.status(400).json({ error: 'Message or media required' });
      if (mType === 'image' && !isSafeImageDataUrl(mData)) return res.status(400).json({ error: 'Invalid image (max 3MB)' });
      if (mType === 'audio' && !isSafeAudioDataUrl(mData)) return res.status(400).json({ error: 'Invalid voice clip (max 2MB)' });
      await masterDb.execute({ sql: "INSERT INTO saas_support_chats(school_id,visitor_key,school_name,school_slug,sender_role,sender_name,message,media_type,media_data,is_read,created_at) VALUES(0,?,?,'visitor','Visitor',?,?,?,?,0,?)", args: [vk, `Visitor: ${vname}`, vname, msg, mType, mData, new Date().toISOString()] });
      const preview = msg || (mType === 'image' ? '📷 Image' : '🎤 Voice Message');
      if (sendOwnerEmail) sendOwnerEmail(`💬 New Landing Support Chat from ${vname}`, `<p><b>${vname}</b> (${vk}):<br>${preview}</p>`).catch(() => {});
      sendWebPushToTargets("role='SuperAdmin'", [], `🤖 Visitor Support: ${vname}`, preview, '/').catch(() => {});
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  

  app.get('/api/saas/support-chat', auth(['Admin', 'SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      if (req.sess.role === 'Admin') { await masterDb.execute({ sql: "UPDATE saas_support_chats SET is_read=1 WHERE school_id=? AND sender_role='SuperAdmin'", args: [req.sess.school_id] }).catch(() => {}); return res.json((await masterDb.execute({ sql: 'SELECT * FROM saas_support_chats WHERE school_id=? ORDER BY id ASC LIMIT 120', args: [req.sess.school_id] })).rows.filter(r => !isHiddenFor(r.hidden_for, `Admin:${req.sess.school_id}`))); }
   const sid = Number(req.query.school_id || 0), vk = String(req.query.visitor_key || '').trim();
   if (sid) { await masterDb.execute({ sql: "UPDATE saas_support_chats SET is_read=1 WHERE school_id=? AND sender_role='Admin'", args: [sid] }).catch(() => {}); return res.json((await masterDb.execute({ sql: 'SELECT * FROM saas_support_chats WHERE school_id=? ORDER BY id ASC LIMIT 120', args: [sid] })).rows.filter(r => !isHiddenFor(r.hidden_for, 'SuperAdmin'))); }
   if (vk) { await masterDb.execute({ sql: "UPDATE saas_support_chats SET is_read=1 WHERE visitor_key=? AND sender_role='Visitor'", args: [vk] }).catch(() => {}); return res.json((await masterDb.execute({ sql: 'SELECT * FROM saas_support_chats WHERE visitor_key=? ORDER BY id ASC LIMIT 120', args: [vk] })).rows.filter(r => !isHiddenFor(r.hidden_for, 'SuperAdmin'))); }
   const [schools, allChats] = await Promise.all([masterDb.execute("SELECT id, name, slug FROM super_schools WHERE slug!='demo' ORDER BY id ASC"), masterDb.execute('SELECT school_id, visitor_key, school_name, sender_role, message, media_type, hidden_for, is_read, created_at FROM saas_support_chats ORDER BY id DESC LIMIT 600')]);
   const scMeta = {}, visMap = new Map();
   for (const c of allChats.rows) {
     if (isHiddenFor(c.hidden_for, 'SuperAdmin')) continue;
     const preview = c.message || (c.media_type === 'image' ? '📷 Image' : c.media_type === 'audio' ? '🎤 Voice Message' : '');
        if (c.school_id && c.school_id > 0) { if (!scMeta[c.school_id]) scMeta[c.school_id] = { total: 0, unread: 0, lastMsg: preview, lastAt: c.created_at }; scMeta[c.school_id].total++; if (c.sender_role === 'Admin' && !c.is_read) scMeta[c.school_id].unread++; }
        else if (c.visitor_key) { if (!visMap.has(c.visitor_key)) visMap.set(c.visitor_key, { visitor_key: c.visitor_key, name: c.school_name || 'Visitor', total: 0, unread: 0, lastMsg: preview, lastAt: c.created_at }); const v = visMap.get(c.visitor_key); v.total++; if (c.sender_role === 'Visitor' && !c.is_read) v.unread++; }
      }
      res.json({ threads: [...schools.rows.map(s => ({ type: 'school', school_id: s.id, name: s.name, slug: s.slug, ...(scMeta[s.id] || { total: 0, unread: 0, lastMsg: '', lastAt: '' }) })), ...Array.from(visMap.values()).map(v => ({ type: 'visitor', ...v }))].sort((a, b) => (b.unread - a.unread) || String(b.lastAt).localeCompare(String(a.lastAt))) });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/support-chat', auth(['Admin', 'SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const msg = String(req.body.message || '').trim(), mType = ['image', 'audio'].includes(req.body.media_type) ? req.body.media_type : '', mData = mType ? String(req.body.media_data || '').trim() : '';
      if (!msg && !mData) return res.status(400).json({ error: 'Message or media required' });
      if (mType === 'image' && !isSafeImageDataUrl(mData)) return res.status(400).json({ error: 'Invalid image (max 3MB)' });
      if (mType === 'audio' && !isSafeAudioDataUrl(mData)) return res.status(400).json({ error: 'Invalid voice clip (max 2MB)' });
      let sid = req.sess.school_id || 0, vk = '', sname = req.school?.name || 'School', sslug = req.school?.slug || '';
      if (req.sess.role === 'SuperAdmin') {
        if (req.body.visitor_key) { sid = 0; vk = String(req.body.visitor_key).trim(); sname = 'Website Visitor'; sslug = 'visitor'; }
        else { sid = Number(req.body.school_id); const sc = (await masterDb.execute({ sql: 'SELECT id, name, slug FROM super_schools WHERE id=?', args: [sid] })).rows[0]; if (!sc) return res.status(404).json({ error: 'School not found' }); sname = sc.name; sslug = sc.slug; }
      }
      await masterDb.execute({ sql: 'INSERT INTO saas_support_chats(school_id,visitor_key,school_name,school_slug,sender_role,sender_name,message,media_type,media_data,is_read,created_at) VALUES(?,?,?,?,?,?,?,?,?,0,?)', args: [sid, vk, sname, sslug, req.sess.role, req.sess.name || req.sess.user || req.sess.role, msg, mType, mData, new Date().toISOString()] });
      const preview = msg || (mType === 'image' ? '📷 Image' : '🎤 Voice Message');
      const scIcon = (sslug && sslug !== 'default' && sslug !== 'visitor') ? `/api/saas/pwa-icon/${encodeURIComponent(sslug)}/192.png` : '/icon-192.png';
      if (req.sess.role === 'Admin') { if (sendOwnerEmail) sendOwnerEmail(`💬 Support Chat from ${sname} (${sslug})`, `<p><b>${req.sess.name || 'Admin'}</b>:<br>${preview}</p>`).catch(() => {}); sendWebPushToTargets("role='SuperAdmin'", [], `🤖 ${sname}`, preview, `/?sup_sid=${sid}&sup_vk=${encodeURIComponent(vk || '')}`, scIcon).catch(() => {}); }
      else if (sid > 0) sendWebPushToTargets("role='Admin' AND school_id=?", [sid], `🤖 SchoolField Support`, preview, `/?school=${sslug}`, '/icon-192.png').catch(() => {});
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.delete('/api/saas/support-chat/:id', auth(['Admin', 'SuperAdmin']), async (req, res) => {
 try {
   await ensureSaasMaster();
   const id = Number(req.params.id), scope = req.query.scope === 'everyone' ? 'everyone' : 'me';
   const m = (await masterDb.execute({ sql: 'SELECT * FROM saas_support_chats WHERE id=?', args: [id] })).rows[0];
   if (!m) return res.json({ ok: 1 });
   if (req.sess.role !== 'SuperAdmin' && Number(m.school_id) !== Number(req.sess.school_id || 0)) return res.status(403).json({ error: 'Forbidden' });
   if (scope === 'everyone') {
     if (req.sess.role !== 'SuperAdmin' && m.sender_role !== 'Admin') return res.status(403).json({ error: 'Forbidden' });
     await masterDb.execute({ sql: 'DELETE FROM saas_support_chats WHERE id=?', args: [id] });
   } else {
     const hk = req.sess.role === 'SuperAdmin' ? 'SuperAdmin' : `Admin:${req.sess.school_id}`;
     await masterDb.execute({ sql: 'UPDATE saas_support_chats SET hidden_for=? WHERE id=?', args: [addHiddenKey(m.hidden_for, hk), id] });
   }
   res.json({ ok: 1 });
 } catch (e) { res.status(500).json({ error: e.message }); }
});
app.post('/api/saas/support-chat/mark-all-read', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      await masterDb.execute("UPDATE saas_support_chats SET is_read=1 WHERE sender_role IN ('Admin','Visitor') AND is_read=0");
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.get('/api/saas/complaints', auth(['Admin', 'Parent']), async (req, res) => { try { await ensureSchoolSaasMeta(req.db); if (req.sess.role === 'Parent') return res.json((await req.db.execute({ sql: 'SELECT * FROM school_complaints WHERE parent_cnic=? ORDER BY id DESC LIMIT 100', args: [String(req.sess.cnic)] })).rows); res.json((await req.db.execute('SELECT * FROM school_complaints ORDER BY id DESC LIMIT 200')).rows); } catch (e) { res.json([]); } });
  app.post('/api/saas/complaints', auth(['Admin', 'Parent']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const { student_id, category = 'Other', priority = 'Normal', subject, description } = req.body;
      if (!student_id || !subject || !description) return res.status(400).json({ error: 'Student, Subject & Details required' });
      const st = (await req.db.execute({ sql: 'SELECT * FROM students WHERE id=?', args: [student_id] })).rows[0]; if (!st) return res.status(404).json({ error: 'Student not found' });
      if (req.sess.role === 'Parent' && String(st.cnic) !== String(req.sess.cnic)) return res.status(403).json({ error: 'Unauthorized' });
      const now = new Date().toISOString(), actor = req.sess.name || req.sess.user || req.sess.role;
      await req.db.execute({ sql: `INSERT INTO school_complaints(student_id,student_name,student_class,student_roll,parent_cnic,parent_name,filed_by_role,filed_by_name,category,priority,subject,description,status,admin_read,parent_read,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, args: [st.id, st.name, st.class, st.roll || '', st.cnic || '', st.parent_name || '', req.sess.role, actor, category, priority, String(subject).trim(), String(description).trim(), 'Open', req.sess.role === 'Admin' ? 1 : 0, req.sess.role === 'Parent' ? 1 : 0, now, now] });
      await req.db.execute({ sql: 'INSERT INTO notifications(actor_name,message,date) VALUES(?,?,?)', args: [`${actor} (${req.sess.role})`, `📢 Complaint (${priority}) for ${st.name} (Class ${st.class}): "${String(subject).trim()}"`, now] }).catch(() => {});
      const scIcon = (req.school?.slug && req.school.slug !== 'default') ? `/api/saas/pwa-icon/${encodeURIComponent(req.school.slug)}/192.png` : '/icon-192.png';
      if (req.sess.role === 'Parent') sendWebPushToTargets("role='Admin' AND school_id=?", [req.sess.school_id], `📢 Complaint: ${st.name}`, String(subject).trim(), `/?school=${req.school?.slug || ''}`, scIcon).catch(() => {});
      else if (st.cnic) sendWebPushToTargets("role='Parent' AND school_id=? AND user_key=?", [req.sess.school_id, String(st.cnic)], `📢 School Report: ${st.name}`, String(subject).trim(), `/?school=${req.school?.slug || ''}`, scIcon).catch(() => {});
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.put('/api/saas/complaints/:id', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const comp = (await req.db.execute({ sql: 'SELECT student_name, parent_cnic, subject FROM school_complaints WHERE id=?', args: [req.params.id] })).rows[0];
      const stVal = req.body.status || 'Resolved', respTxt = String(req.body.response || '').trim();
      await req.db.execute({ sql: 'UPDATE school_complaints SET status=?, response=?, responded_by=?, admin_read=1, parent_read=0, updated_at=? WHERE id=?', args: [stVal, respTxt, req.sess.name || req.sess.user || 'Admin', new Date().toISOString(), req.params.id] });
      const scIcon = (req.school?.slug && req.school.slug !== 'default') ? `/api/saas/pwa-icon/${encodeURIComponent(req.school.slug)}/192.png` : '/icon-192.png';
      if (comp?.parent_cnic) sendWebPushToTargets("role='Parent' AND school_id=? AND user_key=?", [req.sess.school_id, String(comp.parent_cnic)], `📢 Complaint ${stVal}: ${comp.student_name}`, respTxt || comp.subject, `/?school=${req.school?.slug || ''}`, scIcon).catch(() => {});
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.delete('/api/saas/complaints/:id', auth(['Admin']), async (req, res) => { try { await ensureSchoolSaasMeta(req.db); await req.db.execute({ sql: 'DELETE FROM school_complaints WHERE id=?', args: [req.params.id] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });

app.post('/api/saas/complaints/:id/read', auth(['Admin', 'Parent']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      if (req.sess.role === 'Admin') await req.db.execute({ sql: 'UPDATE school_complaints SET admin_read=1 WHERE id=?', args: [req.params.id] });
      else await req.db.execute({ sql: 'UPDATE school_complaints SET parent_read=1 WHERE id=? AND parent_cnic=?', args: [req.params.id, String(req.sess.cnic)] });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });


  app.get('/api/saas/superadmin/global-search', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const rawQ = String(req.query.q || '').trim().toLowerCase(); if (!rawQ) return res.json({ schools: [], admins: [], teachers: [], students: [], pending: [] });
      const showAll = rawQ === 'all' || rawQ === '*';
      const [allSchoolsRes, pendRes] = await Promise.all([masterDb.execute('SELECT * FROM super_schools ORDER BY id ASC'), masterDb.execute('SELECT id, ref_code, name, slug, phone, email, admin_name, admin_user, admin_pass_enc, status FROM pending_signups ORDER BY id DESC LIMIT 60')]);
      const allSchools = allSchoolsRes.rows;
      const schools = allSchools.filter(s => showAll || `${s.name} ${s.slug} ${s.phone} ${s.email} ${s.ref_code}`.toLowerCase().includes(rawQ)).map(s => ({ id: s.id, name: s.name, slug: s.slug, status: s.status, plan_status: s.plan_status, plan_cycle: s.plan_cycle, monthly_fee: s.monthly_fee, currency: s.currency, phone: s.phone, email: s.email, ref_code: s.ref_code }));
      const pending = pendRes.rows.map(p => ({ ...p, pass_plain: decPwd(p.admin_pass_enc) })).filter(p => showAll || `${p.name} ${p.slug} ${p.ref_code} ${p.admin_user} ${p.admin_name} ${p.phone} ${p.email} ${p.pass_plain}`.toLowerCase().includes(rawQ)).map(({ admin_pass_enc, ...rest }) => rest);
      const admins = [], teachers = [], students = [];
      await Promise.all(allSchools.map(async sc => {
        try {
          const sdb = await getSchoolClient(sc); await ensureSchoolSaasMeta(sdb);
          const [ad, tc, st, pa] = await Promise.all([sdb.execute('SELECT id, user, name, status, pass_enc FROM admins'), sdb.execute('SELECT id, name, email, phone, joining_date, active, pass_enc FROM teachers'), sdb.execute('SELECT id, name, class, roll, cnic, parent_name, phone, joining_date, feePaid, portalLocked FROM students'), sdb.execute('SELECT login_key, pass_enc, last_login_at, last_login_device FROM parent_accounts').catch(() => ({ rows: [] }))]);
          const paMap = new Map(pa.rows.map(x => [String(x.login_key || '').trim().toLowerCase(), x]));
          ad.rows.forEach(a => { const pp = decPwd(a.pass_enc); if (showAll || `${a.name} ${a.user} ${sc.name} ${sc.slug} ${pp}`.toLowerCase().includes(rawQ)) admins.push({ school_id: sc.id, school_name: sc.name, school_slug: sc.slug, id: a.id, name: a.name, user: a.user, status: a.status, pass_plain: pp }); });
          tc.rows.forEach(t => { const pp = decPwd(t.pass_enc); if (showAll || `${t.name} ${t.email} ${t.phone} ${sc.name} ${sc.slug} ${pp}`.toLowerCase().includes(rawQ)) teachers.push({ school_id: sc.id, school_name: sc.name, school_slug: sc.slug, id: t.id, name: t.name, user: t.email, phone: t.phone, joining_date: t.joining_date, active: t.active, pass_plain: pp }); });
          st.rows.forEach(s => { const paRow = paMap.get(String(s.cnic || '').trim().toLowerCase()), pp = paRow ? decPwd(paRow.pass_enc) : ''; if (showAll || `${s.name} ${s.parent_name} ${s.cnic} ${s.phone} ${s.class} ${s.roll} ${sc.name} ${sc.slug} ${pp}`.toLowerCase().includes(rawQ)) students.push({ school_id: sc.id, school_name: sc.name, school_slug: sc.slug, id: s.id, name: s.name, parent_name: s.parent_name, class: s.class, roll: s.roll, login_key: s.cnic, phone: s.phone, joining_date: s.joining_date, feePaid: s.feePaid, portalLocked: s.portalLocked, parent_pass_plain: pp, last_login_at: paRow?.last_login_at || '' }); });
        } catch (e) {}
      }));
      res.json({ schools: schools.slice(0, 40), admins: admins.slice(0, 60), teachers: teachers.slice(0, 60), students: students.slice(0, 60), pending: pending.slice(0, 30) });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/superadmin/school/:id/student-full/:sid', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const sc = (await masterDb.execute({ sql: 'SELECT id, name, slug, currency, db_url, db_token FROM super_schools WHERE id=?', args: [req.params.id] })).rows[0];
      if (!sc) return res.status(404).json({ error: 'School not found' });
      const sdb = await getSchoolClient(sc); await ensureSchoolSaasMeta(sdb);
      const sid = Number(req.params.sid), student = (await sdb.execute({ sql: 'SELECT * FROM students WHERE id=?', args: [sid] })).rows[0];
      if (!student) return res.status(404).json({ error: 'Student not found' });
      const [fees, recs, complaints] = await Promise.all([
        sdb.execute({ sql: 'SELECT * FROM fees WHERE student_id=? ORDER BY id DESC LIMIT 50', args: [sid] }).catch(() => ({ rows: [] })),
        sdb.execute({ sql: 'SELECT id, type, date, class, subject, data FROM records WHERE student_id=? ORDER BY date DESC, id DESC LIMIT 120', args: [sid] }).catch(() => ({ rows: [] })),
        sdb.execute({ sql: 'SELECT * FROM school_complaints WHERE student_id=? ORDER BY id DESC LIMIT 30', args: [sid] }).catch(() => ({ rows: [] }))
      ]);
      const paRow = (await sdb.execute({ sql: 'SELECT pass_enc, last_login_at, last_login_device FROM parent_accounts WHERE LOWER(TRIM(login_key))=LOWER(?) LIMIT 1', args: [String(student.cnic || '').trim()] }).catch(() => ({ rows: [] }))).rows[0];
      res.json({ school: { id: sc.id, name: sc.name, slug: sc.slug, currency: sc.currency || 'Rs.' }, student: { ...student, parent_pass_plain: paRow ? decPwd(paRow.pass_enc) : '', last_login_at: paRow?.last_login_at || '', last_login_device: paRow?.last_login_device || '' }, fees: fees.rows, attendance: recs.rows.filter(r => r.type === 'attendance'), exams: recs.rows.filter(r => r.type === 'test'), complaints: complaints.rows });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/superadmin/school/:id/teacher-full/:tid', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const sc = (await masterDb.execute({ sql: 'SELECT id, name, slug, currency, db_url, db_token FROM super_schools WHERE id=?', args: [req.params.id] })).rows[0];
      if (!sc) return res.status(404).json({ error: 'School not found' });
      const sdb = await getSchoolClient(sc); await ensureSchoolSaasMeta(sdb);
      const tid = Number(req.params.tid), t = (await sdb.execute({ sql: 'SELECT * FROM teachers WHERE id=?', args: [tid] })).rows[0];
      if (!t) return res.status(404).json({ error: 'Teacher not found' });
      const [salaries, attendance, activity] = await Promise.all([
        sdb.execute({ sql: 'SELECT * FROM salaries WHERE teacher_id=? ORDER BY id DESC LIMIT 50', args: [tid] }).catch(() => ({ rows: [] })),
        sdb.execute({ sql: 'SELECT * FROM teacher_attendance WHERE teacher_id=? ORDER BY date DESC LIMIT 60', args: [tid] }).catch(() => ({ rows: [] })),
        sdb.execute({ sql: 'SELECT id, type, date, class, subject, student_name FROM records WHERE teacher_id=? ORDER BY id DESC LIMIT 100', args: [tid] }).catch(() => ({ rows: [] }))
      ]);
      const { pass, pass_enc, ...safeT } = t;
      res.json({ school: { id: sc.id, name: sc.name, slug: sc.slug, currency: sc.currency || 'Rs.' }, teacher: { ...safeT, pass_plain: decPwd(pass_enc) }, salaries: salaries.rows, attendance: attendance.rows, activity: activity.rows });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/superadmin/school/:id/parent-accounts', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [Number(req.params.id)] })).rows[0];
      if (!sc) return res.status(404).json({ error: 'School not found' });
      const sdb = await getSchoolClient(sc); await ensureSchoolSaasMeta(sdb);
      const [stRes, paRes] = await Promise.all([
        sdb.execute('SELECT id, name, class, roll, cnic, parent_name, phone, portalLocked FROM students ORDER BY parent_name, name'),
        sdb.execute('SELECT * FROM parent_accounts').catch(() => ({ rows: [] }))
      ]);
      const accMap = new Map(paRes.rows.map(a => [String(a.login_key || '').trim().toLowerCase(), a]));
      const pMap = new Map();
      for (const s of stRes.rows) {
        const key = String(s.cnic || '').trim(), kl = key.toLowerCase();
        if (!key) continue;
        if (!pMap.has(kl)) {
          const a = accMap.get(kl);
          pMap.set(kl, { login_key: key, parent_name: s.parent_name || s.name, phone: s.phone || '', pass_plain: a ? decPwd(a.pass_enc) : '', has_pass: !!(a && a.pass_hash), last_login_at: a?.last_login_at || '', last_login_device: a?.last_login_device || '', children: [] });
        }
        pMap.get(kl).children.push({ id: s.id, name: s.name, class: s.class, roll: s.roll || '', locked: !!s.portalLocked });
      }
      res.json({ school: { id: sc.id, name: sc.name, slug: sc.slug }, parents: Array.from(pMap.values()) });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/school/:id/parent-security', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const sid = Number(req.params.id), sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [sid] })).rows[0];
      if (!sc) return res.status(404).json({ error: 'School not found' });
      const sdb = await getSchoolClient(sc); await ensureSchoolSaasMeta(sdb);
      const { login_key, action, new_pass } = req.body || {}, key = String(login_key || '').trim();
      if (!key) return res.status(400).json({ error: 'Parent ID required' });
      const ak = `par:${sc.id}:${key.toLowerCase()}`;
      if (action === 'logout_all') {
        await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role='Parent' AND LOWER(user_key)=LOWER(?)", args: [sc.id, key] });
        return res.json({ ok: 1, message: `🚪 Logged out all sessions for ${key}!` });
      }
      if (action === 'unlock_attempts') {
        await masterDb.execute({ sql: 'DELETE FROM login_attempts WHERE ip=?', args: [ak] });
        return res.json({ ok: 1, message: `🔓 Login lock cleared for ${key}!` });
      }
      if (!new_pass || String(new_pass).length < 6) return res.status(400).json({ error: 'Min 6 characters required!' });
      const nowIso = new Date().toISOString();
      await sdb.execute({
        sql: `INSERT INTO parent_accounts(login_key,pass_hash,pass_enc,updated_at) VALUES(?,?,?,?)
              ON CONFLICT(login_key) DO UPDATE SET pass_hash=excluded.pass_hash, pass_enc=excluded.pass_enc, updated_at=excluded.updated_at`,
        args: [key, bcrypt.hashSync(String(new_pass), 10), encPwd(String(new_pass)), nowIso]
      });
      await masterDb.execute({ sql: 'DELETE FROM login_attempts WHERE ip=?', args: [ak] }).catch(() => {});
      await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role='Parent' AND LOWER(user_key)=LOWER(?)", args: [sc.id, key] }).catch(() => {});
      res.json({ ok: 1, message: `✅ Parent PIN updated for ${key}!` });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/set-user-password', auth(['SuperAdmin']), async (req, res) => {
    try {
      const { school_id, role, user_id, login_key, new_pass, action } = req.body;
      const sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [school_id] })).rows[0];
      if (!sc) return res.status(404).json({ error: 'School not found' });
      const sdb = await getSchoolClient(sc); await ensureSchoolSaasMeta(sdb);
      if (role === 'Parent' && action === 'logout_all') {
        await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role='Parent' AND LOWER(user_key)=LOWER(?)", args: [sc.id, String(login_key || '')] });
        return res.json({ ok: 1, message: 'Logged out all parent sessions' });
      }
      if (!new_pass || String(new_pass).length < (role === 'Parent' ? 6 : 4)) return res.status(400).json({ error: role === 'Parent' ? 'Min 6 chars' : 'Min 4 chars' });
      const hash = bcrypt.hashSync(String(new_pass), 10), enc = encPwd(String(new_pass)), nowIso = new Date().toISOString();
      if (role === 'Admin') await sdb.execute({ sql: 'UPDATE admins SET pass=?, pass_enc=? WHERE id=?', args: [hash, enc, user_id] });
      else if (role === 'Teacher') await sdb.execute({ sql: 'UPDATE teachers SET pass=?, pass_enc=? WHERE id=?', args: [hash, enc, user_id] });
      else if (role === 'Parent' && login_key) {
        const lk = String(login_key).trim();
        await sdb.execute({ sql: `INSERT INTO parent_accounts(login_key,pass_hash,pass_enc,updated_at) VALUES(?,?,?,?) ON CONFLICT(login_key) DO UPDATE SET pass_hash=excluded.pass_hash, pass_enc=excluded.pass_enc, updated_at=excluded.updated_at`, args: [lk, hash, enc, nowIso] });
        await masterDb.execute({ sql: 'DELETE FROM login_attempts WHERE ip=?', args: [`par:${sc.id}:${lk.toLowerCase()}`] }).catch(() => {});
        await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role='Parent' AND LOWER(user_key)=LOWER(?)", args: [sc.id, lk] }).catch(() => {});
      }
      res.json({ ok: 1, pass_plain: new_pass });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/school/:id/plan/:planId/unsubscribe', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const sid = Number(req.params.id), pid = Number(req.params.planId), todayStr = new Date().toISOString().slice(0, 10);
      const sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [sid] })).rows[0];
      if (!sc) return res.status(404).json({ error: 'School not found' });
      const plan = (await masterDb.execute({ sql: "SELECT *, COALESCE(status,'active') AS pstatus FROM school_payments WHERE id=? AND school_id=?", args: [pid, sid] })).rows[0];
      if (!plan) return res.status(404).json({ error: 'Bought plan not found' });
      if (plan.pstatus === 'unsubscribed') return res.json({ ok: 1, message: 'Plan already unsubscribed.' });
      await masterDb.execute({ sql: "UPDATE school_payments SET status='unsubscribed' WHERE id=?", args: [pid] });
      const synced = await syncSchoolStateFromPlans(sid, todayStr);
      const planDue = String(plan.next_due_after || '').slice(0, 10);
      const wasPlanRunning = !!(planDue && planDue >= todayStr) || (!planDue && sc.plan_status === 'paid');
      if (synced.active) {
        sendWebPushToTargets("role='Admin' AND school_id=?", [sid], '📋 Plan Updated by SchoolField', `One plan was unsubscribed. Another bought plan remains active until ${synced.next_due_date}.`, `/?school=${sc.slug}`).catch(() => {});
        return res.json({ ok: 1, locked: false, next_due_date: synced.next_due_date, message: `🚫 Plan #${pid} unsubscribed! Another bought plan is active until ${synced.next_due_date}.` });
      }
      if (wasPlanRunning) {
        const endedDue = synced.next_due_date || todayStr;
        await masterDb.execute({ sql: "UPDATE super_schools SET status='locked', plan_status='unsubscribed', next_due_date=? WHERE id=?", args: [endedDue, sid] });
        await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role!='SuperAdmin'", args: [sid] }).catch(() => {});
        return res.json({ ok: 1, locked: true, next_due_date: endedDue, message: `🚫 Active plan #${pid} unsubscribed & school locked! (Date ended on ${endedDue})` });
      }
      await masterDb.execute({ sql: "UPDATE super_schools SET plan_status='unsubscribed' WHERE id=?", args: [sid] });
      return res.json({ ok: 1, locked: false, message: `🚫 Past plan #${pid} unsubscribed (school lock status kept as-is).` });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/school/:id/plan/:planId/reactivate', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const sid = Number(req.params.id), pid = Number(req.params.planId);
      const sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [sid] })).rows[0];
      if (!sc) return res.status(404).json({ error: 'School not found' });
      const plan = (await masterDb.execute({ sql: 'SELECT * FROM school_payments WHERE id=? AND school_id=?', args: [pid, sid] })).rows[0];
      if (!plan) return res.status(404).json({ error: 'Bought plan not found' });
      await masterDb.execute({ sql: "UPDATE school_payments SET status='active' WHERE id=?", args: [pid] });
      const synced = await syncSchoolStateFromPlans(sid, String(plan.next_due_after || '').slice(0, 10));
      if (synced.active) {
        sendWebPushToTargets("role='Admin' AND school_id=?", [sid], '✅ Plan Reactivated by SchoolField', `Your plan is active again until ${synced.next_due_date}.`, `/?school=${sc.slug}`).catch(() => {});
        return res.json({ ok: 1, active: true, message: `✅ Plan #${pid} reactivated! School active until ${synced.next_due_date}.` });
      }
      return res.json({ ok: 1, active: false, message: `✅ Plan #${pid} marked active (End date ${synced.next_due_date || '-'} is in the past; edit dates if needed).` });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.put('/api/saas/superadmin/school/:id/plan/:planId/dates', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const sid = Number(req.params.id), pid = Number(req.params.planId);
      const paid_date = String(req.body?.paid_date || '').trim(), next_due_after = String(req.body?.next_due_after || '').trim();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(paid_date) || !/^\d{4}-\d{2}-\d{2}$/.test(next_due_after)) return res.status(400).json({ error: 'Valid YYYY-MM-DD Start & End dates required' });
      const plan = (await masterDb.execute({ sql: 'SELECT * FROM school_payments WHERE id=? AND school_id=?', args: [pid, sid] })).rows[0];
      if (!plan) return res.status(404).json({ error: 'Bought plan not found' });
      await masterDb.execute({ sql: 'UPDATE school_payments SET paid_date=?, next_due_after=? WHERE id=?', args: [paid_date, next_due_after, pid] });
      const synced = await syncSchoolStateFromPlans(sid, next_due_after);
      res.json({ ok: 1, message: `📅 Plan #${pid} dates updated (${paid_date} → ${next_due_after})${synced.active ? ` • School active until ${synced.next_due_date}` : ''}` });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/school/:id/subscription', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const sid = Number(req.params.id), sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [sid] })).rows[0];
      if (!sc) return res.status(404).json({ error: 'School not found' });
      const { action, custom_date, lock_now, name, phone, email, monthly_fee, max_students, plan_cycle, system_type, tier_id, record_payment } = req.body, todayStr = new Date().toISOString().slice(0, 10);
      if (action === 'unsubscribe_now') {
        await masterDb.execute({ sql: "UPDATE school_payments SET status='unsubscribed' WHERE school_id=? AND COALESCE(status,'active')='active' AND (next_due_after>=? OR COALESCE(next_due_after,'')='')", args: [sid, todayStr] }).catch(() => {});
        await masterDb.execute({ sql: `UPDATE super_schools SET plan_status='unsubscribed', status='locked', next_due_date=? WHERE id=?`, args: [todayStr, sid] });
        await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role!='SuperAdmin'", args: [sid] }).catch(() => {});
        return res.json({ ok: 1, message: '🚫 All active plans unsubscribed & school locked (can re-subscribe anytime)!' });
      }
      if (action === 'unsubscribe') {
        const expDate = (custom_date && /^\d{4}-\d{2}-\d{2}$/.test(custom_date)) ? custom_date : todayStr;
        const shouldLock = !!lock_now || expDate < todayStr;
        if (shouldLock) await masterDb.execute({ sql: "UPDATE school_payments SET status='unsubscribed' WHERE school_id=? AND COALESCE(status,'active')='active' AND next_due_after>=?", args: [sid, todayStr] }).catch(() => {});
        await masterDb.execute({ sql: `UPDATE super_schools SET plan_status='unsubscribed', status=?, next_due_date=? WHERE id=?`, args: [shouldLock ? 'locked' : 'active', expDate, sid] });
        if (shouldLock) await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role!='SuperAdmin'", args: [sid] }).catch(() => {});
        return res.json({ ok: 1, message: shouldLock ? `🚫 Unsubscribed & Locked (${expDate})` : `📅 Active until ${expDate}, then auto-unsubscribes & locks` });
      }
      if (action === 'subscribe') {
        const cfg = await getConfig(), sys = system_type || sc.system_type || 'PK_BOARDS', cyc = ['monthly', '6months', 'yearly', '5years'].includes(plan_cycle) ? plan_cycle : (sc.plan_cycle || 'monthly');
        const trSub = resolveTierObj(cfg, sys, tier_id || sc.tier_id || ''), pInfo = trSub.tier || cfg.pricing[sys] || cfg.pricing.CUSTOM;
        const fee = monthly_fee !== undefined && monthly_fee !== '' ? Number(monthly_fee) : (calcPriceForCycle(pInfo, cyc) || sc.monthly_fee || 0), cur = pInfo?.currency || sc.currency || 'Rs.', ctry = pInfo?.country || sc.country || 'PK';
        const newMax = (max_students !== undefined && max_students !== '') ? Math.max(0, Number(max_students) || 0) : (Number(pInfo?.max_students) || 0);
        const newTierId = (max_students !== undefined && max_students !== '' && Number(max_students) !== Number(pInfo?.max_students || 0)) ? 'custom' : (pInfo?.id || 't1');
        const newTierNm = newTierId === 'custom' ? `Custom (${newMax > 0 ? newMax : 'Unlimited'})` : (pInfo?.name || '');
        const expDate = (custom_date && /^\d{4}-\d{2}-\d{2}$/.test(custom_date)) ? custom_date : calcNextDueDate(sc.next_due_date, sc.plan_status, cyc);
        let curStC = 0; try { curStC = Number((await (await getSchoolClient(sc)).execute('SELECT COUNT(*) c FROM students')).rows[0]?.c || 0); } catch (e) {}
        const stillOver = (newMax > 0 && curStC > newMax) ? 1 : 0;
        await masterDb.execute({ sql: `UPDATE super_schools SET status='active', plan_status='paid', plan_cycle=?, system_type=?, country=?, currency=?, monthly_fee=?, max_students=?, tier_id=?, tier_name=?, over_limit_spotted=?, over_limit_count=?, last_paid_date=?, next_due_date=? WHERE id=?`, args: [cyc, sys, ctry, cur, fee, newMax, newTierId, newTierNm, stillOver, curStC, todayStr, expDate, sid] });
        if (record_payment !== false) await masterDb.execute({ sql: "INSERT INTO school_payments(school_id,school_name,month,year,amount,paid_date,method,note,next_due_after,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)", args: [sc.id, sc.name, cycleLabel(cyc), String(new Date().getFullYear()), fee, todayStr, 'SuperAdmin Assign', `Plan: ${sys} (${cyc})`, expDate, 'active', new Date().toISOString()] });
        const freshSc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [sid] })).rows[0];
        const apkMsg = await ensureApkIfMissingOnRenew(freshSc, req);
        return res.json({ ok: 1, message: `✅ Subscribed (${cyc}) until ${expDate}${apkMsg}` });
      }
      if (action === 'set_date') {
        if (!custom_date || !/^\d{4}-\d{2}-\d{2}$/.test(custom_date)) return res.status(400).json({ error: 'Valid YYYY-MM-DD date required' });
        await masterDb.execute({ sql: `UPDATE super_schools SET next_due_date=? WHERE id=?`, args: [custom_date, sid] });
        return res.json({ ok: 1, message: `📅 Expiry date set to ${custom_date}` });
      }
      if (action === 'activate') {
        const expDate = (custom_date && /^\d{4}-\d{2}-\d{2}$/.test(custom_date)) ? custom_date : calcNextDueDate(sc.next_due_date, 'paid', plan_cycle || sc.plan_cycle || 'monthly');
        await masterDb.execute({ sql: `UPDATE super_schools SET status='active', plan_status='paid', plan_cycle=?, next_due_date=? WHERE id=?`, args: [plan_cycle || sc.plan_cycle || 'monthly', expDate, sid] });
        return res.json({ ok: 1, message: `✅ Activated until ${expDate}` });
      }
      if (action === 'update_details') {
        const hasMax = max_students !== undefined && max_students !== '';
        const newMax = hasMax ? Math.max(0, Number(max_students) || 0) : Number(sc.max_students || 0);
        let curStC = 0; try { curStC = Number((await (await getSchoolClient(sc)).execute('SELECT COUNT(*) c FROM students')).rows[0]?.c || 0); } catch (e) {}
        const stillOver = (newMax > 0 && curStC > newMax) ? 1 : 0;
        await masterDb.execute({ sql: `UPDATE super_schools SET name=COALESCE(NULLIF(?,''),name), phone=COALESCE(?,phone), email=COALESCE(?,email), monthly_fee=COALESCE(?,monthly_fee), max_students=COALESCE(?,max_students), tier_id=CASE WHEN ? THEN 'custom' ELSE tier_id END, over_limit_spotted=?, over_limit_count=?, plan_cycle=COALESCE(?,plan_cycle) WHERE id=?`, args: [name || '', phone !== undefined ? phone : null, email !== undefined ? email : null, monthly_fee !== undefined ? Number(monthly_fee) : null, hasMax ? newMax : null, hasMax ? 1 : 0, stillOver, curStC, plan_cycle || null, sid] });
        return res.json({ ok: 1, message: '✅ School details updated!' });
      }
      res.status(400).json({ error: 'Invalid action' });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/superadmin/school/:id/data-stats', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const sid = Number(req.params.id), sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [sid] })).rows[0];
      if (!sc) return res.status(404).json({ error: 'School not found' });
      const sdb = await getSchoolClient(sc); await ensureSchoolSaasMeta(sdb);
      const qCount = async (db, sql, args = []) => { try { const r = await db.execute({ sql, args }); return { c: Number(r.rows[0]?.c || 0), b: Number(r.rows[0]?.b || 0) }; } catch (e) { return { c: 0, b: 0 }; } };
      const [paChat, taChat, supChat, st, tc, rc, fe, sa, cp, dc, nt, boughtPlans] = await Promise.all([
        qCount(sdb, "SELECT COUNT(*) c, COALESCE(SUM(LENGTH(COALESCE(message,''))+LENGTH(COALESCE(sender_name,''))+64),0) b FROM school_chats WHERE room_type='admin_parent'"),
        qCount(sdb, "SELECT COUNT(*) c, COALESCE(SUM(LENGTH(COALESCE(message,''))+LENGTH(COALESCE(sender_name,''))+64),0) b FROM school_chats WHERE room_type='admin_teacher'"),
        qCount(masterDb, "SELECT COUNT(*) c, COALESCE(SUM(LENGTH(COALESCE(message,''))+LENGTH(COALESCE(sender_name,''))+64),0) b FROM saas_support_chats WHERE school_id=?", [sid]),
        qCount(sdb, "SELECT COUNT(*) c, COALESCE(SUM(LENGTH(COALESCE(name,''))+LENGTH(COALESCE(parent_name,''))+128),0) b FROM students"),
        qCount(sdb, "SELECT COUNT(*) c, COALESCE(SUM(LENGTH(COALESCE(name,''))+LENGTH(COALESCE(email,''))+128),0) b FROM teachers"),
        qCount(sdb, "SELECT COUNT(*) c, COALESCE(SUM(LENGTH(COALESCE(data,''))+64),0) b FROM records"),
        qCount(sdb, "SELECT COUNT(*) c, COALESCE(SUM(64),0) b FROM fees"),
        qCount(sdb, "SELECT COUNT(*) c, COALESCE(SUM(64),0) b FROM salaries"),
        qCount(sdb, "SELECT COUNT(*) c, COALESCE(SUM(LENGTH(COALESCE(description,''))+LENGTH(COALESCE(response,''))+64),0) b FROM school_complaints"),
        qCount(sdb, "SELECT COUNT(*) c, COALESCE(SUM(LENGTH(COALESCE(file_data,''))+64),0) b FROM school_documents"),
        qCount(sdb, "SELECT COUNT(*) c, COALESCE(SUM(LENGTH(COALESCE(message,''))+48),0) b FROM notifications"),
        masterDb.execute({ sql: "SELECT *, COALESCE(status,'active') AS status FROM school_payments WHERE school_id=? ORDER BY id DESC LIMIT 80", args: [sid] }).catch(() => ({ rows: [] }))
      ]);
      res.json({ school: { id: sc.id, name: sc.name, slug: sc.slug, status: sc.status, plan_status: sc.plan_status, plan_cycle: sc.plan_cycle, system_type: sc.system_type, monthly_fee: sc.monthly_fee, currency: sc.currency, next_due_date: sc.next_due_date }, bought_plans: boughtPlans.rows, chats: { parent_admin: paChat, teacher_admin: taChat, admin_superadmin: supChat }, tables: { students: st, teachers: tc, records: rc, fees: fe, salaries: sa, complaints: cp, documents: dc, notifications: nt } });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.delete('/api/saas/superadmin/school/:id/clear-chats', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const sid = Number(req.params.id), scope = String(req.query.scope || ''), sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [sid] })).rows[0];
      if (!sc) return res.status(404).json({ error: 'School not found' });
      if (scope === 'support') { await masterDb.execute({ sql: 'DELETE FROM saas_support_chats WHERE school_id=?', args: [sid] }); return res.json({ ok: 1, message: 'Admin ↔ SuperAdmin chat cleared!' }); }
      const sdb = await getSchoolClient(sc); await ensureSchoolSaasMeta(sdb);
      if (scope === 'parent_admin') await sdb.execute("DELETE FROM school_chats WHERE room_type='admin_parent'");
      else if (scope === 'teacher_admin') await sdb.execute("DELETE FROM school_chats WHERE room_type='admin_teacher'");
      else if (scope === 'school_all') await sdb.execute('DELETE FROM school_chats');
      else if (scope === 'notifications') await sdb.execute('DELETE FROM notifications');
      else return res.status(400).json({ error: 'Invalid scope' });
      res.json({ ok: 1, message: 'Cleared cleanly!' });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/rebuild-all-apks', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const rows = (await masterDb.execute("SELECT * FROM super_schools WHERE slug NOT IN ('demo','default') AND (apk_status IN ('ready','building') OR plan_status='paid')")).rows;
      let count = 0; for (const s of rows) { try { await triggerGithubApkBuild(s, req); count++; } catch (e) {} }
      res.json({ ok: 1, message: `Started APK rebuild for ${count} school(s)!` });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
function parsePayoutMethods(p) {
    let arr = [];
    try { arr = JSON.parse(p.payout_methods || '[]'); } catch (e) { arr = []; }
    if (!Array.isArray(arr) || !arr.length) {
      if (p.payout_method || p.payout_account) arr = [{ id: 'pm_1', method: p.payout_method || 'Account', summary: p.payout_account || '', fields: { Account: p.payout_account || '' } }];
      else arr = [];
    }
    return arr;
  }
  function summarizePayoutArr(arr) {
    const first = Array.isArray(arr) && arr[0] ? arr[0] : null;
    if (!first) return { payout_method: '', payout_account: '' };
    const fStr = first.summary || Object.entries(first.fields || {}).filter(([, v]) => String(v || '').trim()).map(([k, v]) => `${k}: ${v}`).join(' | ');
    return { payout_method: first.method || '', payout_account: fStr };
  }
  async function buildSalesPartnerStats(p) {
    const codeU = String(p.code || '').toUpperCase(), pct = Number(p.commission_pct) || 0;
    const instPct = (p.install_commission_pct !== null && p.install_commission_pct !== undefined && p.install_commission_pct !== '') ? Number(p.install_commission_pct) : pct;
    const [schoolsRes, pendRes, paysRes, wdRes] = await Promise.all([
      masterDb.execute({ sql: 'SELECT id, name, slug, ref_code, sales_code, country, currency, plan_cycle, monthly_fee, plan_status, status, created_at, next_due_date FROM super_schools WHERE UPPER(sales_code)=?', args: [codeU] }),
      masterDb.execute({ sql: "SELECT id, name, slug, sales_code, currency, amount, billing_cycle, created_at FROM pending_signups WHERE status='pending' AND UPPER(sales_code)=?", args: [codeU] }),
      masterDb.execute({ sql: 'SELECT id, school_id, sales_code, amount, COALESCE(install_fee,0) AS install_fee, paid_date, month, year, status FROM school_payments WHERE UPPER(sales_code)=?', args: [codeU] }),
      masterDb.execute({ sql: 'SELECT * FROM saas_sales_withdrawals WHERE partner_id=? ORDER BY id DESC LIMIT 100', args: [p.id] }).catch(() => ({ rows: [] }))
    ]);
    const commByCur = {}, withdrawnByCur = {}, pendWdByCur = {}, availByCur = {};
    const brought_schools = schoolsRes.rows.map(s => {
      const sPays = paysRes.rows.filter(py => Number(py.school_id) === Number(s.id) && (py.status || 'active') === 'active');
      const totalPaid = sPays.reduce((sum, py) => sum + (Number(py.amount) || 0), 0) || Number(s.monthly_fee) || 0;
      const commRaw = sPays.length
        ? sPays.reduce((sum, py) => {
            const amt = Number(py.amount) || 0, inst = Math.min(amt, Number(py.install_fee) || 0), pl = Math.max(0, amt - inst);
            return sum + (pl * (pct / 100)) + (inst * (instPct / 100));
          }, 0)
        : (totalPaid * (pct / 100));
      const comm = Math.round(commRaw * 100) / 100;
      const cur = s.currency || (String(s.country || '').toUpperCase() === 'PK' ? 'Rs.' : '$');
      commByCur[cur] = Math.round(((commByCur[cur] || 0) + comm) * 100) / 100;
      return { ...s, currency: cur, total_paid: totalPaid, commission_earned: comm };
    });
    for (const w of wdRes.rows) {
      const c = w.currency || '$', a = Number(w.amount) || 0;
      if (w.status === 'approved') withdrawnByCur[c] = Math.round(((withdrawnByCur[c] || 0) + a) * 100) / 100;
      else if (w.status === 'pending') pendWdByCur[c] = Math.round(((pendWdByCur[c] || 0) + a) * 100) / 100;
    }
    for (const c of Object.keys(commByCur)) {
      availByCur[c] = Math.max(0, Math.round((commByCur[c] - (withdrawnByCur[c] || 0) - (pendWdByCur[c] || 0)) * 100) / 100);
    }
    const { pass_hash, pass_enc, ...safeP } = p;
    return { ...safeP, payout_methods: parsePayoutMethods(p), schools_count: brought_schools.length, pending_count: pendRes.rows.length, brought_schools, pending_signups: pendRes.rows, commission_by_currency: commByCur, withdrawn_by_currency: withdrawnByCur, pending_withdraw_by_currency: pendWdByCur, available_by_currency: availByCur, withdrawals: wdRes.rows };
  }
  function signSalesToken(pid) {
    const exp = Date.now() + 12 * 3600 * 1000, body = `${pid}.${exp}`;
    const sig = crypto.createHmac('sha256', VAULT_KEY).update(body).digest('hex').slice(0, 24);
    return `${body}.${sig}`;
  }
  function verifySalesToken(tok) {
    const [pid, exp, sig] = String(tok || '').split('.');
    if (!pid || !exp || !sig || Date.now() > Number(exp)) return null;
    const expected = crypto.createHmac('sha256', VAULT_KEY).update(`${pid}.${exp}`).digest('hex').slice(0, 24);
    return sig === expected ? Number(pid) : null;
  }

  app.post('/api/saas/sales-apply', async (req, res) => {
    if (!(await checkRateLimit(getClientIp(req)))) return res.status(429).json({ error: 'Too many requests. Wait 15 minutes.' });
    try {
      await ensureSaasMaster();
      const cfg = await getConfig();
      const { name, whatsapp, email = '', country = '', city_country = '', experience = '', pass = '', payout_method = '', payout_account = '', payout_methods } = req.body || {};
      const cleanName = String(name || '').trim(), wa = normalizeWhatsapp(whatsapp), cleanCountry = String(country || city_country || '').trim(), cleanEmail = String(email || '').trim(), cleanExp = String(experience || '').trim();
      if (!cleanCountry || !cleanName || !wa.ok) return res.status(400).json({ error: 'Select Country, enter Full Name & valid WhatsApp (with country code)!' });
      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return res.status(400).json({ error: 'Valid Email Address is required for partner login!' });
      if (!pass || String(pass).length < 6) return res.status(400).json({ error: 'Create a 6+ character Password for your partner login!' });
      const existing = (await masterDb.execute({ sql: 'SELECT code, status FROM saas_sales_team WHERE whatsapp=? OR LOWER(email)=LOWER(?) LIMIT 1', args: [wa.value, cleanEmail] })).rows[0];
      if (existing) return res.json({ ok: 1, already: true, code: existing.code, status: existing.status });
      const pList = Array.isArray(payout_methods) && payout_methods.length ? payout_methods : [{ id: 'pm_1', method: String(payout_method || '').trim(), summary: String(payout_account || '').trim(), fields: { Details: String(payout_account || '').trim() } }];
      const summ = summarizePayoutArr(pList);
      if (!summ.payout_method || !summ.payout_account) return res.status(400).json({ error: 'Add your receiving Payment Method & Account details!' });
      const pref = cleanName.replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase() || 'SF';
      const partnerCode = `ST-${pref}${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
      const commPct = Number(cfg.sales_commission_pct) || 20, instCommPct = (cfg.sales_install_commission_pct !== undefined && cfg.sales_install_commission_pct !== null) ? Number(cfg.sales_install_commission_pct) : commPct, nowIso = new Date().toISOString();
      await masterDb.execute({ sql: 'INSERT INTO saas_sales_team(code,name,whatsapp,email,country,pass_hash,pass_enc,payout_method,payout_account,payout_methods,commission_pct,install_commission_pct,status,note,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)', args: [partnerCode, cleanName, wa.value, cleanEmail, cleanCountry, bcrypt.hashSync(String(pass), 10), encPwd(String(pass)), summ.payout_method, summ.payout_account, JSON.stringify(pList), commPct, instCommPct, 'pending', cleanExp.slice(0, 200), nowIso] });
      await masterDb.execute({ sql: 'INSERT INTO saas_leads(lead_type,name,school_name,school_slug,whatsapp,country,system_type,email,created_at) VALUES(?,?,?,?,?,?,?,?,?)', args: ['sales_partner', cleanName, cleanCountry, partnerCode, wa.value, cleanCountry, 'Sales Partner Application', cleanEmail, nowIso] }).catch(() => {});
      if (sendOwnerEmail) sendOwnerEmail(`🤝 New Sales Partner (${partnerCode}): ${cleanName}`, `<p><b>Code:</b> <code>${partnerCode}</code><br><b>Name:</b> ${cleanName}<br><b>WhatsApp:</b> <b>${wa.value}</b><br><b>Email:</b> ${cleanEmail}<br><b>Country:</b> ${cleanCountry}<br><b>Payout:</b> ${summ.payout_method} (${summ.payout_account})</p>`).catch(() => {});
      sendWebPushToTargets("role='SuperAdmin'", [], `🤝 Sales Partner: ${cleanName} (${partnerCode})`, `${wa.value} • ${cleanCountry}`, '/').catch(() => {});
      res.json({ ok: 1, code: partnerCode, status: 'pending', commission_pct: commPct });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/sales-login', async (req, res) => {
    const ip = getClientIp(req); if (!(await checkRateLimit(ip))) return res.status(429).json({ error: 'Too many attempts. Wait 15 minutes.' });
    try {
      await ensureSaasMaster();
      const login = String(req.body?.login || '').trim(), pass = String(req.body?.pass || '');
      if (!login || !pass) return res.status(400).json({ error: 'Email / Partner Code & Password required!' });
      const waNorm = normalizeWhatsapp(login).value;
      const p = (await masterDb.execute({ sql: 'SELECT * FROM saas_sales_team WHERE LOWER(email)=LOWER(?) OR UPPER(code)=UPPER(?) OR whatsapp=? LIMIT 1', args: [login, login, waNorm] })).rows[0];
      if (!p || !p.pass_hash || !bcrypt.compareSync(pass, p.pass_hash)) { await recordFailedLogin(ip); return res.status(401).json({ error: 'Invalid credentials (or ask Admin to set your password).' }); }
      if (p.status === 'blocked') return res.status(403).json({ error: 'Your Sales Partner account has been blocked by administration.' });
      const partner = await buildSalesPartnerStats(p);
      res.json({ ok: 1, token: signSalesToken(p.id), partner });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/sales-me', async (req, res) => {
    try {
      await ensureSaasMaster();
      const pid = verifySalesToken(req.headers['x-sales-token'] || req.query.st || '');
      if (!pid) return res.status(401).json({ error: 'Session expired. Login again.' });
      const p = (await masterDb.execute({ sql: 'SELECT * FROM saas_sales_team WHERE id=?', args: [pid] })).rows[0];
      if (!p || p.status === 'blocked') return res.status(403).json({ error: 'Account inactive or blocked.' });
      res.json({ ok: 1, partner: await buildSalesPartnerStats(p) });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  const salesWithdrawLocks = new Set();
  app.post('/api/saas/sales-me/withdraw', async (req, res) => {
    let pid = null;
    try {
      await ensureSaasMaster();
      pid = verifySalesToken(req.headers['x-sales-token'] || '');
      if (!pid) return res.status(401).json({ error: 'Session expired. Login again.' });
      if (salesWithdrawLocks.has(pid)) return res.status(429).json({ error: 'Withdrawal already processing, please wait.' });
      salesWithdrawLocks.add(pid);
      const p = (await masterDb.execute({ sql: 'SELECT * FROM saas_sales_team WHERE id=?', args: [pid] })).rows[0];
      if (!p || p.status !== 'active') return res.status(403).json({ error: 'Only approved active partners can request withdrawals.' });
      const currency = String(req.body?.currency || '').trim(), amount = Number(req.body?.amount);
      const payout_method = String(req.body?.payout_method || '').trim(), payout_account = String(req.body?.payout_account || '').trim();
      if (!currency || !Number.isFinite(amount) || amount <= 0 || !payout_method || !payout_account) return res.status(400).json({ error: 'Select currency, valid positive amount & payout method.' });
      const stats = await buildSalesPartnerStats(p), avail = Number(stats.available_by_currency?.[currency] || 0);
      if (amount > avail) return res.status(400).json({ error: `Insufficient available balance (${currency} ${avail}).` });
      await masterDb.execute({ sql: 'INSERT INTO saas_sales_withdrawals(partner_id,partner_code,partner_name,currency,amount,payout_method,payout_account,status,created_at) VALUES(?,?,?,?,?,?,?,?,?)', args: [p.id, p.code, p.name, currency, Math.round(amount * 100) / 100, payout_method, payout_account, 'pending', new Date().toISOString()] });
      if (sendOwnerEmail) sendOwnerEmail(`💸 Sales Withdraw Request: ${p.name} (${currency} ${amount})`, `<p>Partner: <b>${p.name}</b> (${p.code})<br>Amount: <b>${currency} ${amount}</b><br>Method: ${payout_method}<br>Account: <code>${payout_account}</code></p>`).catch(() => {});
      sendWebPushToTargets("role='SuperAdmin'", [], `💸 Withdraw Request: ${p.name}`, `${currency} ${amount} via ${payout_method}`, '/').catch(() => {});
      res.json({ ok: 1, partner: await buildSalesPartnerStats(p) });
    } catch (e) { res.status(500).json({ error: e.message }); }
    finally { if (pid) salesWithdrawLocks.delete(pid); }
  });

  app.post('/api/saas/demo-login', async (req, res) => {
    if (!(await checkRateLimit(getClientIp(req)))) return res.status(429).json({ error: 'Too many requests.' });
    try {
      await ensureSaasMaster();
      const cfg = await getConfig(), role = ['Admin', 'Teacher', 'Parent'].includes(req.body?.role) ? req.body.role : 'Admin', reqSys = String(req.body?.system_type || '').trim();
      const leadName = String(req.body?.lead_name || '').trim(), waCheck = normalizeWhatsapp(req.body?.lead_whatsapp || ''), isSwitch = !!req.body?.is_switch;
      if (!isSwitch) {
        if (!leadName || !waCheck.ok) return res.status(400).json({ error: 'Enter your Name & valid WhatsApp number (with country code) to start Demo.' });
        const sysUsed = SYSTEM_TEMPLATES[reqSys] ? reqSys : 'PK_BOARDS', ctry = SYSTEM_TEMPLATES[sysUsed]?.country || 'PK';
        await masterDb.execute({ sql: 'INSERT INTO saas_leads(lead_type,name,school_name,school_slug,whatsapp,country,system_type,email,created_at) VALUES(?,?,?,?,?,?,?,?,?)', args: ['demo', leadName, 'Live Demo', 'demo', waCheck.value, ctry, sysUsed, '', new Date().toISOString()] }).catch(() => {});
        if (sendOwnerEmail) sendOwnerEmail(`🧪 New 1-Hour Live Demo Lead: ${leadName}`, `<p><b>Type:</b> 1-Hour Live Demo (${role})<br><b>Name:</b> ${leadName}<br><b>WhatsApp:</b> <b>${waCheck.value}</b><br><b>System:</b> ${sysUsed} (${ctry})</p>`).catch(() => {});
        sendWebPushToTargets("role='SuperAdmin'", [], `🧪 New Demo Lead: ${leadName}`, `${waCheck.value} • ${sysUsed}`, '/').catch(() => {});
      }
      const { demoRow, demoDb, system_type } = await getOrCreateDemoSchool(true, reqSys), demoExpiresAt = Date.now() + (Number(cfg.demo_minutes) || 60) * 60 * 1000;
      if (role === 'Admin') { const a = (await demoDb.execute('SELECT * FROM admins ORDER BY id ASC LIMIT 1')).rows[0]; return res.json({ token: await createSession({ role: 'Admin', school_id: demoRow.id, school_slug: 'demo', user_id: a.id, user_key: a.user, name: a.name || 'Demo Principal' }), role: 'Admin', name: a.name || 'Demo Principal', id: a.id, school: 'demo', system_type, demoExpiresAt }); }
      if (role === 'Teacher') { const tc = (await demoDb.execute('SELECT * FROM teachers ORDER BY id ASC LIMIT 1')).rows[0]; return res.json({ token: await createSession({ role: 'Teacher', school_id: demoRow.id, school_slug: 'demo', user_id: tc.id, user_key: tc.email, name: tc.name }), role: 'Teacher', name: tc.name, id: tc.id, school: 'demo', system_type, demoExpiresAt }); }
      const st = (await demoDb.execute('SELECT * FROM students WHERE portalLocked=0 ORDER BY id ASC LIMIT 1')).rows[0];
      return res.json({ token: await createSession({ role: 'Parent', school_id: demoRow.id, school_slug: 'demo', user_key: st.cnic, name: st.parent_name || st.name }), role: 'Parent', name: st.parent_name || st.name, school: 'demo', system_type, demoExpiresAt });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/test-default-portal', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const system_type = String(req.body?.system_type || 'PK_BOARDS'), role = ['Admin', 'Teacher', 'Parent'].includes(req.body?.role) ? req.body.role : 'Admin', defRow = (await masterDb.execute('SELECT * FROM super_schools ORDER BY id ASC LIMIT 1')).rows[0];
      if (!defRow) return res.status(404).json({ error: 'Default school not found' });
      const defDb = await getSchoolClient(defRow), todayStr = new Date().toISOString().slice(0, 10), tpl = SYSTEM_TEMPLATES[system_type] || SYSTEM_TEMPLATES.PK_BOARDS;
      await applyTemplateToSchoolDb(defDb, system_type, '');
      await masterDb.execute({ sql: 'UPDATE super_schools SET country=?, system_type=?, currency=? WHERE id=?', args: [tpl.country, system_type, tpl.currency, defRow.id] }).catch(() => {});
      if (role === 'Admin') { const a = (await defDb.execute('SELECT * FROM admins ORDER BY id ASC LIMIT 1')).rows[0]; return res.json({ token: await createSession({ role: 'Admin', school_id: defRow.id, school_slug: defRow.slug, user_id: a.id, user_key: a.user, name: a.name || 'Admin' }), role: 'Admin', name: a.name || 'Admin', id: a.id, school: defRow.slug }); }
      if (role === 'Teacher') { let tc = await defDb.execute('SELECT * FROM teachers WHERE active=1 ORDER BY id ASC LIMIT 1'); if (!tc.rows.length) { await defDb.execute({ sql: 'INSERT INTO teachers(name,email,phone,joining_date,pass,pass_enc,active) VALUES(?,?,?,?,?,?,1)', args: ['Test Teacher', 'testteacher', '03000000000', todayStr, bcrypt.hashSync('test123', 10), encPwd('test123')] }); tc = await defDb.execute('SELECT * FROM teachers WHERE active=1 ORDER BY id ASC LIMIT 1'); } return res.json({ token: await createSession({ role: 'Teacher', school_id: defRow.id, school_slug: defRow.slug, user_id: tc.rows[0].id, user_key: tc.rows[0].email, name: tc.rows[0].name }), role: 'Teacher', name: tc.rows[0].name, id: tc.rows[0].id, school: defRow.slug }); }
      let st = await defDb.execute('SELECT * FROM students WHERE portalLocked=0 ORDER BY id ASC LIMIT 1'); if (!st.rows.length) { await defDb.execute({ sql: 'INSERT INTO students(name,class,roll,cnic,parent_name,phone,joining_date,feePaid,portalLocked) VALUES(?,?,?,?,?,?,?,1,0)', args: ['Test Student', tpl.classes[0] || '1', '101', '1000000000001', 'Test Parent', '03000000000', todayStr] }); st = await defDb.execute('SELECT * FROM students WHERE portalLocked=0 ORDER BY id ASC LIMIT 1'); }
      return res.json({ token: await createSession({ role: 'Parent', school_id: defRow.id, school_slug: defRow.slug, user_key: st.rows[0].cnic, name: st.rows[0].parent_name || st.rows[0].name }), role: 'Parent', name: st.rows[0].parent_name || st.rows[0].name, school: defRow.slug });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/register-school', async (req, res) => {
    if (!(await checkRateLimit(getClientIp(req)))) return res.status(429).json({ error: 'Too many requests. Wait 15 minutes.' });
    try {
      await ensureSaasMaster();
      const cfg = await getConfig(), { name, slug: rawSlug, system_type = 'PK_BOARDS', tier_id = '', phone, email, logo = '', proof_image = '', admin_name, admin_user, admin_pass, mode = 'direct_buy', billing_cycle = 'monthly', pay_method = '', trx_id = '', sales_code = '' } = req.body;
      if (mode === 'trial' && !cfg.free_trial_enabled) return res.status(403).json({ error: 'Free trial is disabled.' });
      if (!isSafeImageDataUrl(logo) || !isSafeImageDataUrl(proof_image)) return res.status(400).json({ error: 'Invalid image (PNG/JPG/WEBP under 3MB).' });
      const slug = String(rawSlug || name || '').trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
      if (!name || !slug || !admin_user || !admin_pass || String(admin_pass).length < 6) return res.status(400).json({ error: 'Fill School Name, Portal ID, Username & 6+ char Password!' });
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) return res.status(400).json({ error: 'Valid Customer / Admin Email is required!' });
      if (['default', 'demo', 'admin', 'api', 'superadmin'].includes(slug)) return res.status(400).json({ error: `Portal ID "${slug}" is reserved!` });
      const dupSchool = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE LOWER(slug)=LOWER(?)', args: [slug] }), dupPending = await masterDb.execute({ sql: "SELECT id FROM pending_signups WHERE LOWER(slug)=LOWER(?) AND status='pending'", args: [slug] });
      if (dupPending.rows.length) return res.status(400).json({ error: `Portal ID "${slug}" already has a pending request!` });
      let isResubscribe = false;
      if (dupSchool.rows.length) {
        const exSc = dupSchool.rows[0];
        if ((exSc.plan_status === 'unsubscribed' || exSc.status === 'locked') && mode === 'direct_buy') {
          let verifiedOwner = false;
          try { const sdb = await getSchoolClient(exSc), adm = (await sdb.execute({ sql: 'SELECT pass FROM admins WHERE LOWER(user)=LOWER(?) LIMIT 1', args: [admin_user.trim()] })).rows[0]; if (adm && bcrypt.compareSync(String(admin_pass), adm.pass)) verifiedOwner = true; } catch (e) {}
          if (!verifiedOwner) return res.status(400).json({ error: `Portal ID "${slug}" exists! Enter your existing Admin Username & Password to re-subscribe.` });
          isResubscribe = true;
        } else return res.status(400).json({ error: `Portal ID "${slug}" is already taken!` });
      }
      const ipCountry = String(req.headers['x-vercel-ip-country'] || req.headers['cf-ipcountry'] || '').trim().toUpperCase();
      if (cfg.strict_country_pricing !== false && ipCountry) {
        if (ipCountry !== 'PK' && ['PK_BOARDS', 'PK_OLEVELS'].includes(system_type)) {
          return res.status(403).json({ error: `Pakistan pricing (${system_type}) is restricted to Pakistan. Detected region: ${ipCountry}. Please select your country package or Global.` });
        }
        if (ipCountry !== 'IN' && system_type === 'IN_CBSE') {
          return res.status(403).json({ error: `India CBSE pricing is restricted to India. Detected region: ${ipCountry}. Please select your region or Global.` });
        }
      }
      const tpl = SYSTEM_TEMPLATES[system_type] || SYSTEM_TEMPLATES.PK_BOARDS, tr = resolveTierObj(cfg, system_type, tier_id), priceInfo = tr.tier, cycle = ['monthly', '6months', 'yearly', '5years'].includes(billing_cycle) ? billing_cycle : 'monthly';
      const setupFee = (!isResubscribe && mode === 'direct_buy') ? (Number(priceInfo?.setup_fee) || 0) : 0;
      const planAmount = calcPriceForCycle(priceInfo, cycle), serverAmount = planAmount + setupFee, currency = priceInfo?.currency || tpl.currency, tierMaxSt = Number(priceInfo?.max_students) || 0;
      const cleanSalesCode = String(sales_code || '').trim().toUpperCase();
      if (cleanSalesCode) {
        const spRow = (await masterDb.execute({ sql: "SELECT id FROM saas_sales_team WHERE UPPER(code)=UPPER(?) AND status='active' LIMIT 1", args: [cleanSalesCode] })).rows[0];
        if (!spRow) return res.status(400).json({ error: 'Invalid or inactive Sales Team Code! Leave blank if subscribing directly.' });
      }

      if (mode === 'direct_buy') {
        const cleanTrx = String(trx_id || '').trim(), pmLow = String(pay_method || '').toLowerCase(), isAutoGateway = pmLow.includes('polar') || pmLow.includes('paddle') || pmLow.includes('card');
        if (!isAutoGateway) { if (!cleanTrx) return res.status(400).json({ error: 'Enter Transaction ID / Reference!' }); if (!proof_image) return res.status(400).json({ error: 'Payment Screenshot is required!' }); }
        if (cleanTrx) {
          const [d1, d2] = await Promise.all([masterDb.execute({ sql: "SELECT id FROM pending_signups WHERE LOWER(trx_id)=LOWER(?) AND trx_id!=''", args: [cleanTrx] }), masterDb.execute({ sql: 'SELECT id FROM payment_requests WHERE LOWER(trx_id)=LOWER(?)', args: [cleanTrx] })]);
          if (d1.rows.length || d2.rows.length) return res.status(400).json({ error: 'Transaction ID already used!' });
        }
        const refCode = 'SF-' + crypto.randomBytes(3).toString('hex').toUpperCase(), passHash = bcrypt.hashSync(String(admin_pass), 10), passEnc = encPwd(String(admin_pass));
      await masterDb.execute({ sql: `INSERT INTO pending_signups(ref_code,sales_code,name,slug,system_type,tier_id,max_students,country,ip_country,currency,billing_cycle,amount,setup_fee,phone,email,logo,admin_name,admin_user,admin_pass_hash,admin_pass_enc,pay_method,trx_id,proof_image,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, args: [refCode, cleanSalesCode, name.trim(), slug, system_type, priceInfo?.id || '', tierMaxSt, tpl.country, ipCountry, currency, cycle, serverAmount, setupFee, (phone || '').trim(), (email || '').trim(), logo || '', (admin_name || 'Head Admin').trim(), admin_user.trim(), passHash, passEnc, pay_method || 'Manual Transfer', cleanTrx, proof_image || '', 'pending', new Date().toISOString()] });
        if (sendOwnerEmail) sendOwnerEmail(`💳 ${isResubscribe ? 'Re-Subscribe' : 'Pending Subscription'} (${refCode}): ${name.trim()}`, `<p>Ref: <b>${refCode}</b><br>School: <b>${name.trim()}</b> (${slug})<br>Plan: ${cycle} (${currency} ${serverAmount})<br>Method: ${pay_method}<br>Trx: <b>${cleanTrx || 'Auto'}</b></p>`).catch(() => {});
        sendWebPushToTargets("role='SuperAdmin'", [], `🆕 ${isResubscribe ? 'Re-Subscribe' : 'Approval Needed'}: ${name.trim()}`, `${cycle} • ${currency} ${serverAmount} (${pay_method})`, '/').catch(() => {});
        const matchedPay = (cfg.custom_payments || []).find(m => m.enabled && m.title === pay_method && m.checkout_url);
        let autoUrl = matchedPay?.checkout_url || '';
        if (!autoUrl && pmLow.includes('polar')) autoUrl = (cycle === 'yearly' ? priceInfo.polar_yearly_url : cycle === '6months' ? priceInfo.polar_6m_url : priceInfo.polar_url) || '';
        if (!autoUrl && pmLow.includes('paddle')) autoUrl = (cycle === 'yearly' ? priceInfo.paddle_yearly_url : cycle === '6months' ? priceInfo.paddle_6m_url : priceInfo.paddle_url) || '';
        return res.json({ ok: 1, pendingVerification: true, ref_code: refCode, slug, amount: serverAmount, currency, billing_cycle: cycle, admin_user: admin_user.trim(), admin_pass, portal_url: `${resolvePlatformUrl(req, cfg)}/?school=${encodeURIComponent(slug)}`, checkout_url: autoUrl });
      }

      const waTrial = normalizeWhatsapp(phone);
      if (!waTrial.ok) return res.status(400).json({ error: 'Valid WhatsApp / Phone number (with country code) is required for 24-Hour Free Trial!' });
      const dupTrialWa = await masterDb.execute({ sql: "SELECT id FROM saas_leads WHERE lead_type='trial' AND whatsapp=? LIMIT 1", args: [waTrial.value] }).catch(() => ({ rows: [] }));
      if (dupTrialWa.rows.length) return res.status(400).json({ error: 'A 24-Hour Trial already exists for this WhatsApp number! Contact +923360905180 for support.' });
      const dbInfo = await provisionTursoDatabase(slug), schoolDb = createClient({ url: dbInfo.db_url, authToken: dbInfo.db_token || undefined });
      await initSchool(schoolDb, name.trim()); await ensureSchoolSaasMeta(schoolDb);
      await schoolDb.execute({ sql: 'UPDATE admins SET user=?, name=?, pass=?, pass_enc=? WHERE user=?', args: [admin_user.trim(), (admin_name || 'Head Admin').trim(), bcrypt.hashSync(admin_pass, 10), encPwd(admin_pass), 'admin'] });
      await schoolDb.execute({ sql: 'UPDATE school SET logo=?, phone=?, email=? WHERE id=(SELECT id FROM school ORDER BY id ASC LIMIT 1)', args: [logo || '', waTrial.value, (email || '').trim()] });
      await applyTemplateToSchoolDb(schoolDb, system_type, name.trim(), { currency });
      const trialEndsAt = new Date(Date.now() + Math.max(1, Number(cfg.trial_hours) || 24) * 3600 * 1000).toISOString(), refCode = 'TR-' + crypto.randomBytes(3).toString('hex').toUpperCase();
      await masterDb.execute({ sql: `INSERT INTO super_schools(name,slug,ref_code,admin_user,admin_pass,db_name,db_url,db_token,status,phone,email,country,ip_country,system_type,currency,monthly_fee,plan_status,plan_cycle,trial_ends_at,next_due_date,apk_status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, args: [name.trim(), slug, refCode, `reg_${slug}_${Date.now()}`, 'n/a', dbInfo.db_name, dbInfo.db_url, dbInfo.db_token, 'active', waTrial.value, (email || '').trim(), tpl.country, ipCountry, system_type, currency, serverAmount, 'trial', 'monthly', trialEndsAt, trialEndsAt.slice(0, 10), 'none', new Date().toISOString()] });
      await masterDb.execute({ sql: 'INSERT INTO saas_leads(lead_type,name,school_name,school_slug,whatsapp,country,system_type,email,created_at) VALUES(?,?,?,?,?,?,?,?,?)', args: ['trial', (admin_name || 'Trial Admin').trim(), name.trim(), slug, waTrial.value, tpl.country, system_type, (email || '').trim(), new Date().toISOString()] }).catch(() => {});
      if (sendOwnerEmail) sendOwnerEmail(`⏳ New 24-Hour Trial Started: ${name.trim()} (${refCode})`, `<p><b>School:</b> ${name.trim()} (${slug})<br><b>Admin:</b> ${(admin_name || 'Head Admin').trim()}<br><b>WhatsApp:</b> <b>${waTrial.value}</b><br><b>Email:</b> ${(email || '-').trim()}<br><b>System:</b> ${system_type} (${tpl.country}) • IP: ${ipCountry || '-'}</p>`).catch(() => {});
      sendWebPushToTargets("role='SuperAdmin'", [], `⏳ New 24h Trial: ${name.trim()}`, `${waTrial.value} • ${system_type}`, '/').catch(() => {});
      const scRow = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE slug=?', args: [slug] })).rows[0], admRow = (await schoolDb.execute('SELECT id FROM admins LIMIT 1')).rows[0];
      res.json({ ok: 1, pendingVerification: false, token: await createSession({ role: 'Admin', school_id: scRow.id, school_slug: slug, user_id: admRow.id, user_key: admin_user.trim(), name: (admin_name || 'Head Admin').trim() }), role: 'Admin', name: (admin_name || 'Head Admin').trim(), id: admRow.id, school: slug, ref_code: refCode, plan_status: 'trial', trial_ends_at: trialEndsAt, portal_url: `${resolvePlatformUrl(req, cfg)}/?school=${encodeURIComponent(slug)}` });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/check-signup-status', async (req, res) => {
    const ip = getClientIp(req); if (!(await checkRateLimit(ip))) return res.status(429).json({ error: 'Too many attempts.' });
    try {
      await ensureSaasMaster();
      const { ref_or_slug, admin_pass } = req.body, key = String(ref_or_slug || '').trim();
      if (!key || !admin_pass) return res.status(400).json({ error: 'Reference/Portal ID & Password required' });
      const r = await masterDb.execute({ sql: 'SELECT * FROM pending_signups WHERE UPPER(ref_code)=UPPER(?) OR LOWER(slug)=LOWER(?) ORDER BY id DESC LIMIT 1', args: [key, key] });
      if (!r.rows.length) return res.status(404).json({ error: 'Record not found' });
      const ps = r.rows[0];
      if (!bcrypt.compareSync(String(admin_pass), ps.admin_pass_hash)) { await recordFailedLogin(ip); return res.status(401).json({ error: 'Invalid Password' }); }
      if (ps.status === 'rejected') return res.json({ status: 'rejected', ref_code: ps.ref_code });
      if (ps.status !== 'approved') return res.json({ status: 'pending', ref_code: ps.ref_code, slug: ps.slug, name: ps.name });
      const cfg = await getConfig(), portalBase = resolvePlatformUrl(req, cfg), sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [ps.approved_school_id] })).rows[0];
      let apkReady = false, loginToken = '', admId = 1, admName = ps.admin_name || 'Head Admin';
      if (sc) {
        const rel = await checkApkReleaseReady(sc.slug); if (rel) { apkReady = true; if (sc.apk_status !== 'ready') await masterDb.execute({ sql: "UPDATE super_schools SET apk_status='ready' WHERE id=?", args: [sc.id] }); }
        try { const sdb = await getSchoolClient(sc), adm = (await sdb.execute('SELECT id, user, name FROM admins ORDER BY id ASC LIMIT 1')).rows[0]; if (adm) { admId = adm.id; admName = adm.name || admName; loginToken = await createSession({ role: 'Admin', school_id: sc.id, school_slug: sc.slug, user_id: adm.id, user_key: adm.user, name: admName }); } } catch (e) {}
      }
      res.json({ status: 'approved', ref_code: ps.ref_code, slug: ps.slug, name: ps.name, admin_user: ps.admin_user, plan_cycle: ps.billing_cycle, token: loginToken, role: 'Admin', admin_name: admName, id: admId, school: ps.slug, portal_url: `${portalBase}/?school=${encodeURIComponent(ps.slug)}`, apk_url: `${portalBase}/api/apk/${encodeURIComponent(ps.slug)}`, apk_ready: apkReady, qr_url: `${portalBase}/api/saas/qr/${encodeURIComponent(ps.slug)}` });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.put('/api/saas/school-appearance', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const isDef = req.school?.slug === 'default';
      const { system_type, currency, id_label, login_key_type, attendance_mode, period_count, result_template, voucher_template, stamp_image, signature_image, pc_hub_look, exams, apply_curriculum, principal_name, principal_message } = req.body;
      if ((stamp_image !== undefined && !isSafeImageDataUrl(stamp_image)) || (signature_image !== undefined && !isSafeImageDataUrl(signature_image))) return res.status(400).json({ error: 'Invalid image (PNG/JPG/WEBP under 3MB)' });
      if (isDef && apply_curriculum && system_type && SYSTEM_TEMPLATES[system_type]) {
        const tpl = SYSTEM_TEMPLATES[system_type];
        await applyTemplateToSchoolDb(req.db, system_type, '', { currency, id_label, login_key_type, attendance_mode });
        if (req.sess.school_id) await masterDb.execute({ sql: 'UPDATE super_schools SET country=?, system_type=?, currency=? WHERE id=?', args: [tpl.country, system_type, currency || tpl.currency, req.sess.school_id] }).catch(() => {});
      } else {
        await req.db.execute({ sql: `UPDATE school SET currency=COALESCE(?,currency), id_label=COALESCE(?,id_label), login_key_type=COALESCE(?,login_key_type), attendance_mode=COALESCE(?,attendance_mode), period_count=COALESCE(?,period_count), result_template=COALESCE(?,result_template), voucher_template=COALESCE(?,voucher_template), stamp_image=COALESCE(?,stamp_image), signature_image=COALESCE(?,signature_image), pc_hub_look=COALESCE(?,pc_hub_look), exams=COALESCE(?,exams), principal_name=COALESCE(?,principal_name), principal_message=COALESCE(?,principal_message) WHERE id=(SELECT id FROM school ORDER BY id ASC LIMIT 1)`, args: [isDef ? (currency || null) : null, isDef ? (id_label || null) : null, isDef ? (login_key_type || null) : null, attendance_mode || null, period_count ? Number(period_count) : null, result_template || null, voucher_template || null, stamp_image !== undefined ? stamp_image : null, signature_image !== undefined ? signature_image : null, pc_hub_look || null, Array.isArray(exams) ? JSON.stringify(exams) : null, principal_name !== undefined ? String(principal_name).trim().slice(0, 80) : null, principal_message !== undefined ? String(principal_message).trim().slice(0, 320) : null] });
      }
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/school-billing-apk', auth(['Admin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const cfg = await getConfig(), sc = req.school, todayStr = new Date().toISOString().slice(0, 10);
      let apkStatus = sc.apk_status || 'none', apkUrl = '', qrUrl = `/api/saas/qr/${encodeURIComponent(sc.slug)}`;
      if (sc.plan_status === 'paid' || sc.slug === 'default' || apkStatus === 'building' || apkStatus === 'ready') { const rel = await checkApkReleaseReady(sc.slug); if (rel) { apkStatus = 'ready'; apkUrl = `/api/apk/${sc.slug}`; if (sc.apk_status !== 'ready') await masterDb.execute({ sql: "UPDATE super_schools SET apk_status='ready' WHERE id=?", args: [sc.id] }); } }
      const [reqs, officialPayments, defRow] = await Promise.all([masterDb.execute({ sql: 'SELECT id, billing_cycle, amount, currency, method, trx_id, status, created_at FROM payment_requests WHERE school_id=? ORDER BY id DESC LIMIT 20', args: [sc.id] }), masterDb.execute({ sql: "SELECT id, month, year, amount, paid_date, method, note, next_due_after, COALESCE(status,'active') AS status FROM school_payments WHERE school_id=? ORDER BY id DESC LIMIT 60", args: [sc.id] }), masterDb.execute('SELECT * FROM super_schools ORDER BY id ASC LIMIT 1')]);
      let brandLogo = ''; if (defRow.rows[0]) { try { brandLogo = (await (await getSchoolClient(defRow.rows[0])).execute('SELECT logo FROM school ORDER BY id ASC LIMIT 1')).rows[0]?.logo || ''; } catch (e) {} }
      const sysKey = sc.system_type || 'PK_BOARDS', filtered = filterMethodsForPrice(cfg, sysKey), tr = resolveTierObj(cfg, sysKey, '');
      const stCnt = Number((await req.db.execute('SELECT COUNT(*) c FROM students').catch(() => ({ rows: [{ c: 0 }] }))).rows[0]?.c || 0);
      const activePlans = officialPayments.rows.filter(p => (p.status || 'active') === 'active' && String(p.next_due_after || '') >= todayStr);
      res.json({ brandLogo, school: { id: sc.id, name: sc.name, slug: sc.slug, status: sc.status || 'active', ref_code: sc.ref_code || '', plan_status: sc.plan_status || 'active', plan_cycle: sc.plan_cycle || 'monthly', max_students: Number(sc.max_students) || 0, tier_name: sc.tier_name || '', student_count: stCnt, trial_ends_at: sc.trial_ends_at || '', next_due_date: sc.next_due_date || '', monthly_fee: sc.monthly_fee || filtered.priceInfo.price, currency: sc.currency || filtered.priceInfo.currency, country: sc.country || 'PK', system_type: sysKey }, apk: { status: apkStatus, downloadUrl: apkUrl, qrDownloadUrl: `${qrUrl}?download=1`, qrPreviewUrl: qrUrl }, pricing: filtered.priceInfo, tiers: tr.tiers, mode: filtered.mode, methods: filtered.methods, requests: reqs.rows, paidHistory: officialPayments.rows, activePlans });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/payment-submit', auth(['Admin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const cfg = await getConfig(), { method, trx_id, note, proof_image = '', billing_cycle = 'monthly', tier_id = '' } = req.body, cleanTrx = String(trx_id || '').trim(), pmLow = String(method || '').toLowerCase(), isAuto = pmLow.includes('polar') || pmLow.includes('paddle') || pmLow.includes('card');
      if (!isAuto && !cleanTrx) return res.status(400).json({ error: 'Transaction ID required!' });
      if (!isAuto && !proof_image) return res.status(400).json({ error: 'Transaction Screenshot is required!' });
      if (!isSafeImageDataUrl(proof_image)) return res.status(400).json({ error: 'Invalid screenshot (max 3MB)' });
      if (cleanTrx) {
        const [d1, d2] = await Promise.all([masterDb.execute({ sql: 'SELECT id FROM payment_requests WHERE LOWER(trx_id)=LOWER(?)', args: [cleanTrx] }), masterDb.execute({ sql: "SELECT id FROM pending_signups WHERE LOWER(trx_id)=LOWER(?) AND trx_id!=''", args: [cleanTrx] })]);
        if (d1.rows.length || d2.rows.length) return res.status(400).json({ error: 'Transaction ID already used!' });
      }
      const sc = req.school, tr = resolveTierObj(cfg, sc.system_type || 'PK_BOARDS', tier_id), priceInfo = tr.tier, cycle = ['monthly', '6months', 'yearly', '5years'].includes(billing_cycle) ? billing_cycle : 'monthly', serverAmt = calcPriceForCycle(priceInfo, cycle), tierMaxSt = Number(priceInfo?.max_students) || 0;
      await masterDb.execute({ sql: 'INSERT INTO payment_requests(school_id,school_name,school_slug,country,system_type,tier_id,max_students,billing_cycle,amount,currency,method,trx_id,proof_image,note,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)', args: [sc.id, sc.name, sc.slug, sc.country || 'PK', sc.system_type || 'PK_BOARDS', priceInfo?.id || '', tierMaxSt, cycle, serverAmt, priceInfo.currency || sc.currency || 'Rs.', method || 'Payment', cleanTrx, proof_image || '', String(note || '').trim(), 'pending', new Date().toISOString()] });
      if (sendOwnerEmail) sendOwnerEmail(`💳 Renewal Payment (${cycle}): ${sc.name}`, `<p>School: <b>${sc.name}</b><br>Plan: ${cycle}<br>Method: ${method}<br>Trx: <b>${cleanTrx}</b></p>`).catch(() => {});
      sendWebPushToTargets("role='SuperAdmin'", [], `💳 Renewal Approval: ${sc.name}`, `${cycle} • ${priceInfo.currency || sc.currency} ${serverAmt}`, '/').catch(() => {});
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
app.get('/api/saas/student-fee-summary/:sid', auth(['Admin', 'Parent']), async (req, res) => {
    try {
      const sid = Number(req.params.sid), nm = String(req.query.name || '').trim(), cls = String(req.query.class || '').replace(/^class\s*/i, '').trim();
      let st = sid > 0 ? (await req.db.execute({ sql: 'SELECT * FROM students WHERE id=?', args: [sid] })).rows[0] : null;
      if (!st && nm) {
        if (req.sess.role === 'Parent') st = (await req.db.execute({ sql: "SELECT * FROM students WHERE cnic=? AND LOWER(name)=LOWER(?) AND (?='' OR LOWER(class)=LOWER(?)) LIMIT 1", args: [String(req.sess.cnic), nm, cls, cls] })).rows[0];
        else st = (await req.db.execute({ sql: "SELECT * FROM students WHERE LOWER(name)=LOWER(?) AND (?='' OR LOWER(class)=LOWER(?)) LIMIT 1", args: [nm, cls, cls] })).rows[0];
      }
      if (!st) return res.status(404).json({ error: 'Student not found' });
      if (req.sess.role === 'Parent' && String(st.cnic) !== String(req.sess.cnic)) return res.status(403).json({ error: 'Unauthorized' });
      const rows = (await req.db.execute({ sql: 'SELECT * FROM fees WHERE student_id=? ORDER BY date ASC, id ASC', args: [st.id] })).rows;
      res.json({ student: st, fees: rows });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.get('/api/saas/teacher-salary-summary/:tid', auth(['Admin']), async (req, res) => {
    try {
      const tid = Number(req.params.tid), nm = String(req.query.name || '').trim();
      let tc = tid > 0 ? (await req.db.execute({ sql: 'SELECT id, name, email, phone FROM teachers WHERE id=?', args: [tid] })).rows[0] : null;
      if (!tc && nm) tc = (await req.db.execute({ sql: 'SELECT id, name, email, phone FROM teachers WHERE LOWER(name)=LOWER(?) LIMIT 1', args: [nm] })).rows[0];
      if (!tc) return res.status(404).json({ error: 'Teacher not found' });
      const rows = (await req.db.execute({ sql: 'SELECT * FROM salaries WHERE teacher_id=? ORDER BY date ASC, id ASC', args: [tc.id] })).rows;
      res.json({ teacher: tc, salaries: rows });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/download-history', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const rows = (await req.db.execute('SELECT * FROM download_history ORDER BY id DESC LIMIT 1000')).rows;
      res.json({ rows });
    } catch (e) { res.json({ rows: [] }); }
  });
  app.post('/api/saas/download-history', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const { file_name = 'file', folder_path = 'Downloads/', size_bytes = 0, source = 'Export', is_auto = false, device_type = '', date = '', time = '' } = req.body || {};
      const now = new Date();
      await req.db.execute({
        sql: 'INSERT INTO download_history(file_name,folder_path,size_bytes,source,is_auto,actor_name,device_type,date,time,created_at) VALUES(?,?,?,?,?,?,?,?,?,?)',
        args: [String(file_name).slice(0, 180), String(folder_path).slice(0, 180), Number(size_bytes) || 0, String(source).slice(0, 60), is_auto ? 1 : 0, String(req.sess.name || req.sess.user || 'Admin').slice(0, 80), String(device_type).slice(0, 40), String(date || now.toISOString().slice(0, 10)), String(time || now.toTimeString().slice(0, 8)), now.toISOString()]
      });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  function matchNotifLocalDate(rawDate, targetDate, tzMin) {
    const s = String(rawDate || '').trim();
    if (!targetDate) return true;
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s === targetDate;
    const ms = Date.parse(s.includes('T') ? (/(Z|[+-]\d{2}:?\d{2})$/i.test(s) ? s : s + 'Z') : s.replace(' ', 'T') + 'Z');
    if (isNaN(ms) || isNaN(tzMin)) return s.startsWith(targetDate);
    return new Date(ms - tzMin * 60000).toISOString().slice(0, 10) === targetDate;
  }
  app.get('/api/saas/notifications-paged', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const cfg = await getConfig(), offset = Math.max(0, parseInt(req.query.offset, 10) || 0), date = String(req.query.date || '').trim(), tz = Number(req.query.tz);
      const baseWhere = "message NOT LIKE '💬%' AND message NOT LIKE '%📷%' AND message NOT LIKE '%🎤%' AND message NOT LIKE '%Chat Message%' AND message NOT LIKE '%Voice Message%'";
      if (offset === 0 && !date) await req.db.execute(`UPDATE school SET notif_last_read_id=COALESCE((SELECT MAX(id) FROM notifications WHERE ${baseWhere}), notif_last_read_id) WHERE id=(SELECT id FROM school ORDER BY id ASC LIMIT 1)`).catch(() => {});
      if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
        const dMs = Date.parse(date + 'T12:00:00Z'), pDay = new Date(dMs - 86400000).toISOString().slice(0, 10), nDay = new Date(dMs + 86400000).toISOString().slice(0, 10);
        const all = (await req.db.execute({ sql: `SELECT * FROM notifications WHERE ${baseWhere} AND (date LIKE ? OR date LIKE ? OR date LIKE ?) ORDER BY id DESC LIMIT 1000`, args: [`${pDay}%`, `${date}%`, `${nDay}%`] })).rows;
        const matched = all.filter(r => matchNotifLocalDate(r.date, date, tz));
        return res.json({ rows: matched.slice(offset, offset + 40), retentionDays: cfg.log_retention_days || 30 });
      }
      const rows = (await req.db.execute({ sql: `SELECT * FROM notifications WHERE ${baseWhere} ORDER BY id DESC LIMIT 40 OFFSET ?`, args: [offset] })).rows;
      res.json({ rows, retentionDays: cfg.log_retention_days || 30 });
    } catch (e) { res.json({ rows: [], retentionDays: 30 }); }
  });
  app.get('/api/saas/notifications-export', auth(['Admin']), async (req, res) => {
    try {
      const date = String(req.query.date || '').trim(), q = String(req.query.q || '').trim().toLowerCase(), tz = Number(req.query.tz);
      let sql = "SELECT id, actor_name, message, date FROM notifications WHERE message NOT LIKE '💬%' AND message NOT LIKE '%📷%' AND message NOT LIKE '%🎤%' AND message NOT LIKE '%Chat Message%' AND message NOT LIKE '%Voice Message%'", args = [];
      if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
        const dMs = Date.parse(date + 'T12:00:00Z'), pDay = new Date(dMs - 86400000).toISOString().slice(0, 10), nDay = new Date(dMs + 86400000).toISOString().slice(0, 10);
        sql += ' AND (date LIKE ? OR date LIKE ? OR date LIKE ?)'; args.push(`${pDay}%`, `${date}%`, `${nDay}%`);
      }
      sql += ' ORDER BY id DESC LIMIT 5000';
      let rows = (await req.db.execute({ sql, args })).rows;
      if (date) rows = rows.filter(r => matchNotifLocalDate(r.date, date, tz));
      if (q) rows = rows.filter(r => `${r.actor_name} ${r.message} ${r.date}`.toLowerCase().includes(q));
      res.json({ rows });
    } catch (e) { res.json({ rows: [] }); }
  });

  async function activateAutoGatewayOrder(slug, refCode, cycle, methodLabel, orderId, paidAmt, req) {
    if (!refCode && !slug) return;
    const pend = await masterDb.execute({ sql: "SELECT * FROM pending_signups WHERE (ref_code=? OR LOWER(slug)=LOWER(?)) AND status='pending' LIMIT 1", args: [refCode, slug] });
    if (pend.rows.length) { await provisionApprovedPendingSignup(pend.rows[0], req); return; }
    const r = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE LOWER(slug)=LOWER(?)', args: [slug] });
   if (r.rows.length) {
      const sc = r.rows[0], todayStr = new Date().toISOString().slice(0, 10), nextDue = calcNextDueDate(sc.next_due_date, sc.plan_status, cycle), amt = paidAmt || sc.monthly_fee || 0;
      await masterDb.execute({ sql: "UPDATE super_schools SET status='active', plan_status='paid', plan_cycle=?, monthly_fee=?, last_paid_date=?, next_due_date=? WHERE id=?", args: [cycle, amt, todayStr, nextDue, sc.id] });
      await masterDb.execute({ sql: "INSERT INTO school_payments(school_id,school_name,month,year,amount,paid_date,method,note,next_due_after,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)", args: [sc.id, sc.name, cycleLabel(cycle), String(new Date().getFullYear()), amt, todayStr, methodLabel, `Order ${orderId || ''}`, nextDue, 'active', new Date().toISOString()] });
      await ensureApkIfMissingOnRenew(sc, req);
    }
  }

  function timingSafeEqStr(a, b) { const ba = Buffer.from(String(a || '')), bb = Buffer.from(String(b || '')); return ba.length > 0 && ba.length === bb.length && crypto.timingSafeEqual(ba, bb); }
  app.post('/api/saas/webhook/polar', async (req, res) => { try { await ensureSaasMaster(); const cfg = await getConfig(), secret = cfg.polar_webhook_secret || process.env.POLAR_WEBHOOK_SECRET; if (!secret) return res.status(403).json({ error: 'Polar webhook secret not configured' }); const sig = String(req.headers['webhook-signature'] || ''), id = String(req.headers['webhook-id'] || ''), ts = String(req.headers['webhook-timestamp'] || ''); if (!sig || !id || !ts) return res.status(401).json({ error: 'Missing Polar signature headers' }); const expected = crypto.createHmac('sha256', secret.startsWith('whsec_') ? Buffer.from(secret.slice(6), 'base64') : Buffer.from(secret)).update(`${id}.${ts}.${req.rawBody || JSON.stringify(req.body)}`).digest('base64'); const sigValid = sig.split(/\s+/).some(part => timingSafeEqStr(part.replace(/^v\d+,/, ''), expected)); if (!sigValid) return res.status(401).json({ error: 'Invalid Polar signature' }); const evt = req.body || {}; if (['order.paid', 'subscription.active', 'subscription.created'].includes(evt.type || '')) { const meta = evt.data?.metadata || evt.data?.customer?.metadata || {}; await activateAutoGatewayOrder(String(meta.school_slug || '').trim().toLowerCase(), String(meta.ref_code || '').trim().toUpperCase(), meta.billing_cycle || 'monthly', 'Polar.sh Card', evt.data?.id, evt.data?.amount ? (Number(evt.data.amount) / 100) : 0, req); } res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });
  app.post('/api/saas/webhook/paddle', async (req, res) => { try { await ensureSaasMaster(); const cfg = await getConfig(), secret = cfg.paddle_webhook_secret || process.env.PADDLE_WEBHOOK_SECRET; if (!secret) return res.status(403).json({ error: 'Paddle webhook secret not configured' }); const hdr = String(req.headers['paddle-signature'] || ''), parts = Object.fromEntries(hdr.split(';').map(x => x.trim().split('='))); if (!parts.ts || !parts.h1) return res.status(401).json({ error: 'Missing Paddle signature' }); const expected = crypto.createHmac('sha256', secret).update(`${parts.ts}:${req.rawBody || JSON.stringify(req.body)}`).digest('hex'); if (!timingSafeEqStr(parts.h1, expected)) return res.status(401).json({ error: 'Invalid Paddle signature' }); const evt = req.body || {}; if (['transaction.completed', 'subscription.activated', 'subscription.created'].includes(evt.event_type || '')) { const cd = evt.data?.custom_data || {}; await activateAutoGatewayOrder(String(cd.school_slug || '').trim().toLowerCase(), String(cd.ref_code || '').trim().toUpperCase(), cd.billing_cycle || 'monthly', 'Paddle Card/PayPal', evt.data?.id, 0, req); } res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });

  app.get('/api/saas/superadmin/overview', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const cfg = await getConfig();
      const schools = (await masterDb.execute('SELECT id, name, slug, ref_code, sales_code, status, phone, email, country, ip_country, last_ip_country, last_ip_seen_at, max_students, tier_name, over_limit_spotted, over_limit_count, system_type, currency, monthly_fee, plan_status, plan_cycle, trial_ends_at, next_due_date, last_paid_date, apk_status, parent_school_id, branch_name, hq_access_enabled, created_at FROM super_schools ORDER BY id ASC')).rows;
      const salesRows = (await masterDb.execute('SELECT code, name FROM saas_sales_team').catch(() => ({ rows: [] }))).rows;
      const salesNameMap = new Map(salesRows.map(x => [String(x.code || '').toUpperCase(), x.name]));
      const pendingSignups = (await masterDb.execute("SELECT id, ref_code, sales_code, name, slug, system_type, country, ip_country, currency, billing_cycle, amount, phone, email, logo, proof_image, admin_user, pay_method, trx_id, status, created_at FROM pending_signups WHERE status='pending' ORDER BY id DESC LIMIT 100")).rows.map(p => ({ ...p, sales_partner_name: salesNameMap.get(String(p.sales_code || '').toUpperCase()) || '' }));
      const renewalRequests = (await masterDb.execute("SELECT * FROM payment_requests WHERE status='pending' ORDER BY id DESC LIMIT 100")).rows;
      const getPkgCur = s => cfg.pricing?.[s.system_type]?.currency || (s.country === 'PK' ? 'Rs.' : s.currency) || 'Rs.';
      const schoolCurMap = new Map(schools.map(s => [Number(s.id), getPkgCur(s)]));
      const allPayments = (await masterDb.execute("SELECT *, COALESCE(status,'active') AS status FROM school_payments ORDER BY id DESC LIMIT 500")).rows.map(p => ({ ...p, currency: schoolCurMap.get(Number(p.school_id)) || 'Rs.' }));
      const payBySchool = {};
      for (const p of allPayments) { if (!payBySchool[p.school_id]) payBySchool[p.school_id] = []; payBySchool[p.school_id].push(p); }
      const enrichedSchools = await Promise.all(schools.map(async s => {
        let stC = Number(s.over_limit_count) || 0, spotted = Number(s.over_limit_spotted) || 0;
        if (s.slug !== 'demo' && s.slug !== 'default') {
          try {
            stC = Number((await (await getSchoolClient(s)).execute('SELECT COUNT(*) c FROM students')).rows[0]?.c || 0);
            if (Number(s.max_students) > 0 && stC > Number(s.max_students)) { spotted = 1; await masterDb.execute({ sql: 'UPDATE super_schools SET over_limit_spotted=1, over_limit_count=? WHERE id=?', args: [stC, s.id] }).catch(() => {}); }
            else if (spotted && (Number(s.max_students) === 0 || stC <= Number(s.max_students))) { spotted = 0; await masterDb.execute({ sql: 'UPDATE super_schools SET over_limit_spotted=0, over_limit_count=? WHERE id=?', args: [stC, s.id] }).catch(() => {}); }
          } catch (e) {}
        }
        const isTrial = s.plan_status === 'trial';
        const dExp = (!isTrial && s.next_due_date) ? daysDiffFromToday(s.next_due_date) : 9999;
        const expState = s.status === 'locked' ? 'locked' : (isTrial ? 'trial' : (s.next_due_date && dExp < 0 ? 'expired_grace' : (s.next_due_date && dExp <= 5 ? 'expiring_soon' : 'active')));
        const effCur = getPkgCur(s);
        if (s.currency !== effCur) await masterDb.execute({ sql: 'UPDATE super_schools SET currency=? WHERE id=?', args: [effCur, s.id] }).catch(() => {});
        return { ...s, currency: effCur, sales_partner_name: salesNameMap.get(String(s.sales_code || '').toUpperCase()) || '', student_count: stC, over_limit_spotted: spotted, days_to_expiry: dExp, expiry_state: expState, bought_plans: payBySchool[s.id] || [] };
      }));
      let demoStats = { students: 0, teachers: 0, records: 0, lastReset: await getKv('last_demo_reset_ts', '0') };
      const demoRow = enrichedSchools.find(s => s.slug === 'demo');
      if (demoRow) { try { const ddb = await getSchoolClient((await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [demoRow.id] })).rows[0]); const [sc, tc, rc] = await Promise.all([ddb.execute('SELECT COUNT(*) c FROM students'), ddb.execute('SELECT COUNT(*) c FROM teachers'), ddb.execute('SELECT COUNT(*) c FROM records')]); demoStats = { students: Number(sc.rows[0]?.c || 0), teachers: Number(tc.rows[0]?.c || 0), records: Number(rc.rows[0]?.c || 0), lastReset: demoStats.lastReset }; } catch (e) {} }
      const paidSchools = enrichedSchools.filter(s => s.slug !== 'demo' && s.slug !== 'default'), trialSchools = enrichedSchools.filter(s => s.plan_status === 'trial');
      const boards = Object.entries(SYSTEM_TEMPLATES).map(([k, v]) => ({ key: k, label: cfg.pricing[k]?.label || k, country: v.country, currency: cfg.pricing[k]?.currency || v.currency, id_label: v.id_label, weekend_days: v.weekend_days, classes: v.classes, exams: v.exams, grading: v.grading }));
      const leads = (await masterDb.execute('SELECT * FROM saas_leads ORDER BY id DESC LIMIT 250').catch(() => ({ rows: [] }))).rows;
      res.json({ pendingSignups, renewalRequests, paidSchools, trialSchools, allPayments, leads, demoRow, demoStats, boards, pricing: cfg.pricing });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/pending-signup/:id/approve', auth(['SuperAdmin']), async (req, res) => { try { await ensureSaasMaster(); const r = await masterDb.execute({ sql: "SELECT * FROM pending_signups WHERE id=? AND status='pending'", args: [req.params.id] }); if (!r.rows.length) return res.status(404).json({ error: 'Not found' }); const resInfo = await provisionApprovedPendingSignup(r.rows[0], req); res.json({ ok: 1, message: `✅ School Activated${resInfo.apkMsg}`, portal_url: resInfo.portalUrl }); } catch (e) { res.status(500).json({ error: e.message }); } });
  app.post('/api/saas/superadmin/pending-signup/:id/reject', auth(['SuperAdmin']), async (req, res) => { try { await masterDb.execute({ sql: "UPDATE pending_signups SET status='rejected', reviewed_at=? WHERE id=?", args: [new Date().toISOString(), req.params.id] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });

  app.get('/api/saas/superadmin/school/:id/full-record', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const cfg = await getConfig(), scRes = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [req.params.id] }); if (!scRes.rows.length) return res.status(404).json({ error: 'Not found' });
      const school = scRes.rows[0], sdb = await getSchoolClient(school); await ensureSchoolSaasMeta(sdb);
      const [admins, teachers, students, fees, payHistory, parentAccs] = await Promise.all([sdb.execute('SELECT id, user, name, status, pass_enc FROM admins'), sdb.execute('SELECT id, name, email, phone, joining_date, active, pass_enc FROM teachers ORDER BY name'), sdb.execute('SELECT id, name, class, roll, cnic, parent_name, phone, joining_date, feePaid, portalLocked FROM students ORDER BY class, name'), sdb.execute('SELECT * FROM fees ORDER BY id DESC LIMIT 100'), masterDb.execute({ sql: "SELECT *, COALESCE(status,'active') AS status FROM school_payments WHERE school_id=? ORDER BY id DESC", args: [school.id] }), sdb.execute('SELECT login_key, pass_enc, last_login_at, last_login_device FROM parent_accounts').catch(() => ({ rows: [] }))]);
      const paMap = new Map(parentAccs.rows.map(x => [String(x.login_key || '').trim().toLowerCase(), x]));
      res.json({ pricing: cfg.pricing, tiers: resolveTierObj(cfg, school.system_type || 'PK_BOARDS', school.tier_id || '').tiers, school: { id: school.id, name: school.name, slug: school.slug, ref_code: school.ref_code || '', status: school.status, phone: school.phone, email: school.email, country: school.country, ip_country: school.ip_country || '', last_ip_country: school.last_ip_country || '', max_students: Number(school.max_students) || 0, tier_id: school.tier_id || '', tier_name: school.tier_name || '', system_type: school.system_type, currency: school.currency, monthly_fee: school.monthly_fee, plan_status: school.plan_status, plan_cycle: school.plan_cycle, trial_ends_at: school.trial_ends_at, next_due_date: school.next_due_date, last_paid_date: school.last_paid_date, apk_status: school.apk_status }, admins: admins.rows.map(a => ({ ...a, pass_plain: decPwd(a.pass_enc) })), teachers: teachers.rows.map(t => ({ ...t, pass_plain: decPwd(t.pass_enc) })), students: students.rows.map(st => { const pr = paMap.get(String(st.cnic || '').trim().toLowerCase()); return { ...st, parent_pass_plain: pr ? decPwd(pr.pass_enc) : '', last_login_at: pr?.last_login_at || '', last_login_device: pr?.last_login_device || '' }; }), fees: fees.rows, billingHistory: payHistory.rows });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/demo-reset', auth(['SuperAdmin']), async (req, res) => { try { await resetDemoData((await getOrCreateDemoSchool(false)).demoDb); res.json({ ok: 1, message: 'Demo Reset!' }); } catch (e) { res.status(500).json({ error: e.message }); } });
  app.get('/api/saas/superadmin/config', auth(['SuperAdmin']), async (req, res) => { try { res.json(await getConfig()); } catch (e) { res.status(500).json({ error: e.message }); } });
  app.put('/api/saas/superadmin/config', auth(['SuperAdmin']), async (req, res) => {
    try {
      const pb = req.body?.promo_banner;
      if (pb && ((!isSafeImageDataUrl(pb.pc_image)) || (!isSafeImageDataUrl(pb.mobile_image)))) return res.status(400).json({ error: 'Invalid banner image (max 3MB PNG/JPG/WEBP)' });
      const prev = await getConfig(), updated = { ...prev, ...req.body };
      const allSc = (await masterDb.execute("SELECT id, system_type, tier_id, tier_name, max_students, db_url, db_token FROM super_schools WHERE slug NOT IN ('demo','default')")).rows;
      for (const [k, p] of Object.entries(updated.pricing || {})) {
        if (p?.currency) {
          await masterDb.execute({ sql: "UPDATE super_schools SET currency=? WHERE system_type=? AND COALESCE(currency,'')!=?", args: [p.currency, k, p.currency] }).catch(() => {});
        }
        const tiers = Array.isArray(p?.tiers) ? p.tiers : [];
        for (const s of allSc.filter(x => x.system_type === k && x.tier_id !== 'custom')) {
          const matchedTier = (s.tier_id && tiers.find(t => t.id === s.tier_id))
            || (s.tier_name && tiers.find(t => String(t.name || '').toLowerCase() === String(s.tier_name || '').toLowerCase()))
            || (!s.tier_id && !s.tier_name ? tiers[0] : null);
          if (matchedTier) {
            const newMax = Math.max(0, Number(matchedTier.max_students) || 0);
            let curStC = 0; try { curStC = Number((await (await getSchoolClient(s)).execute('SELECT COUNT(*) c FROM students')).rows[0]?.c || 0); } catch (e) {}
            const stillOver = (newMax > 0 && curStC > newMax) ? 1 : 0;
            await masterDb.execute({ sql: 'UPDATE super_schools SET max_students=?, tier_id=?, tier_name=?, over_limit_spotted=?, over_limit_count=? WHERE id=?', args: [newMax, matchedTier.id || '', matchedTier.name || '', stillOver, curStC, s.id] }).catch(() => {});
          }
        }
      }
      await saveConfig(updated);
      res.json({ ok: 1, config: updated });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/payments/:id/approve', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const r = await masterDb.execute({ sql: 'SELECT * FROM payment_requests WHERE id=?', args: [req.params.id] }); if (!r.rows.length) return res.status(404).json({ error: 'Not found' });
      const pr = r.rows[0], sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [pr.school_id] })).rows[0]; if (!sc) return res.status(404).json({ error: 'School not found' });
      const cfgPay = await getConfig(), todayStr = new Date().toISOString().slice(0, 10), cycle = pr.billing_cycle || 'monthly', nextDue = calcNextDueDate(sc.next_due_date, sc.plan_status, cycle);
      const trPay = pr.tier_id ? resolveTierObj(cfgPay, sc.system_type || 'PK_BOARDS', pr.tier_id) : null;
      const newMax = pr.tier_id ? ((pr.max_students !== undefined && pr.max_students !== null && String(pr.max_students) !== '') ? Number(pr.max_students) : Number(trPay?.tier?.max_students || 0)) : Number(sc.max_students || 0);
      const newTierId = pr.tier_id || sc.tier_id || '', newTierNm = trPay?.tier?.name || sc.tier_name || '';
      let curStC = 0; try { curStC = Number((await (await getSchoolClient(sc)).execute('SELECT COUNT(*) c FROM students')).rows[0]?.c || 0); } catch (e) {}
      const stillOver = (newMax > 0 && curStC > newMax) ? 1 : 0;
      await masterDb.execute({ sql: "UPDATE payment_requests SET status='approved', reviewed_at=? WHERE id=?", args: [new Date().toISOString(), pr.id] });
      await masterDb.execute({ sql: "UPDATE super_schools SET status='active', plan_status='paid', plan_cycle=?, monthly_fee=?, max_students=?, tier_id=?, tier_name=?, over_limit_spotted=?, over_limit_count=?, last_paid_date=?, next_due_date=? WHERE id=?", args: [cycle, pr.amount || sc.monthly_fee || 0, newMax, newTierId, newTierNm, stillOver, curStC, todayStr, nextDue, sc.id] });
      await masterDb.execute({ sql: "INSERT INTO school_payments(school_id,school_name,sales_code,month,year,amount,paid_date,method,note,next_due_after,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)", args: [sc.id, sc.name, sc.sales_code || '', cycleLabel(cycle), String(new Date().getFullYear()), pr.amount || sc.monthly_fee || 0, todayStr, pr.method, `Trx: ${pr.trx_id}`, nextDue, 'active', new Date().toISOString()] });
      sendWebPushToTargets("role='Admin' AND school_id=?", [sc.id], `✅ Plan Approved (${cycle})`, `Valid until ${nextDue}`, `/?school=${sc.slug}`).catch(() => {});
      const apkMsg = await ensureApkIfMissingOnRenew(sc, req);
      res.json({ ok: 1, message: `Approved (${cycle}) — Valid until ${nextDue}${apkMsg}` });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.post('/api/saas/superadmin/payments/:id/reject', auth(['SuperAdmin']), async (req, res) => { try { await masterDb.execute({ sql: "UPDATE payment_requests SET status='rejected', reviewed_at=? WHERE id=?", args: [new Date().toISOString(), req.params.id] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });
  app.post('/api/saas/superadmin/school/:id/build-apk', auth(['SuperAdmin']), async (req, res) => { try { const r = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [req.params.id] }); if (!r.rows.length) return res.status(404).json({ error: 'Not found' }); const info = await triggerGithubApkBuild(r.rows[0], req); res.json({ ok: 1, message: `APK Build started for "${r.rows[0].slug}" (${info.portalUrl})!` }); } catch (e) { res.status(500).json({ error: e.message }); } });
  app.post('/api/saas/superadmin/run-cleanup', auth(['SuperAdmin']), async (req, res) => { try { res.json(await runSaasMaintenance(true)); } catch (e) { res.status(500).json({ error: e.message }); } });
app.get('/api/saas/superadmin/sales-team', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const cfg = await getConfig();
      const [teamRes, wdAll] = await Promise.all([
        masterDb.execute('SELECT * FROM saas_sales_team ORDER BY id DESC'),
        masterDb.execute('SELECT * FROM saas_sales_withdrawals ORDER BY id DESC LIMIT 300').catch(() => ({ rows: [] }))
      ]);
      const partners = await Promise.all(teamRes.rows.map(async p => {
        const st = await buildSalesPartnerStats(p);
        return { ...st, pass_plain: decPwd(p.pass_enc) };
      }));
      res.json({ sales_commission_pct: Number(cfg.sales_commission_pct) || 20, sales_install_commission_pct: (cfg.sales_install_commission_pct !== undefined && cfg.sales_install_commission_pct !== null) ? Number(cfg.sales_install_commission_pct) : (Number(cfg.sales_commission_pct) || 20), partners, withdrawals: wdAll.rows });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.post('/api/saas/superadmin/sales-withdrawals/:id/approve', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const id = Number(req.params.id), { trx_id = '', proof_image = '', admin_note = '' } = req.body || {};
      if (!isSafeImageDataUrl(proof_image)) return res.status(400).json({ error: 'Invalid image (max 3MB)' });
      const w = (await masterDb.execute({ sql: 'SELECT * FROM saas_sales_withdrawals WHERE id=?', args: [id] })).rows[0];
      if (!w) return res.status(404).json({ error: 'Withdraw record not found' });
      await masterDb.execute({ sql: "UPDATE saas_sales_withdrawals SET status='approved', trx_id=?, proof_image=?, admin_note=?, reviewed_at=? WHERE id=?", args: [String(trx_id).trim(), proof_image || '', String(admin_note).trim(), new Date().toISOString(), id] });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.post('/api/saas/superadmin/sales-withdrawals/:id/reject', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      await masterDb.execute({ sql: "UPDATE saas_sales_withdrawals SET status='rejected', admin_note=?, reviewed_at=? WHERE id=?", args: [String(req.body?.admin_note || 'Declined').trim(), new Date().toISOString(), Number(req.params.id)] });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });  app.put('/api/saas/superadmin/sales-team/:id', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const id = Number(req.params.id), { status, commission_pct, install_commission_pct, code, note, payout_method, payout_account, payout_methods, new_pass } = req.body || {};
      const ex = (await masterDb.execute({ sql: 'SELECT * FROM saas_sales_team WHERE id=?', args: [id] })).rows[0];
      if (!ex) return res.status(404).json({ error: 'Partner not found' });
      const newStatus = status || ex.status, appAt = (newStatus === 'active' && !ex.approved_at) ? new Date().toISOString() : ex.approved_at;
      let pArr = parsePayoutMethods(ex), pMeth = ex.payout_method || '', pAcct = ex.payout_account || '';
      if (Array.isArray(payout_methods)) {
        pArr = payout_methods;
        const summ = summarizePayoutArr(pArr);
        pMeth = summ.payout_method; pAcct = summ.payout_account;
      } else if (payout_method !== undefined || payout_account !== undefined) {
        pMeth = payout_method !== undefined ? String(payout_method).trim() : pMeth;
        pAcct = payout_account !== undefined ? String(payout_account).trim() : pAcct;
      }
      const pHash = (new_pass && String(new_pass).length >= 6) ? bcrypt.hashSync(String(new_pass), 10) : (ex.pass_hash || '');
      const pEnc = (new_pass && String(new_pass).length >= 6) ? encPwd(String(new_pass)) : (ex.pass_enc || '');
      const nextComm = commission_pct !== undefined && commission_pct !== '' ? Math.max(0, Math.min(80, Number(commission_pct))) : ex.commission_pct;
      const nextInstComm = install_commission_pct !== undefined && install_commission_pct !== '' ? Math.max(0, Math.min(80, Number(install_commission_pct))) : (ex.install_commission_pct ?? nextComm);
      await masterDb.execute({ sql: 'UPDATE saas_sales_team SET status=?, commission_pct=?, install_commission_pct=?, code=?, note=?, payout_method=?, payout_account=?, payout_methods=?, pass_hash=?, pass_enc=?, approved_at=? WHERE id=?', args: [newStatus, nextComm, nextInstComm, code ? String(code).trim().toUpperCase() : ex.code, note !== undefined ? String(note).trim() : (ex.note || ''), pMeth, pAcct, JSON.stringify(pArr), pHash, pEnc, appAt || '', id] });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.delete('/api/saas/superadmin/sales-team/:id', auth(['SuperAdmin']), async (req, res) => {
    try { await ensureSaasMaster(); await masterDb.execute({ sql: 'DELETE FROM saas_sales_team WHERE id=?', args: [Number(req.params.id)] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.put('/api/saas/superadmin/sales-commission', auth(['SuperAdmin']), async (req, res) => {
    try {
      const cfg = await getConfig();
      cfg.sales_commission_pct = Math.max(0, Math.min(80, Number(req.body?.sales_commission_pct ?? cfg.sales_commission_pct ?? 20)));
      if (req.body?.sales_install_commission_pct !== undefined && req.body?.sales_install_commission_pct !== '') {
        cfg.sales_install_commission_pct = Math.max(0, Math.min(80, Number(req.body.sales_install_commission_pct)));
      }
      await saveConfig(cfg);
      res.json({ ok: 1, sales_commission_pct: cfg.sales_commission_pct, sales_install_commission_pct: cfg.sales_install_commission_pct ?? cfg.sales_commission_pct });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.get('/api/saas/superadmin/profit-loss', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const cfg = await getConfig();
      const year = String(req.query.year || new Date().getFullYear()).trim();
      const month = String(req.query.month || 'ALL').trim();
      const exactDate = /^\d{4}-\d{2}-\d{2}$/.test(String(req.query.date || '').trim()) ? String(req.query.date).trim() : '';
      const ymPrefix = exactDate || (month !== 'ALL' ? `${year}-${month.padStart(2, '0')}` : `${year}-`);
      const [schoolsRes, paysRes, wdsRes, teamRes, ledRes] = await Promise.all([
        masterDb.execute('SELECT id, name, slug, country, system_type, currency, status FROM super_schools'),
        masterDb.execute("SELECT * FROM school_payments WHERE COALESCE(status,'active')='active' ORDER BY id DESC"),
        masterDb.execute("SELECT * FROM saas_sales_withdrawals WHERE status='approved' ORDER BY id DESC"),
        masterDb.execute('SELECT code, commission_pct, install_commission_pct FROM saas_sales_team').catch(() => ({ rows: [] })),
        masterDb.execute('SELECT * FROM saas_super_ledger ORDER BY date DESC, id DESC LIMIT 500').catch(() => ({ rows: [] }))
      ]);
      const scMap = new Map(schoolsRes.rows.map(s => [Number(s.id), s]));
      const pctMap = new Map(teamRes.rows.map(t => [String(t.code || '').toUpperCase(), { pct: Number(t.commission_pct) || 20, inst: (t.install_commission_pct !== null && t.install_commission_pct !== undefined && t.install_commission_pct !== '') ? Number(t.install_commission_pct) : (Number(t.commission_pct) || 20) }]));
      const getScCur = s => (s && (cfg.pricing?.[s.system_type]?.currency || (s.country === 'PK' ? 'Rs.' : s.currency))) || 'Rs.';
      const activeDbs = schoolsRes.rows.filter(s => s.slug !== 'demo' && s.slug !== 'default' && s.status === 'active').length;
      const totalDbs = schoolsRes.rows.filter(s => s.slug !== 'demo' && s.slug !== 'default').length;
      const dbPerSchool = Number(cfg.db_cost_per_school) || 0, dbBase = Number(cfg.db_base_cost) || 0, dbCur = cfg.db_cost_currency || '$';
      const monthsMul = exactDate ? (1 / 30) : (month !== 'ALL' ? 1 : 12);
      const autoDbExpense = Math.round(((activeDbs * dbPerSchool) + dbBase) * monthsMul * 100) / 100;

      const addCur = (obj, c, v) => { const k = c || '$'; obj[k] = Math.round(((obj[k] || 0) + (Number(v) || 0)) * 100) / 100; };
      const schoolIncomeByCur = {}, customIncomeByCur = {}, totalIncomeByCur = {};
      const dbExpenseByCur = {}, salesCommPaidByCur = {}, salesCommEarnedByCur = {}, customExpenseByCur = {}, totalExpenseByCur = {}, netByCur = {};

      if (autoDbExpense > 0) addCur(dbExpenseByCur, dbCur, autoDbExpense);

      const schoolPayments = [];
      for (const py of paysRes.rows) {
        const sc = scMap.get(Number(py.school_id));
        if (!sc || sc.slug === 'demo' || sc.slug === 'default') continue;
        const dt = String(py.paid_date || py.created_at || '');
        if (!dt.startsWith(ymPrefix)) continue;
        const cur = getScCur(sc);
        addCur(schoolIncomeByCur, cur, py.amount);
        if (py.sales_code) {
          const pm = pctMap.get(String(py.sales_code).toUpperCase()) || { pct: Number(cfg.sales_commission_pct) || 20, inst: Number(cfg.sales_install_commission_pct ?? cfg.sales_commission_pct ?? 20) };
          const amt = Number(py.amount) || 0, inst = Math.min(amt, Number(py.install_fee) || 0), pl = Math.max(0, amt - inst);
          addCur(salesCommEarnedByCur, cur, (pl * (pm.pct / 100)) + (inst * (pm.inst / 100)));
        }
        schoolPayments.push({ ...py, currency: cur });
      }
      const commissionRows = [];
      for (const w of wdsRes.rows) {
        const dt = String(w.reviewed_at || w.created_at || '');
        if (!dt.startsWith(ymPrefix)) continue;
        addCur(salesCommPaidByCur, w.currency || '$', w.amount);
        commissionRows.push(w);
      }
      const ledgerRows = [];
      for (const l of ledRes.rows) {
        const dt = String(l.date || l.created_at || '');
        if (!dt.startsWith(ymPrefix)) continue;
        if (l.kind === 'collection') addCur(customIncomeByCur, l.currency || '$', l.amount);
        else addCur(customExpenseByCur, l.currency || '$', l.amount);
        ledgerRows.push(l);
      }
      const allCurs = new Set([...Object.keys(schoolIncomeByCur), ...Object.keys(customIncomeByCur), ...Object.keys(dbExpenseByCur), ...Object.keys(salesCommPaidByCur), ...Object.keys(salesCommEarnedByCur), ...Object.keys(customExpenseByCur)]);
      for (const c of allCurs) {
        const inc = (schoolIncomeByCur[c] || 0) + (customIncomeByCur[c] || 0);
        const commUsed = salesCommPaidByCur[c] || salesCommEarnedByCur[c] || 0;
        const exp = (dbExpenseByCur[c] || 0) + commUsed + (customExpenseByCur[c] || 0);
        totalIncomeByCur[c] = Math.round(inc * 100) / 100;
        totalExpenseByCur[c] = Math.round(exp * 100) / 100;
        netByCur[c] = Math.round((inc - exp) * 100) / 100;
      }
      res.json({
        year, month,
        dbConfig: { db_cost_per_school: dbPerSchool, db_base_cost: dbBase, db_cost_currency: dbCur, active_dbs: activeDbs, total_dbs: totalDbs, auto_db_expense: autoDbExpense },
        summary: { schoolIncomeByCur, customIncomeByCur, totalIncomeByCur, dbExpenseByCur, salesCommPaidByCur, salesCommEarnedByCur, customExpenseByCur, totalExpenseByCur, netByCur },
        ledgerRows, schoolPayments, commissionRows
      });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.post('/api/saas/superadmin/profit-loss', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const { kind = 'expense', title, category = 'General', currency = '$', amount, date, note = '' } = req.body || {};
      if (!title || !(Number(amount) > 0)) return res.status(400).json({ error: 'Title and valid amount required' });
      const dt = (date && /^\d{4}-\d{2}-\d{2}$/.test(String(date))) ? String(date) : new Date().toISOString().slice(0, 10);
      await masterDb.execute({ sql: 'INSERT INTO saas_super_ledger(kind,title,category,currency,amount,date,note,created_at) VALUES(?,?,?,?,?,?,?,?)', args: [kind === 'collection' ? 'collection' : 'expense', String(title).trim(), String(category).trim(), String(currency || '$').trim(), Number(amount), dt, String(note || '').trim(), new Date().toISOString()] });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.delete('/api/saas/superadmin/profit-loss/:id', auth(['SuperAdmin']), async (req, res) => {
    try { await ensureSaasMaster(); await masterDb.execute({ sql: 'DELETE FROM saas_super_ledger WHERE id=?', args: [Number(req.params.id)] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.put('/api/saas/superadmin/profit-loss/db-cost', auth(['SuperAdmin']), async (req, res) => {
    try {
      const cfg = await getConfig();
      cfg.db_cost_per_school = Math.max(0, Number(req.body?.db_cost_per_school) || 0);
      cfg.db_base_cost = Math.max(0, Number(req.body?.db_base_cost) || 0);
      cfg.db_cost_currency = String(req.body?.db_cost_currency || '$').trim() || '$';
      await saveConfig(cfg);
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.get('/api/saas/class-upgrade-requests', auth(['Admin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const [{ sys, allowed }, reqs] = await Promise.all([
        getAllowedClassesForSchool(req.db, req.school),
        masterDb.execute({ sql: 'SELECT * FROM saas_class_requests WHERE school_id=? ORDER BY id DESC LIMIT 30', args: [req.sess.school_id] })
      ]);
      res.json({ system_type: sys, allowed_classes: allowed, requests: reqs.rows });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/class-upgrade-requests', auth(['Admin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const classes = [...new Set(String(req.body?.requested_classes || '').split(',').map(x => x.trim()).filter(Boolean))];
      if (!classes.length) return res.status(400).json({ error: 'Select or enter at least 1 class to request!' });
      const sc = req.school, now = new Date().toISOString();
      await masterDb.execute({
        sql: `INSERT INTO saas_class_requests(school_id,school_name,school_slug,system_type,currency,requested_classes,admin_note,status,created_at) VALUES(?,?,?,?,?,?,?,'pending',?)`,
        args: [sc.id, sc.name, sc.slug, sc.system_type || 'PK_BOARDS', sc.currency || 'Rs.', classes.join(', '), String(req.body?.note || '').trim(), now]
      });
      if (sendOwnerEmail) sendOwnerEmail(`🏫 Class Upgrade Request: ${sc.name}`, `<p>School: <b>${sc.name}</b> (${sc.slug})<br>Requested Classes: <b>${classes.join(', ')}</b><br>Note: ${req.body?.note || '-'}</p>`).catch(() => {});
      sendWebPushToTargets("role='SuperAdmin'", [], `🏫 Class Upgrade: ${sc.name}`, `Requested: ${classes.join(', ')}`, '/').catch(() => {});
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/class-upgrade-requests/:id/pay', auth(['Admin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const id = Number(req.params.id), r = (await masterDb.execute({ sql: 'SELECT * FROM saas_class_requests WHERE id=? AND school_id=?', args: [id, req.sess.school_id] })).rows[0];
      if (!r || r.status !== 'quoted') return res.status(400).json({ error: 'No payment quote pending for this request' });
      const { pay_method = 'Transfer', trx_id = '', proof_image = '' } = req.body || {};
      if (!String(trx_id).trim() || !proof_image) return res.status(400).json({ error: 'Transaction ID & Payment Screenshot required!' });
      if (!isSafeImageDataUrl(proof_image)) return res.status(400).json({ error: 'Invalid screenshot (max 3MB)' });
      await masterDb.execute({ sql: "UPDATE saas_class_requests SET pay_method=?, trx_id=?, proof_image=?, status='paid_pending' WHERE id=?", args: [pay_method, String(trx_id).trim(), proof_image, id] });
      sendWebPushToTargets("role='SuperAdmin'", [], `💳 Class Upgrade Paid: ${r.school_name}`, `${r.currency} ${r.amount} • ${r.requested_classes}`, '/').catch(() => {});
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/superadmin/class-manager', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const [scRes, reqRes] = await Promise.all([
        masterDb.execute("SELECT id, name, slug, country, system_type, currency, status, db_url, db_token FROM super_schools WHERE slug!='demo' ORDER BY id ASC"),
        masterDb.execute('SELECT * FROM saas_class_requests ORDER BY id DESC LIMIT 120')
      ]);
      const schools = await Promise.all(scRes.rows.map(async s => {
        let classes = [], class_counts = {};
        try {
          const sdb = await getSchoolClient(s);
          classes = (await getAllowedClassesForSchool(sdb, s)).allowed;
          const cntRows = (await sdb.execute('SELECT class, COUNT(*) c FROM students GROUP BY class')).rows;
          cntRows.forEach(r => { class_counts[normCls(r.class)] = Number(r.c) || 0; });
        } catch (e) {}
        return { id: s.id, name: s.name, slug: s.slug, country: s.country, system_type: s.system_type, currency: s.currency, status: s.status, classes, class_counts };
      }));
      res.json({ schools, requests: reqRes.rows });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/classes/rename', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const { school_id, old_name, new_name } = req.body || {};
      const sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [Number(school_id)] })).rows[0];
      if (!sc) return res.status(404).json({ error: 'School not found' });
      await renameClassInSchoolDb(sc, old_name, new_name);
      res.json({ ok: 1, message: `✏️ Renamed "${normCls(old_name)}" → "${normCls(new_name)}" in ${sc.name}!` });
    } catch (e) { res.status(400).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/classes/delete', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const { school_id, class_name } = req.body || {};
      const sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [Number(school_id)] })).rows[0];
      if (!sc) return res.status(404).json({ error: 'School not found' });
      await applyClassesToSchoolDb(sc, [class_name], 'remove');
      sendWebPushToTargets("role='Admin' AND school_id=?", [sc.id], '🏫 Class Removed', `Class "${normCls(class_name)}" removed by SuperAdmin`, `/?school=${sc.slug}`).catch(() => {});
      res.json({ ok: 1, message: `🗑️ Deleted class "${normCls(class_name)}" from ${sc.name}!` });
    } catch (e) { res.status(400).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/classes/assign', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const { scope = 'selected', system_type = '', school_ids = [], classes = '', default_subjects = '', action = 'add' } = req.body || {};
      const classList = [...new Set(String(classes).split(',').map(x => x.trim()).filter(Boolean))];
      if (!classList.length) return res.status(400).json({ error: 'Enter at least 1 class name' });
      let targets = (await masterDb.execute("SELECT * FROM super_schools WHERE slug!='demo'")).rows;
      if (scope === 'country' && system_type) targets = targets.filter(s => s.system_type === system_type);
      else if (scope === 'selected') {
        const idSet = new Set((Array.isArray(school_ids) ? school_ids : []).map(Number));
        targets = targets.filter(s => idSet.has(Number(s.id)));
      }
      if (!targets.length) return res.status(400).json({ error: 'Select at least 1 target school' });
      let updated = 0;
      for (const sc of targets) {
        try {
          await applyClassesToSchoolDb(sc, classList, action === 'remove' ? 'remove' : 'add', default_subjects);
          sendWebPushToTargets("role='Admin' AND school_id=?", [sc.id], action === 'remove' ? '🏫 Class Updated' : '🎉 New Classes Unlocked!', `${classList.join(', ')}`, `/?school=${sc.slug}`).catch(() => {});
          updated++;
        } catch (e) {}
      }
      res.json({ ok: 1, updated, message: `✅ ${action === 'remove' ? 'Removed' : 'Added'} [${classList.join(', ')}] in ${updated} school(s)!` });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/class-requests/:id/decide', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const id = Number(req.params.id), reqRow = (await masterDb.execute({ sql: 'SELECT * FROM saas_class_requests WHERE id=?', args: [id] })).rows[0];
      if (!reqRow) return res.status(404).json({ error: 'Request not found' });
      const { decision, amount = 0, classes, note = '' } = req.body || {};
      const finalClasses = String(classes || reqRow.requested_classes || '').split(',').map(x => x.trim()).filter(Boolean);
      const sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [reqRow.school_id] })).rows[0];
      const now = new Date().toISOString();
      if (decision === 'reject') {
        await masterDb.execute({ sql: "UPDATE saas_class_requests SET status='rejected', superadmin_note=?, reviewed_at=? WHERE id=?", args: [String(note).trim(), now, id] });
        return res.json({ ok: 1, message: 'Request declined.' });
      }
      if (decision === 'quote') {
        const amt = Math.max(0, Number(amount) || 0);
        if (amt <= 0) return res.status(400).json({ error: 'Enter charges > 0 (or click Free Approve)' });
        await masterDb.execute({ sql: "UPDATE saas_class_requests SET pricing_type='paid', amount=?, requested_classes=?, superadmin_note=?, status='quoted', reviewed_at=? WHERE id=?", args: [amt, finalClasses.join(', '), String(note).trim(), now, id] });
        sendWebPushToTargets("role='Admin' AND school_id=?", [reqRow.school_id], '💳 Class Upgrade Quote Ready', `${reqRow.currency} ${amt} for [${finalClasses.join(', ')}] — Pay in Manage Classes`, `/?school=${reqRow.school_slug}`).catch(() => {});
        return res.json({ ok: 1, message: `Quote of ${reqRow.currency} ${amt} sent to school!` });
      }
      if (!sc) return res.status(404).json({ error: 'School not found' });
      await applyClassesToSchoolDb(sc, finalClasses, 'add');
      const finalAmt = decision === 'approve_free' ? 0 : (Number(amount) || Number(reqRow.amount) || 0);
      await masterDb.execute({ sql: "UPDATE saas_class_requests SET pricing_type=?, amount=?, requested_classes=?, superadmin_note=?, status='approved', reviewed_at=? WHERE id=?", args: [finalAmt > 0 ? 'paid' : 'free', finalAmt, finalClasses.join(', '), String(note).trim(), now, id] });
      if (finalAmt > 0) {
        await masterDb.execute({ sql: "INSERT INTO school_payments(school_id,school_name,sales_code,month,year,amount,paid_date,method,note,next_due_after,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)", args: [sc.id, sc.name, sc.sales_code || '', 'Class Upgrade', String(new Date().getFullYear()), finalAmt, now.slice(0, 10), reqRow.pay_method || 'SuperAdmin', `Classes: ${finalClasses.join(', ')}`, sc.next_due_date || '', 'active', now] });
      }
      sendWebPushToTargets("role='Admin' AND school_id=?", [sc.id], '🎉 New Classes Unlocked!', `${finalClasses.join(', ')} added to your portal!`, `/?school=${sc.slug}`).catch(() => {});
      res.json({ ok: 1, message: `✅ Unlocked [${finalClasses.join(', ')}] for ${sc.name}!` });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/hq/context', auth(['Admin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const originId = Number(req.sess.hq_origin_school_id || req.sess.school_id);
      const originSc = (await masterDb.execute({ sql: 'SELECT id, name, slug, branch_name, status, hq_access_enabled, currency FROM super_schools WHERE id=?', args: [originId] })).rows[0];
      if (!originSc || originSc.status === 'locked' || Number(originSc.hq_access_enabled) !== 1) return res.json({ enabled: false, branches: [] });
      const children = (await masterDb.execute({ sql: 'SELECT id, name, slug, branch_name, status, currency FROM super_schools WHERE parent_school_id=? ORDER BY id ASC', args: [originId] })).rows;
      if (!children.length) return res.json({ enabled: false, branches: [] });
      const branches = [
        { id: originSc.id, name: originSc.name, slug: originSc.slug, branch_name: originSc.branch_name || 'Main Campus', status: originSc.status, currency: originSc.currency, is_main: true },
        ...children.map(c => ({ id: c.id, name: c.name, slug: c.slug, branch_name: c.branch_name || c.name, status: c.status, currency: c.currency, is_main: false }))
      ];
      res.json({ enabled: true, origin_school_id: originId, current_school_id: Number(req.sess.school_id), branches });
    } catch (e) { res.json({ enabled: false, branches: [] }); }
  });

  app.post('/api/saas/hq/switch-branch', auth(['Admin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const originId = Number(req.sess.hq_origin_school_id || req.sess.school_id);
      const originSc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [originId] })).rows[0];
      if (!originSc || originSc.status === 'locked' || Number(originSc.hq_access_enabled) !== 1) return res.status(403).json({ error: 'Multi-Branch HQ access is disabled by SuperAdmin.' });
      const targetId = Number(req.body?.branch_id);
      const targetSc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [targetId] })).rows[0];
      if (!targetSc || (Number(targetSc.id) !== originId && Number(targetSc.parent_school_id) !== originId)) return res.status(403).json({ error: 'Branch not linked to this Main Campus.' });
      if (targetSc.status === 'locked') return res.status(403).json({ error: `Branch "${targetSc.branch_name || targetSc.name}" is currently LOCKED.` });
      const sdb = await getSchoolClient(targetSc);
      const adm = (await sdb.execute("SELECT id, user, name FROM admins WHERE COALESCE(status,'active')='active' ORDER BY id ASC LIMIT 1")).rows[0];
      const admId = adm?.id || 1, admUser = adm?.user || req.sess.user || 'admin';
      const newTok = await createSession({ role: 'Admin', school_id: targetSc.id, school_slug: targetSc.slug, user_id: admId, user_key: admUser, name: `${req.sess.name || 'HQ Admin'}` });
      await masterDb.execute({ sql: 'UPDATE sessions SET hq_origin_school_id=? WHERE token=?', args: [Number(targetSc.id) === originId ? 0 : originId, newTok] });
      res.json({ ok: 1, token: newTok, role: 'Admin', name: req.sess.name || adm?.name || 'Admin', id: admId, school: targetSc.slug, branch_name: targetSc.branch_name || targetSc.name });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/hq/finance-report', auth(['Admin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const originId = Number(req.sess.hq_origin_school_id || req.sess.school_id);
      const originSc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [originId] })).rows[0];
      if (!originSc || originSc.status === 'locked' || Number(originSc.hq_access_enabled) !== 1) return res.status(403).json({ error: 'Multi-Branch HQ access is disabled.' });
      const children = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE parent_school_id=? ORDER BY id ASC', args: [originId] })).rows;
      const month = String(req.query.month || MONTHS[new Date().getMonth()]).trim(), year = String(req.query.year || new Date().getFullYear()).trim(), todayStr = new Date().toISOString().slice(0, 10);
      const allBranches = [originSc, ...children];
      const branches = await Promise.all(allBranches.map(async sc => {
        try {
          const sdb = await getSchoolClient(sc);
          const [stR, tcR, attR, feR, salR, expR, colR] = await Promise.all([
            sdb.execute('SELECT COUNT(*) c FROM students').catch(() => ({ rows: [{ c: 0 }] })),
            sdb.execute('SELECT COUNT(*) c FROM teachers WHERE active=1').catch(() => ({ rows: [{ c: 0 }] })),
            sdb.execute({ sql: "SELECT COUNT(*) c FROM records WHERE type='attendance' AND date=?", args: [todayStr] }).catch(() => ({ rows: [{ c: 0 }] })),
            sdb.execute({ sql: 'SELECT amount FROM fees WHERE month=? AND CAST(year AS TEXT)=?', args: [month, year] }).catch(() => ({ rows: [] })),
            sdb.execute({ sql: 'SELECT amount FROM salaries WHERE month=? AND CAST(year AS TEXT)=?', args: [month, year] }).catch(() => ({ rows: [] })),
            sdb.execute({ sql: 'SELECT amount FROM school_expenses WHERE month=? AND CAST(year AS TEXT)=?', args: [month, year] }).catch(() => ({ rows: [] })),
            sdb.execute({ sql: 'SELECT amount FROM school_extra_collections WHERE month=? AND CAST(year AS TEXT)=?', args: [month, year] }).catch(() => ({ rows: [] }))
          ]);
          const fees = feR.rows.reduce((s, r) => s + (parseFloat(r.amount) || 0), 0);
          const extra = colR.rows.reduce((s, r) => s + (parseFloat(r.amount) || 0), 0);
          const salaries = salR.rows.reduce((s, r) => s + (parseFloat(r.amount) || 0), 0);
          const expenses = expR.rows.reduce((s, r) => s + (parseFloat(r.amount) || 0), 0);
          const totalIncome = fees + extra, totalExpense = salaries + expenses;
          return { id: sc.id, name: sc.name, slug: sc.slug, branch_name: sc.branch_name || (Number(sc.id) === originId ? 'Main Campus' : sc.name), is_main: Number(sc.id) === originId, status: sc.status, currency: sc.currency || 'Rs.', students: Number(stR.rows[0]?.c || 0), teachers: Number(tcR.rows[0]?.c || 0), att_today: Number(attR.rows[0]?.c || 0), fees, extra, totalIncome, salaries, expenses, totalExpense, netProfit: totalIncome - totalExpense };
        } catch (e) {
          return { id: sc.id, name: sc.name, slug: sc.slug, branch_name: sc.branch_name || sc.name, is_main: Number(sc.id) === originId, status: sc.status, currency: sc.currency || 'Rs.', students: 0, teachers: 0, att_today: 0, fees: 0, extra: 0, totalIncome: 0, salaries: 0, expenses: 0, totalExpense: 0, netProfit: 0 };
        }
      }));
      const totals = branches.reduce((a, b) => ({ students: a.students + b.students, teachers: a.teachers + b.teachers, fees: a.fees + b.fees, extra: a.extra + b.extra, totalIncome: a.totalIncome + b.totalIncome, salaries: a.salaries + b.salaries, expenses: a.expenses + b.expenses, totalExpense: a.totalExpense + b.totalExpense, netProfit: a.netProfit + b.netProfit }), { students: 0, teachers: 0, fees: 0, extra: 0, totalIncome: 0, salaries: 0, expenses: 0, totalExpense: 0, netProfit: 0 });
      res.json({ month, year, currency: originSc.currency || 'Rs.', branches, totals });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/superadmin/branches', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const [scRes, payRes] = await Promise.all([
        masterDb.execute("SELECT id, name, slug, country, system_type, currency, status, plan_status, plan_cycle, monthly_fee, next_due_date, last_paid_date, parent_school_id, branch_name, hq_access_enabled, db_url, db_token FROM super_schools WHERE slug NOT IN ('demo','default') ORDER BY id ASC"),
        masterDb.execute("SELECT school_id, amount FROM school_payments WHERE COALESCE(status,'active')='active'")
      ]);
      const paidMap = {}, planCntMap = {};
      for (const p of payRes.rows) {
        paidMap[p.school_id] = (paidMap[p.school_id] || 0) + (Number(p.amount) || 0);
        planCntMap[p.school_id] = (planCntMap[p.school_id] || 0) + 1;
      }
      const enriched = await Promise.all(scRes.rows.map(async s => {
        let student_count = 0;
        try { student_count = Number((await (await getSchoolClient(s)).execute('SELECT COUNT(*) c FROM students')).rows[0]?.c || 0); } catch (e) {}
        return { id: s.id, name: s.name, slug: s.slug, country: s.country || 'PK', system_type: s.system_type, currency: s.currency || 'Rs.', status: s.status, plan_status: s.plan_status, plan_cycle: s.plan_cycle, monthly_fee: Number(s.monthly_fee) || 0, next_due_date: s.next_due_date || '', last_paid_date: s.last_paid_date || '', parent_school_id: Number(s.parent_school_id) || 0, branch_name: s.branch_name || '', hq_access_enabled: Number(s.hq_access_enabled) || 0, student_count, saas_paid_total: Math.round((paidMap[s.id] || 0) * 100) / 100, bought_plans_count: planCntMap[s.id] || 0 };
      }));
      const childrenByParent = {};
      for (const s of enriched) if (s.parent_school_id > 0) { if (!childrenByParent[s.parent_school_id]) childrenByParent[s.parent_school_id] = []; childrenByParent[s.parent_school_id].push(s); }
      const networks = [], standalone = [];
      for (const s of enriched) {
        if (s.parent_school_id > 0) continue;
        const brs = childrenByParent[s.id] || [];
        if (brs.length > 0 || s.hq_access_enabled === 1) {
          const groupAll = [s, ...brs];
          const paidByCur = {};
          let totalStudents = 0, monthlyRecurring = 0, activeCount = 0;
          for (const g of groupAll) {
            totalStudents += g.student_count;
            monthlyRecurring += g.monthly_fee;
            if (g.status === 'active') activeCount++;
            paidByCur[g.currency] = Math.round(((paidByCur[g.currency] || 0) + g.saas_paid_total) * 100) / 100;
          }
          networks.push({ main: s, branches: brs, totals: { total_campuses: groupAll.length, total_students: totalStudents, active_count: activeCount, monthly_recurring: monthlyRecurring, paid_by_currency: paidByCur } });
        } else {
          standalone.push(s);
        }
      }
      res.json({ networks, standalone, allSchools: enriched });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/branches/update', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const { action, school_id, main_school_id, branch_name = '', hq_access_enabled } = req.body || {};
      const sid = Number(school_id), sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [sid] })).rows[0];
      if (!sc) return res.status(404).json({ error: 'School not found' });

      if (action === 'toggle_hq') {
        const val = hq_access_enabled ? 1 : 0;
        await masterDb.execute({ sql: 'UPDATE super_schools SET hq_access_enabled=? WHERE id=?', args: [val, sid] });
        if (!val) await masterDb.execute({ sql: 'DELETE FROM sessions WHERE hq_origin_school_id=?', args: [sid] }).catch(() => {});
        sendWebPushToTargets("role='Admin' AND school_id=?", [sid], val ? '🏢 HQ Branch Access Enabled!' : '🔒 HQ Branch Access Disabled', val ? 'You can now switch & view all linked branches!' : 'Multi-branch access turned off by SuperAdmin.', `/?school=${sc.slug}`).catch(() => {});
        return res.json({ ok: 1, message: val ? `✅ HQ Multi-Branch Access ON for ${sc.name}!` : `🔒 HQ Multi-Branch Access OFF for ${sc.name}!` });
      }
      if (action === 'link') {
        const mid = Number(main_school_id);
        if (!mid || mid === sid) return res.status(400).json({ error: 'Select a different Main Campus' });
        const hasOwnKids = (await masterDb.execute({ sql: 'SELECT COUNT(*) c FROM super_schools WHERE parent_school_id=?', args: [sid] })).rows[0]?.c || 0;
        if (Number(hasOwnKids) > 0) return res.status(400).json({ error: 'This school already has child branches! Unlink its branches first.' });
        const mainSc = (await masterDb.execute({ sql: 'SELECT id, name, parent_school_id FROM super_schools WHERE id=?', args: [mid] })).rows[0];
        if (!mainSc || Number(mainSc.parent_school_id) > 0) return res.status(400).json({ error: 'Target must be a Main Campus (not a sub-branch).' });
        await masterDb.execute({ sql: 'UPDATE super_schools SET parent_school_id=?, hq_access_enabled=0, branch_name=COALESCE(NULLIF(?,\'\'),branch_name,name) WHERE id=?', args: [mid, String(branch_name).trim(), sid] });
        return res.json({ ok: 1, message: `🔗 "${sc.name}" linked as Branch of "${mainSc.name}"!` });
      }
      if (action === 'unlink') {
        await masterDb.execute({ sql: 'UPDATE super_schools SET parent_school_id=0 WHERE id=?', args: [sid] });
        await masterDb.execute({ sql: 'DELETE FROM sessions WHERE school_id=? AND hq_origin_school_id>0', args: [sid] }).catch(() => {});
        return res.json({ ok: 1, message: `🔓 "${sc.name}" unlinked to Standalone School!` });
      }
      if (action === 'set_branch_name') {
        await masterDb.execute({ sql: 'UPDATE super_schools SET branch_name=? WHERE id=?', args: [String(branch_name).trim(), sid] });
        return res.json({ ok: 1, message: '✅ Branch label updated!' });
      }
      res.status(400).json({ error: 'Invalid action' });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/run-cleanup', auth(['SuperAdmin']), async (req, res) => { try { res.json(await runSaasMaintenance(true)); } catch (e) { res.status(500).json({ error: e.message }); } });
};
