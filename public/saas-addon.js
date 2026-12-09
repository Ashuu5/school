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
    platform_url: process.env.APP_BASE_URL || '', free_trial_enabled: false, trial_hours: 24, demo_minutes: 60, auto_lock_expired: true, trial_delete_after_days: 3, log_retention_days: 30,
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
      PK_BOARDS: { label: 'Pakistan (Matric / FSc Boards)', country: 'PK', currency: 'Rs.', price: 4000, six_month_price: 21000, yearly_price: 40000, checkout_mode: 'manual', allowed_methods: ['pk_ep', 'pk_bah'], polar_url: '', polar_6m_url: '', polar_yearly_url: '', paddle_url: '', paddle_6m_url: '', paddle_yearly_url: '' },
      PK_OLEVELS: { label: 'Pakistan / Global (Cambridge O & A Levels)', country: 'PK', currency: 'Rs.', price: 6000, six_month_price: 32000, yearly_price: 60000, checkout_mode: 'both', allowed_methods: [], polar_url: '', polar_6m_url: '', polar_yearly_url: '', paddle_url: '', paddle_6m_url: '', paddle_yearly_url: '' },
      US_K12: { label: 'USA (K-12 System)', country: 'US', currency: '$', price: 39, six_month_price: 210, yearly_price: 390, checkout_mode: 'both', allowed_methods: [], polar_url: '', polar_6m_url: '', polar_yearly_url: '', paddle_url: '', paddle_6m_url: '', paddle_yearly_url: '' },
      ME_INTL: { label: 'Middle East (UAE / KSA / Qatar)', country: 'ME', currency: 'AED', price: 149, six_month_price: 799, yearly_price: 1490, checkout_mode: 'both', allowed_methods: [], polar_url: '', polar_6m_url: '', polar_yearly_url: '', paddle_url: '', paddle_6m_url: '', paddle_yearly_url: '' },
      UK_GCSE: { label: 'United Kingdom (GCSE / A-Level)', country: 'UK', currency: '£', price: 35, six_month_price: 189, yearly_price: 350, checkout_mode: 'both', allowed_methods: [], polar_url: '', polar_6m_url: '', polar_yearly_url: '', paddle_url: '', paddle_6m_url: '', paddle_yearly_url: '' },
      IN_CBSE: { label: 'India (CBSE / ICSE)', country: 'IN', currency: '₹', price: 1999, six_month_price: 10999, yearly_price: 19990, checkout_mode: 'both', allowed_methods: [], polar_url: '', polar_6m_url: '', polar_yearly_url: '', paddle_url: '', paddle_6m_url: '', paddle_yearly_url: '' },
      CUSTOM: { label: 'Global / Custom Academy', country: 'INTL', currency: '$', price: 29, six_month_price: 159, yearly_price: 290, checkout_mode: 'both', allowed_methods: [], polar_url: '', polar_6m_url: '', polar_yearly_url: '', paddle_url: '', paddle_6m_url: '', paddle_yearly_url: '' }
    }
  };

  const SYSTEM_TEMPLATES = {
    PK_BOARDS: { country: 'PK', currency: 'Rs.', id_label: 'Parent CNIC', login_key_type: 'cnic', attendance_mode: 'daily', weekend_days: 'Sunday', classes: ['Playgroup', 'Nursery', 'Prep', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], exams: ['1st Term', '2nd Term', '3rd Term', 'Send-Up Exam', 'Annual Board Exam (9th-12th)', ...MONTHS.map(m => `${m} Test`)], grading: [{ min: 90, max: 100, grade: 'A+', color: '#16a34a' }, { min: 80, max: 89, grade: 'A', color: '#10b981' }, { min: 70, max: 79, grade: 'B', color: '#3b82f6' }, { min: 60, max: 69, grade: 'C', color: '#f59e0b' }, { min: 50, max: 59, grade: 'D', color: '#f97316' }, { min: 40, max: 49, grade: 'E', color: '#dc2626' }, { min: 0, max: 39, grade: 'F', color: '#991b1b' }], subjectsByClass: null },
    PK_OLEVELS: { country: 'PK', currency: 'Rs.', id_label: 'Parent CNIC / Family ID', login_key_type: 'family_id', attendance_mode: 'subject', weekend_days: 'Saturday,Sunday', classes: ['Pre-O', 'O-Level I', 'O-Level II', 'O-Level III', 'AS Level', 'A2 Level'], exams: ['1st Term', '2nd Term', 'Mid-Term Exam', 'Send-Up Exam', 'Mock Exam', 'CAIE O/A-Level Exam', ...MONTHS.map(m => `${m} Test`)], grading: [{ min: 90, max: 100, grade: 'A*', color: '#16a34a' }, { min: 80, max: 89, grade: 'A', color: '#10b981' }, { min: 70, max: 79, grade: 'B', color: '#3b82f6' }, { min: 60, max: 69, grade: 'C', color: '#f59e0b' }, { min: 50, max: 59, grade: 'D', color: '#f97316' }, { min: 40, max: 49, grade: 'E', color: '#dc2626' }, { min: 0, max: 39, grade: 'U', color: '#991b1b' }], subjectsByClass: { 'Pre-O': ['English', 'Mathematics', 'Urdu', 'Science', 'History', 'Geography', 'Islamiat', 'Computer'], 'O-Level I': ['English (1123)', 'Mathematics D (4024)', 'Urdu (3248)', 'Islamiat (2058)', 'Pak Studies (2059)', 'Physics (5054)', 'Chemistry (5070)', 'Biology (5090)', 'Computer Science (2210)', 'Accounting (7707)', 'Business Studies (7115)'], 'O-Level II': ['English (1123)', 'Mathematics D (4024)', 'Urdu (3248)', 'Islamiat (2058)', 'Pak Studies (2059)', 'Physics (5054)', 'Chemistry (5070)', 'Biology (5090)', 'Computer Science (2210)', 'Accounting (7707)', 'Business Studies (7115)', 'Economics (2281)'], 'O-Level III': ['English (1123)', 'Mathematics D (4024)', 'Physics (5054)', 'Chemistry (5070)', 'Biology (5090)', 'Computer Science (2210)', 'Accounting (7707)', 'Business Studies (7115)', 'Economics (2281)'], 'AS Level': ['General Paper', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Accounting', 'Business', 'Economics'], 'A2 Level': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Accounting', 'Business', 'Economics'] } },
    US_K12: { country: 'US', currency: '$', id_label: 'Parent Email / Family ID', login_key_type: 'email', attendance_mode: 'period', weekend_days: 'Saturday,Sunday', classes: ['Pre-K', 'Kindergarten', ...Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`)], exams: ['Quarter 1', 'Quarter 2', 'Mid-Term Exam', 'Quarter 3', 'Quarter 4', 'Final Exam', 'State Assessment', 'SAT / ACT / AP Exam (Grade 9-12)', ...MONTHS.map(m => `${m} Quiz`)], grading: [{ min: 93, max: 100, grade: 'A', color: '#16a34a' }, { min: 90, max: 92, grade: 'A-', color: '#10b981' }, { min: 87, max: 89, grade: 'B+', color: '#22c55e' }, { min: 83, max: 86, grade: 'B', color: '#3b82f6' }, { min: 80, max: 82, grade: 'B-', color: '#6366f1' }, { min: 70, max: 79, grade: 'C', color: '#f59e0b' }, { min: 60, max: 69, grade: 'D', color: '#f97316' }, { min: 0, max: 59, grade: 'F', color: '#dc2626' }], subjectsByClass: c => { if (['Pre-K', 'Kindergarten'].includes(c)) return ['English Language Arts', 'Basic Math', 'Science Exploration', 'Art & Music', 'Physical Education']; const g = parseInt(String(c).replace(/\D/g, ''), 10) || 1; if (g <= 5) return ['English Language Arts', 'Mathematics', 'Science', 'Social Studies', 'Computer Science', 'Art', 'Physical Education']; if (g <= 8) return ['English Language Arts', 'Pre-Algebra / Math', 'Earth & Life Science', 'US History', 'World Geography', 'Computer Science', 'Physical Education']; return ['English', 'Algebra I / II', 'Geometry', 'Calculus', 'Biology', 'Chemistry', 'Physics', 'US History', 'World History', 'Computer Science', 'Spanish / Elective']; } },
    ME_INTL: { country: 'ME', currency: 'AED', id_label: 'Emirates ID / Iqama', login_key_type: 'national_id', attendance_mode: 'daily', weekend_days: 'Friday,Saturday', classes: ['KG 1', 'KG 2', ...Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`)], exams: ['Term 1 Exam', 'Term 2 Exam', 'Term 3 Exam', 'Mid-Term Assessment', 'Ministry Final Exam (Grade 1-12)', 'EmSAT National Exam (Grade 11-12)', ...MONTHS.map(m => `${m} Assessment`)], grading: [{ min: 90, max: 100, grade: 'A+', color: '#16a34a' }, { min: 80, max: 89, grade: 'A', color: '#10b981' }, { min: 70, max: 79, grade: 'B', color: '#3b82f6' }, { min: 60, max: 69, grade: 'C', color: '#f59e0b' }, { min: 50, max: 59, grade: 'D', color: '#f97316' }, { min: 0, max: 49, grade: 'F', color: '#dc2626' }], subjectsByClass: c => { if (['KG 1', 'KG 2'].includes(c)) return ['English', 'Arabic', 'Mathematics', 'Science', 'Islamic Studies', 'Art & Play']; const g = parseInt(String(c).replace(/\D/g, ''), 10) || 1; if (g <= 8) return ['English', 'Arabic', 'Islamic Education', 'Mathematics', 'Science', 'Social Studies', 'Moral Education', 'ICT']; return ['English', 'Arabic', 'Islamic Education', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Business Studies', 'Economics']; } },
    UK_GCSE: { country: 'UK', currency: '£', id_label: 'Parent Phone / UPN', login_key_type: 'phone', attendance_mode: 'period', weekend_days: 'Saturday,Sunday', classes: ['Reception', ...Array.from({ length: 13 }, (_, i) => `Year ${i + 1}`)], exams: ['Autumn Term', 'Spring Term', 'Summer Term', 'Half-Term Assessment', 'Mock Exam', 'SATs / GCSE (Year 10-11)', 'A-Level Exam (Year 12-13)', ...MONTHS.map(m => `${m} Test`)], grading: [{ min: 90, max: 100, grade: '9 (A*)', color: '#16a34a' }, { min: 80, max: 89, grade: '8 (A*)', color: '#10b981' }, { min: 70, max: 79, grade: '7 (A)', color: '#3b82f6' }, { min: 60, max: 69, grade: '6 (B)', color: '#6366f1' }, { min: 50, max: 59, grade: '5 (C+)', color: '#f59e0b' }, { min: 40, max: 49, grade: '4 (C)', color: '#f97316' }, { min: 0, max: 39, grade: 'U', color: '#dc2626' }], subjectsByClass: c => { const y = parseInt(String(c).replace(/\D/g, ''), 10) || 0; if (y <= 6) return ['English', 'Mathematics', 'Science', 'Computing', 'History', 'Geography', 'Art & Design', 'PE']; return ['English Literature', 'English Language', 'Mathematics', 'Biology', 'Chemistry', 'Physics', 'Computer Science', 'History', 'Geography', 'French / Spanish', 'Business']; } },
    IN_CBSE: { country: 'IN', currency: '₹', id_label: 'Parent Phone / Aadhaar', login_key_type: 'phone', attendance_mode: 'daily', weekend_days: 'Sunday', classes: ['Nursery', 'LKG', 'UKG', ...Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`)], exams: ['Periodic Test 1', 'Half-Yearly Exam', 'Periodic Test 2', 'Annual Exam', 'Pre-Board 1', 'Pre-Board 2', 'CBSE Board Exam (Class 10 & 12)', ...MONTHS.map(m => `${m} Test`)], grading: [{ min: 91, max: 100, grade: 'A1', color: '#16a34a' }, { min: 81, max: 90, grade: 'A2', color: '#10b981' }, { min: 71, max: 80, grade: 'B1', color: '#3b82f6' }, { min: 61, max: 70, grade: 'B2', color: '#6366f1' }, { min: 51, max: 60, grade: 'C1', color: '#f59e0b' }, { min: 41, max: 50, grade: 'C2', color: '#f97316' }, { min: 33, max: 40, grade: 'D', color: '#dc2626' }, { min: 0, max: 32, grade: 'E', color: '#991b1b' }], subjectsByClass: c => { if (['Nursery', 'LKG', 'UKG'].includes(c)) return ['English', 'Hindi', 'Maths', 'Rhymes & Drawing']; const g = parseInt(String(c).replace(/\D/g, ''), 10) || 1; if (g <= 5) return ['English', 'Hindi', 'Mathematics', 'EVS', 'Computer', 'GK']; if (g <= 10) return ['English', 'Hindi', 'Mathematics', 'Science', 'Social Science', 'Computer Applications', 'Sanskrit']; return ['English', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Accountancy', 'Business Studies', 'Economics']; } },
    CUSTOM: { country: 'INTL', currency: '$', id_label: 'Parent Family ID', login_key_type: 'family_id', attendance_mode: 'daily', weekend_days: 'Saturday,Sunday', classes: ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'], exams: ['Term 1', 'Term 2', 'Mid-Term', 'Final Exam', ...MONTHS.map(m => `${m} Test`)], grading: [{ min: 90, max: 100, grade: 'A+', color: '#16a34a' }, { min: 80, max: 89, grade: 'A', color: '#10b981' }, { min: 70, max: 79, grade: 'B', color: '#3b82f6' }, { min: 60, max: 69, grade: 'C', color: '#f59e0b' }, { min: 50, max: 59, grade: 'D', color: '#f97316' }, { min: 0, max: 49, grade: 'F', color: '#dc2626' }], subjectsByClass: () => ['English', 'Mathematics', 'Science', 'Social Studies', 'Computer'] }
  };

  function cycleMonths(c) { return c === 'yearly' ? 12 : (c === '6months' ? 6 : 1); }
  function addMonthsSafe(baseStr, months) { const [y, m, d] = String(baseStr).slice(0, 10).split('-').map(Number), dt = new Date(Date.UTC(y, (m - 1) + months, 1)), maxD = new Date(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth() + 1, 0)).getUTCDate(); dt.setUTCDate(Math.min(d || 1, maxD)); return dt.toISOString().slice(0, 10); }
  function calcNextDueDate(curDue, planStatus, cycle) { const todayStr = new Date().toISOString().slice(0, 10), cur = String(curDue || '').slice(0, 10), keep = (planStatus === 'paid' || planStatus === 'active') && cur && cur > todayStr; return addMonthsSafe(keep ? cur : todayStr, cycleMonths(cycle)); }
  function cycleLabel(c) { return c === 'yearly' ? '1-Year Plan' : (c === '6months' ? '6-Month Plan' : `${MONTHS[new Date().getMonth()]}`); }
  function calcPriceForCycle(pInfo, c) { const p = Number(pInfo?.price) || 4000; if (c === 'yearly') return Number(pInfo?.yearly_price) || p * 10; if (c === '6months') return Number(pInfo?.six_month_price) || Math.round(p * 5.2); return p; }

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
      `CREATE TABLE IF NOT EXISTS saas_push_subs(id INTEGER PRIMARY KEY AUTOINCREMENT, sub_key TEXT UNIQUE, role TEXT, school_id INTEGER, user_key TEXT, subscription TEXT, last_title TEXT, last_body TEXT, last_url TEXT, created_at TEXT)`
    ], 'write');
    for (const sql of [`ALTER TABLE super_schools ADD COLUMN country TEXT DEFAULT 'PK'`,`ALTER TABLE super_schools ADD COLUMN system_type TEXT DEFAULT 'PK_BOARDS'`,`ALTER TABLE super_schools ADD COLUMN currency TEXT DEFAULT 'Rs.'`,`ALTER TABLE super_schools ADD COLUMN plan_status TEXT DEFAULT 'active'`,`ALTER TABLE super_schools ADD COLUMN plan_cycle TEXT DEFAULT 'monthly'`,`ALTER TABLE super_schools ADD COLUMN trial_ends_at TEXT`,`ALTER TABLE super_schools ADD COLUMN apk_status TEXT DEFAULT 'none'`,`ALTER TABLE super_schools ADD COLUMN last_apk_build_at TEXT`,`ALTER TABLE super_schools ADD COLUMN ref_code TEXT`,`ALTER TABLE school_payments ADD COLUMN status TEXT DEFAULT 'active'`,`ALTER TABLE payment_requests ADD COLUMN billing_cycle TEXT DEFAULT 'monthly'`,`ALTER TABLE pending_signups ADD COLUMN proof_image TEXT`,`ALTER TABLE pending_signups ADD COLUMN admin_pass_enc TEXT`,`ALTER TABLE saas_support_chats ADD COLUMN visitor_key TEXT`,`ALTER TABLE saas_support_chats ADD COLUMN is_read INTEGER DEFAULT 0`]) { try { await masterDb.execute(sql); } catch (e) {} }
    saasInitDone = true;
  }

  const schoolMetaReady = new WeakSet();
  async function ensureSchoolSaasMeta(db) {
    if (schoolMetaReady.has(db)) return;
    for (const sql of [`ALTER TABLE school ADD COLUMN country TEXT DEFAULT 'PK'`,`ALTER TABLE school ADD COLUMN system_type TEXT DEFAULT 'PK_BOARDS'`,`ALTER TABLE school ADD COLUMN currency TEXT DEFAULT 'Rs.'`,`ALTER TABLE school ADD COLUMN id_label TEXT DEFAULT 'Parent CNIC'`,`ALTER TABLE school ADD COLUMN login_key_type TEXT DEFAULT 'cnic'`,`ALTER TABLE school ADD COLUMN attendance_mode TEXT DEFAULT 'daily'`,`ALTER TABLE school ADD COLUMN period_count INTEGER DEFAULT 8`,`ALTER TABLE school ADD COLUMN result_template TEXT DEFAULT 'classic-royal'`,`ALTER TABLE school ADD COLUMN voucher_template TEXT DEFAULT 'classic-official'`,`ALTER TABLE school ADD COLUMN stamp_image TEXT`,`ALTER TABLE school ADD COLUMN signature_image TEXT`,`ALTER TABLE school ADD COLUMN pc_hub_look TEXT DEFAULT 'real-glass'`,`ALTER TABLE school ADD COLUMN exams TEXT`,`ALTER TABLE school ADD COLUMN weekend_days TEXT DEFAULT 'Sunday'`,`ALTER TABLE admins ADD COLUMN pass_enc TEXT`,`ALTER TABLE teachers ADD COLUMN pass_enc TEXT`]) { try { await db.execute(sql); } catch (e) {} }
    await db.batch([
      `CREATE TABLE IF NOT EXISTS school_chats(id INTEGER PRIMARY KEY AUTOINCREMENT, room_type TEXT, parent_cnic TEXT, parent_name TEXT, teacher_id INTEGER, teacher_name TEXT, sender_role TEXT, sender_name TEXT, message TEXT, is_read INTEGER DEFAULT 0, created_at TEXT)`,
      `CREATE TABLE IF NOT EXISTS school_complaints(id INTEGER PRIMARY KEY AUTOINCREMENT, student_id INTEGER, student_name TEXT, student_class TEXT, student_roll TEXT, parent_cnic TEXT, parent_name TEXT, filed_by_role TEXT, filed_by_name TEXT, category TEXT, priority TEXT DEFAULT 'Normal', subject TEXT, description TEXT, status TEXT DEFAULT 'Open', response TEXT, responded_by TEXT, created_at TEXT, updated_at TEXT)`
    ], 'write');
    try { await db.execute('ALTER TABLE school_chats ADD COLUMN is_read INTEGER DEFAULT 0'); } catch (e) {}
    schoolMetaReady.add(db);
  }

  function normalizePaymentMethod(m) { if (Array.isArray(m.fields)) return m; const f = []; if (m.account_value) f.push({ label: m.account_label || 'Account', value: m.account_value }); if (m.extra_note) f.push({ label: 'Details', value: m.extra_note }); return { ...m, fields: f }; }
  async function getConfig() { await ensureSaasMaster(); const r = await masterDb.execute({ sql: "SELECT value FROM saas_config WHERE key='main'" }); if (!r.rows.length) return JSON.parse(JSON.stringify(DEFAULT_CONFIG)); try { const s = JSON.parse(r.rows[0].value || '{}'), mp = {}; for (const [k, d] of Object.entries(DEFAULT_CONFIG.pricing)) mp[k] = { ...d, ...(s.pricing?.[k] || {}) }; const rp = Array.isArray(s.custom_payments) ? s.custom_payments : DEFAULT_CONFIG.custom_payments; return { ...DEFAULT_CONFIG, ...s, custom_payments: rp.map(normalizePaymentMethod), pricing: mp }; } catch (e) { return JSON.parse(JSON.stringify(DEFAULT_CONFIG)); } }
  async function saveConfig(cfg) { await ensureSaasMaster(); await masterDb.execute({ sql: "INSERT OR REPLACE INTO saas_config(key,value) VALUES('main',?)", args: [JSON.stringify(cfg)] }); }
  async function getKv(k, fb = '') { await ensureSaasMaster(); const r = await masterDb.execute({ sql: 'SELECT value FROM saas_config WHERE key=?', args: [k] }); return r.rows.length ? r.rows[0].value : fb; }
  async function setKv(k, v) { await ensureSaasMaster(); await masterDb.execute({ sql: 'INSERT OR REPLACE INTO saas_config(key,value) VALUES(?,?)', args: [k, String(v)] }); }
  function isSafeImageDataUrl(img) { if (!img) return true; const s = String(img).trim(); return s.length <= 4 * 1024 * 1024 && /^data:image\/(png|jpe?g|webp|gif);base64,[a-zA-Z0-9+/=\s]+$/i.test(s); }

  function pad32(buf) { return buf.length >= 32 ? buf.slice(-32) : Buffer.concat([Buffer.alloc(32 - buf.length), buf]); }
  async function getVapidKeys() {
    const raw = await getKv('vapid_keys', ''); if (raw) { try { return JSON.parse(raw); } catch (e) {} }
    const { publicKey, privateKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' }), jwk = publicKey.export({ format: 'jwk' });
    const pubRaw = Buffer.concat([Buffer.from([0x04]), pad32(Buffer.from(jwk.x, 'base64url')), pad32(Buffer.from(jwk.y, 'base64url'))]);
    const keys = { publicKey: pubRaw.toString('base64url'), privatePem: privateKey.export({ type: 'pkcs8', format: 'pem' }) };
    await setKv('vapid_keys', JSON.stringify(keys)); return keys;
  }
  async function sendWebPushToTargets(whereSql, args, title, body, url = '/') {
    try {
      await ensureSaasMaster();
      const rows = (await masterDb.execute({ sql: `SELECT id, sub_key, subscription FROM saas_push_subs WHERE ${whereSql}`, args })).rows;
      if (!rows.length) return;
      const keys = await getVapidKeys();
      for (const r of rows) {
        try {
          await masterDb.execute({ sql: 'UPDATE saas_push_subs SET last_title=?, last_body=?, last_url=? WHERE id=?', args: [String(title).slice(0, 120), String(body).slice(0, 220), String(url || '/'), r.id] });
          const sub = JSON.parse(r.subscription || '{}'); if (!sub.endpoint) continue;
          const aud = new URL(sub.endpoint).origin, hdr = Buffer.from(JSON.stringify({ typ: 'JWT', alg: 'ES256' })).toString('base64url'), pld = Buffer.from(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 43200, sub: 'mailto:syedali55582@gmail.com' })).toString('base64url');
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
    const PK_DEFAULTS = ['Playgroup', 'Nursery', 'Prep', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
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
    if (!res.ok) throw new Error(`GitHub APK Trigger Failed (${res.status})`);
    await masterDb.execute({ sql: "UPDATE super_schools SET apk_status='building', last_apk_build_at=? WHERE id=?", args: [new Date().toISOString(), schoolRow.id] });
    return { portalUrl };
  }

  async function checkApkReleaseReady(slug) {
    const repo = process.env.GITHUB_APK_REPO || 'Ashuu5/schoolhub-apk-builder', headers = { 'User-Agent': 'SchoolHub-Server' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    try { const r = await fetch(`https://api.github.com/repos/${repo}/releases/tags/school-${encodeURIComponent(slug)}`, { headers }); if (!r.ok) return null; const d = await r.json(), a = (d.assets || []).find(x => String(x.name).endsWith('.apk')); if (a) return { ready: true, apkUrl: a.browser_download_url }; } catch (e) {}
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
      await masterDb.execute({ sql: "UPDATE super_schools SET name=?, phone=COALESCE(NULLIF(?,''),phone), email=COALESCE(NULLIF(?,''),email), ref_code=?, status='active', plan_status='paid', plan_cycle=?, monthly_fee=?, last_paid_date=?, next_due_date=? WHERE id=?", args: [ps.name, ps.phone || '', ps.email || '', ps.ref_code || existing.ref_code || '', cycle, ps.amount, todayStr, nextDue, existing.id] });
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
      await masterDb.execute({ sql: `INSERT INTO super_schools(name,slug,ref_code,admin_user,admin_pass,db_name,db_url,db_token,status,phone,email,country,system_type,currency,monthly_fee,plan_status,plan_cycle,trial_ends_at,last_paid_date,next_due_date,apk_status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, args: [ps.name, ps.slug, ps.ref_code || '', `reg_${ps.slug}_${Date.now()}`, 'n/a', dbInfo.db_name, dbInfo.db_url, dbInfo.db_token, 'active', ps.phone || '', ps.email || '', tpl.country, ps.system_type, ps.currency || tpl.currency, ps.amount, 'paid', cycle, '', todayStr, nextDue, 'none', new Date().toISOString()] });
      scRow = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE slug=?', args: [ps.slug] })).rows[0];
      try { await triggerGithubApkBuild(scRow, req); apkMsg = ' & APK Build started!'; } catch (err) { apkMsg = ` (${err.message})`; }
    }
    await masterDb.execute({ sql: "INSERT INTO school_payments(school_id,school_name,month,year,amount,paid_date,method,note,next_due_after,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)", args: [scRow.id, scRow.name, cycleLabel(cycle), String(new Date().getFullYear()), ps.amount, todayStr, ps.pay_method, `Ref: ${ps.ref_code} | Trx: ${ps.trx_id}`, scRow.next_due_date, 'active', new Date().toISOString()] });
    await masterDb.execute({ sql: "UPDATE pending_signups SET status='approved', reviewed_at=?, approved_school_id=? WHERE id=?", args: [new Date().toISOString(), scRow.id, ps.id] });
    return { scRow, apkMsg, portalUrl: `${resolvePlatformUrl(req, cfg)}/?school=${encodeURIComponent(scRow.slug)}` };
  }

  async function resetDemoData(demoDb) {
    await ensureSchoolSaasMeta(demoDb);
    const todayStr = new Date().toISOString().slice(0, 10);
    await demoDb.batch(['DELETE FROM students', 'DELETE FROM teachers', 'DELETE FROM records', 'DELETE FROM fees', 'DELETE FROM salaries', 'DELETE FROM teacher_attendance', 'DELETE FROM notifications', 'DELETE FROM school_messages', 'DELETE FROM school_documents', 'DELETE FROM school_chats', 'DELETE FROM school_complaints', 'DELETE FROM custom_subjects', 'DELETE FROM deleted_default_subjects', 'DELETE FROM renamed_default_subjects'], 'write');
    await demoDb.execute({ sql: 'UPDATE admins SET user=?, name=?, pass=?, pass_enc=? WHERE id=(SELECT id FROM admins ORDER BY id ASC LIMIT 1)', args: ['admin', 'Demo Principal', bcrypt.hashSync('demo123', 10), encPwd('demo123')] });
    await applyTemplateToSchoolDb(demoDb, 'PK_BOARDS', 'SchoolField Live Demo Academy');
    await demoDb.execute({ sql: 'INSERT INTO teachers(id,name,email,phone,joining_date,pass,pass_enc,active) VALUES(1,?,?,?,?,?,?,1)', args: ['Ayesha Khan (Demo)', 'teacher', '03001234567', todayStr, bcrypt.hashSync('demo123', 10), encPwd('demo123')] });
    await demoDb.execute({ sql: 'INSERT INTO students(id,name,class,roll,cnic,parent_name,phone,joining_date,feePaid,portalLocked) VALUES(1,?,?,?,?,?,?,?,1,0)', args: ['Zain Ali (Demo)', '5', '101', '3520112345671', 'Tariq Ali', '03009876543', todayStr] });
    await demoDb.execute({ sql: 'INSERT INTO students(id,name,class,roll,cnic,parent_name,phone,joining_date,feePaid,portalLocked) VALUES(2,?,?,?,?,?,?,?,0,0)', args: ['Hira Fatima (Demo)', '5', '102', '3520112345672', 'Salman Raza', '03011122334', todayStr] });
    await demoDb.execute({ sql: 'INSERT INTO fees(student_id,month,year,amount,date,received_by,class) VALUES(1,?,?,?,?,?,?)', args: [MONTHS[new Date().getMonth()], String(new Date().getFullYear()), '4500', todayStr, 'Demo Principal', '5'] });
    await demoDb.execute({ sql: 'INSERT INTO records(type,date,class,subject,student_id,student_name,teacher_id,data,updated_at) VALUES(?,?,?,?,1,?,1,?,?)', args: ['attendance', todayStr, '5', null, 'Zain Ali (Demo)', JSON.stringify({ status: 'Present' }), new Date().toISOString()] });
    await demoDb.execute({ sql: 'INSERT INTO records(type,date,class,subject,student_id,student_name,teacher_id,data,updated_at) VALUES(?,?,?,?,null,?,1,?,?)', args: ['diary', todayStr, '5', 'English', 'All', JSON.stringify({ text: 'Read Chapter 3 & complete exercise A.' }), new Date().toISOString()] });
    await demoDb.execute({ sql: 'INSERT INTO records(type,date,class,subject,student_id,student_name,teacher_id,data,updated_at) VALUES(?,?,?,?,1,?,1,?,?)', args: ['test', todayStr, '5', '1st Term', 'Zain Ali (Demo)', JSON.stringify({ testType: '1st Term', year: String(new Date().getFullYear()), remarks: 'Excellent!', marks: { English: { gained: 92, total: 100 }, Urdu: { gained: 85, total: 100 }, Maths: { gained: 96, total: 100 }, Science: { gained: 88, total: 100 } } }), new Date().toISOString()] });
    await demoDb.execute({ sql: "INSERT INTO school_messages(title,message,target,posted_by,created_at) VALUES('Welcome to Live Demo!','Try creating students, chatting, filing complaints & testing all 3 portals!','All','Demo Principal',?)", args: [new Date().toISOString()] });
    await demoDb.execute({ sql: `INSERT INTO school_chats(room_type,parent_cnic,parent_name,sender_role,sender_name,message,is_read,created_at) VALUES('admin_parent','3520112345671','Tariq Ali','Admin','Demo Principal','Welcome Tariq Ali! Feel free to message us anytime.',0,?)`, args: [new Date().toISOString()] });
    await setKv('last_demo_reset_ts', String(Date.now()));
  }

  async function getOrCreateDemoSchool(forceResetCheck = true) {
    await ensureSaasMaster();
    let r = await masterDb.execute({ sql: "SELECT * FROM super_schools WHERE slug='demo' LIMIT 1" }), created = false;
    if (!r.rows.length) {
      const dbInfo = await provisionTursoDatabase('demo'), ddb = createClient({ url: dbInfo.db_url, authToken: dbInfo.db_token || undefined });
      await initSchool(ddb, 'SchoolField Live Demo Academy');
      await masterDb.execute({ sql: "INSERT INTO super_schools(name,slug,admin_user,admin_pass,db_name,db_url,db_token,status,country,system_type,currency,plan_status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)", args: ['SchoolField Live Demo Academy', 'demo', `demo_sys_${Date.now()}`, 'n/a', dbInfo.db_name, dbInfo.db_url, dbInfo.db_token, 'active', 'PK', 'PK_BOARDS', 'Rs.', 'demo', new Date().toISOString()] });
      r = await masterDb.execute({ sql: "SELECT * FROM super_schools WHERE slug='demo' LIMIT 1" }); created = true;
    }
    const demoRow = r.rows[0], demoDb = await getSchoolClient(demoRow);
    if (created) await resetDemoData(demoDb);
    else if (forceResetCheck) {
      const lastReset = Number(await getKv('last_demo_reset_ts', '0'));
      const [stC, tcC, rcC] = await Promise.all([demoDb.execute('SELECT COUNT(*) c FROM students').catch(() => ({ rows: [{ c: 0 }] })), demoDb.execute('SELECT COUNT(*) c FROM teachers').catch(() => ({ rows: [{ c: 0 }] })), demoDb.execute('SELECT COUNT(*) c FROM records').catch(() => ({ rows: [{ c: 0 }] }))]);
      if (Date.now() - lastReset > 60 * 60 * 1000 || Number(stC.rows[0]?.c || 0) > 60 || Number(tcC.rows[0]?.c || 0) > 25 || Number(rcC.rows[0]?.c || 0) > 300) await resetDemoData(demoDb);
    }
    return { demoRow, demoDb };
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
      if ((s.plan_status === 'paid' || s.plan_status === 'unsubscribed') && s.next_due_date && s.next_due_date < todayStr && s.status !== 'locked' && (cfg.auto_lock_expired || s.plan_status === 'unsubscribed')) {
        await masterDb.execute({ sql: "UPDATE super_schools SET status='locked' WHERE id=?", args: [s.id] });
        await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role!='SuperAdmin'", args: [s.id] });
        summary.push(`Locked expired/unsubscribed: ${s.slug}`);
      }
      try { await (await getSchoolClient(s)).execute({ sql: 'DELETE FROM notifications WHERE date < ?', args: [new Date(Date.now() - Math.max(7, Number(cfg.log_retention_days) || 30) * 86400000).toISOString()] }); } catch (e) {}
    }
    return { ok: 1, summary };
  }

  app.get('/api/saas/apk-pending-alerts', async (req, res) => {
    try {
      await ensureSaasMaster();
      res.setHeader('Cache-Control', 'no-store');
      const slug = String(req.query.school || 'default').trim().toLowerCase(), role = String(req.query.role || '').trim(), userKey = String(req.query.user_key || '').trim();
      const sc = await resolveSchool({ query: { school: slug }, headers: req.headers });
      if (!sc || !role) return res.json({ alerts: [] });
      const sdb = await getSchoolClient(sc); await ensureSchoolSaasMeta(sdb);
      const alerts = [];
      if (role === 'Parent' && userKey) {
        const ch = (await sdb.execute({ sql: "SELECT id, sender_name, message, created_at FROM school_chats WHERE room_type='admin_parent' AND parent_cnic=? AND sender_role='Admin' AND is_read=0 ORDER BY id DESC LIMIT 3", args: [userKey] }).catch(() => ({ rows: [] }))).rows;
        ch.forEach(c => alerts.push({ id: `pc_${c.id}`, title: `💬 ${c.sender_name || 'School Admin'}`, body: c.message, url: `/?school=${sc.slug}` }));
      } else if (role === 'Teacher' && userKey) {
        const tc = (await sdb.execute({ sql: 'SELECT id FROM teachers WHERE id=? OR LOWER(email)=LOWER(?) LIMIT 1', args: [Number(userKey) || 0, userKey] }).catch(() => ({ rows: [] }))).rows[0];
        if (tc) {
          const ch = (await sdb.execute({ sql: "SELECT id, sender_name, message FROM school_chats WHERE room_type='admin_teacher' AND teacher_id=? AND sender_role='Admin' AND is_read=0 ORDER BY id DESC LIMIT 3", args: [tc.id] }).catch(() => ({ rows: [] }))).rows;
          ch.forEach(c => alerts.push({ id: `tc_${c.id}`, title: `💬 ${c.sender_name || 'School Admin'}`, body: c.message, url: `/?school=${sc.slug}` }));
        }
      } else if (role === 'Admin') {
        const [ch, sup] = await Promise.all([
          sdb.execute("SELECT id, sender_name, message FROM school_chats WHERE sender_role!='Admin' AND is_read=0 ORDER BY id DESC LIMIT 3").catch(() => ({ rows: [] })),
          masterDb.execute({ sql: "SELECT id, sender_name, message FROM saas_support_chats WHERE school_id=? AND sender_role='SuperAdmin' AND is_read=0 ORDER BY id DESC LIMIT 2", args: [sc.id] }).catch(() => ({ rows: [] }))
        ]);
        ch.rows.forEach(c => alerts.push({ id: `ac_${c.id}`, title: `💬 ${c.sender_name}`, body: c.message, url: `/?school=${sc.slug}` }));
        sup.rows.forEach(s => alerts.push({ id: `as_${s.id}`, title: '🤖 SchoolField Support', body: s.message, url: `/?school=${sc.slug}` }));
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
      const { kind, target = 'All', title = '', body = '', student_id, items = [] } = req.body, sid = Number(req.sess.school_id || 0), url = req.school?.slug ? `/?school=${req.school.slug}` : '/';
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
  app.get('/api/saas/push-latest', async (req, res) => { try { await ensureSaasMaster(); res.setHeader('Cache-Control', 'no-store'); const k = String(req.query.k || '').trim(); if (!k) return res.json({ title: 'SchoolField Notification', body: 'New message received.', url: '/' }); const r = (await masterDb.execute({ sql: 'SELECT last_title, last_body, last_url FROM saas_push_subs WHERE sub_key=? LIMIT 1', args: [k] })).rows[0]; res.json({ title: r?.last_title || 'SchoolField Notification', body: r?.last_body || 'Open portal to view update.', url: r?.last_url || '/' }); } catch (e) { res.json({ title: 'SchoolField Notification', body: 'New update received.', url: '/' }); } });
  app.get('/api/saas/push-sw.js', (req, res) => { res.setHeader('Content-Type', 'application/javascript'); res.setHeader('Cache-Control', 'no-store'); res.setHeader('Service-Worker-Allowed', '/api/saas/push/'); res.send(`self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));self.addEventListener('push',e=>{e.waitUntil((async()=>{let d={title:'SchoolField Alert',body:'New notification received!',url:'/'};try{if(e.data)d=e.data.json();else{const sub=await self.registration.pushManager.getSubscription();if(sub){const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(sub.endpoint));const k=Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,32);const r=await fetch('/api/saas/push-latest?k='+k+'&_t='+Date.now(),{cache:'no-store'});if(r.ok)d=await r.json();}}}catch(err){}await self.registration.showNotification(d.title||'SchoolField',{body:d.body||'',icon:'/icon-192.png',badge:'/icon-192.png',vibrate:[200,100,200],tag:'sf-push-'+Date.now(),renotify:true,data:{url:d.url||'/'}});})());});self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||'/';e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus'in c){try{c.navigate(u);}catch(er){}return c.focus();}}if(clients.openWindow)return clients.openWindow(u);}));});`); });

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
      const tid = Number(req.params.id), { month, year, amount } = req.body;
      if (!month || !year || !amount) return res.status(400).json({ error: 'Month, Year & Amount required' });
      const t = (await req.db.execute({ sql: 'SELECT id, name FROM teachers WHERE id=?', args: [tid] })).rows[0]; if (!t) return res.status(404).json({ error: 'Teacher not found' });
      const dt = new Date().toISOString().slice(0, 10), actor = req.sess.name || req.sess.user || 'Admin';
      await req.db.execute({ sql: 'INSERT INTO salaries(teacher_id,teacher_name,month,year,amount,date,paid_by) VALUES(?,?,?,?,?,?,?)', args: [t.id, t.name, String(month), String(year), String(amount), dt, actor] }).catch(async () => { await req.db.execute({ sql: 'INSERT INTO salaries(teacher_id,month,year,amount,date,paid_by) VALUES(?,?,?,?,?,?)', args: [t.id, String(month), String(year), String(amount), dt, actor] }); });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.post('/api/saas/admin-teacher/:id/attendance', auth(['Admin']), async (req, res) => {
    try {
      const tid = Number(req.params.id), { date, status = 'Present', note = '' } = req.body;
      if (!date) return res.status(400).json({ error: 'Date required' });
      const t = (await req.db.execute({ sql: 'SELECT id, name FROM teachers WHERE id=?', args: [tid] })).rows[0]; if (!t) return res.status(404).json({ error: 'Teacher not found' });
      await req.db.execute({ sql: 'DELETE FROM teacher_attendance WHERE teacher_id=? AND date=?', args: [tid, date] }).catch(() => {});
      await req.db.execute({ sql: 'INSERT INTO teacher_attendance(teacher_id,teacher_name,date,status,note) VALUES(?,?,?,?,?)', args: [t.id, t.name, date, status, String(note || '').trim()] }).catch(async () => { await req.db.execute({ sql: 'INSERT INTO teacher_attendance(teacher_id,date,status,note) VALUES(?,?,?,?)', args: [t.id, date, status, String(note || '').trim()] }); });
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.delete('/api/saas/admin-teacher/:id', auth(['Admin']), async (req, res) => { try { await req.db.execute({ sql: 'DELETE FROM teachers WHERE id=?', args: [Number(req.params.id)] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });

  app.use('/api/ping', async (req, res, next) => { try { await runSaasMaintenance(false); } catch (e) {} next(); });
  app.get('/api/saas/cron', async (req, res) => { const sec = process.env.CRON_SECRET; if (sec && req.headers.authorization !== `Bearer ${sec}` && req.query.secret !== sec) return res.status(401).json({ error: 'Unauthorized' }); try { res.json(await runSaasMaintenance(true)); } catch (e) { res.status(500).json({ error: e.message }); } });

  app.get('/api/saas/manifest.json', async (req, res) => {
    try { const slug = req.query.school ? String(req.query.school).trim().toLowerCase() : '', schoolRow = slug ? await resolveSchool({ query: { school: slug }, headers: req.headers }) : await resolveSchool(req), appName = schoolRow ? schoolRow.name : 'SchoolField Portal', startUrl = schoolRow && schoolRow.slug && schoolRow.slug !== 'default' ? `/?school=${encodeURIComponent(schoolRow.slug)}` : '/'; res.setHeader('Content-Type', 'application/manifest+json'); res.json({ name: appName, short_name: String(appName).slice(0, 14), start_url: startUrl, scope: '/', display: 'standalone', orientation: 'portrait', background_color: '#F7F1E3', theme_color: '#19472F', icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }] }); } catch (e) { res.status(500).json({ error: e.message }); }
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
        const row = (await sdb.execute('SELECT country, system_type, currency, id_label, login_key_type, attendance_mode, period_count, result_template, voucher_template, stamp_image, signature_image, pc_hub_look, exams, weekend_days FROM school ORDER BY id ASC LIMIT 1')).rows[0] || {};
        let exams = []; try { exams = JSON.parse(row.exams || '[]'); } catch (e) {}
        schoolMeta = { slug: schoolRow.slug, ref_code: schoolRow.ref_code || '', name: schoolRow.name, status: schoolRow.status, plan_status: schoolRow.plan_status || 'active', plan_cycle: schoolRow.plan_cycle || 'monthly', trial_ends_at: schoolRow.trial_ends_at || '', apk_status: schoolRow.apk_status || 'none', country: row.country || schoolRow.country || 'PK', system_type: row.system_type || schoolRow.system_type || 'PK_BOARDS', currency: row.currency || schoolRow.currency || 'Rs.', id_label: row.id_label || 'Parent CNIC', login_key_type: row.login_key_type || 'cnic', attendance_mode: row.attendance_mode || 'daily', period_count: Number(row.period_count) || 8, result_template: row.result_template || 'classic-royal', voucher_template: row.voucher_template || 'classic-official', stamp_image: row.stamp_image || '', signature_image: row.signature_image || '', pc_hub_look: row.pc_hub_look || 'real-glass', exams: exams.length ? exams : (SYSTEM_TEMPLATES[row.system_type || 'PK_BOARDS']?.exams || []), weekend_days: row.weekend_days || 'Sunday' };
      }
      const [mediaRows, activeCountRes] = await Promise.all([masterDb.execute('SELECT * FROM saas_media ORDER BY id DESC LIMIT 30').catch(() => ({ rows: [] })), masterDb.execute("SELECT COUNT(*) c FROM super_schools WHERE slug!='demo' AND status='active'").catch(() => ({ rows: [{ c: 1 }] }))]);
      res.json({ app_version: APP_VERSION, brandLogo, platform_url: resolvePlatformUrl(req, cfg), free_trial_enabled: !!cfg.free_trial_enabled, trial_hours: cfg.trial_hours || 24, demo_minutes: cfg.demo_minutes || 60, pricing: cfg.pricing, activeSchoolsCount: Number(activeCountRes.rows[0]?.c || 1), media: mediaRows.rows, templates: Object.fromEntries(Object.entries(SYSTEM_TEMPLATES).map(([k, v]) => [k, { country: v.country, currency: v.currency, id_label: v.id_label, login_key_type: v.login_key_type, attendance_mode: v.attendance_mode, classes: v.classes, exams: v.exams, grading: v.grading }])), schoolMeta });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/checkout-methods', async (req, res) => { try { const cfg = await getConfig(); res.json(filterMethodsForPrice(cfg, String(req.query.system_type || 'PK_BOARDS'))); } catch (e) { res.status(500).json({ error: e.message }); } });

  app.get('/api/saas/admin-quick-search', auth(['Admin']), async (req, res) => {
    try { const q = String(req.query.q || '').trim().toLowerCase(), showAll = req.query.all === '1', [stRes, tcRes] = await Promise.all([req.db.execute('SELECT id, name, parent_name, class, roll, cnic, phone, joining_date, feePaid, portalLocked FROM students ORDER BY class, name'), req.db.execute('SELECT id, name, email, phone, joining_date, active FROM teachers ORDER BY name')]); const stF = q ? stRes.rows.filter(s => `${s.name} ${s.parent_name} ${s.class} ${s.roll} ${s.cnic} ${s.phone}`.toLowerCase().includes(q)) : stRes.rows, tcF = q ? tcRes.rows.filter(t => `${t.name} ${t.email} ${t.phone}`.toLowerCase().includes(q)) : tcRes.rows; res.json({ students: showAll ? stF : stF.slice(0, 80), teachers: showAll ? tcF : tcF.slice(0, 40) }); } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/admin-analytics', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const todayStr = new Date().toISOString().slice(0, 10), curMonth = MONTHS[new Date().getMonth()], curYear = String(new Date().getFullYear());
      const [studentsRes, teachersRes, attRes, feesRes, salRes, compRes] = await Promise.all([req.db.execute('SELECT id, class, portalLocked FROM students'), req.db.execute('SELECT id FROM teachers WHERE active=1'), req.db.execute({ sql: "SELECT student_id, data FROM records WHERE type='attendance' AND date=?", args: [todayStr] }), req.db.execute({ sql: 'SELECT student_id, amount FROM fees WHERE month=? AND CAST(year AS TEXT)=?', args: [curMonth, curYear] }), req.db.execute({ sql: 'SELECT amount FROM salaries WHERE month=? AND CAST(year AS TEXT)=?', args: [curMonth, curYear] }), req.db.execute('SELECT status FROM school_complaints').catch(() => ({ rows: [] }))]);
      const classCounts = {}; let lockedCount = 0; studentsRes.rows.forEach(s => { classCounts[s.class] = (classCounts[s.class] || 0) + 1; if (s.portalLocked) lockedCount++; });
      const attMap = new Map(); attRes.rows.forEach(r => { try { const d = JSON.parse(r.data); if (!attMap.has(r.student_id)) attMap.set(r.student_id, d.status); } catch (e) {} });
      let pCount = 0, aCount = 0, lCount = 0; attMap.forEach(st => { if (st === 'Present') pCount++; else if (st === 'Absent') aCount++; else if (st === 'Leave') lCount++; });
      const paidIds = new Set(feesRes.rows.map(f => f.student_id));
      res.json({ totalStudents: studentsRes.rows.length, totalTeachers: teachersRes.rows.length, lockedCount, openComplaints: compRes.rows.filter(c => c.status !== 'Resolved').length, attendanceToday: { present: pCount, absent: aCount, leave: lCount, totalMarked: attMap.size }, feesMonth: { month: curMonth, year: curYear, totalCollected: feesRes.rows.reduce((s, f) => s + (parseFloat(f.amount) || 0), 0), paidStudents: paidIds.size, unpaidStudents: Math.max(0, studentsRes.rows.length - paidIds.size), salariesPaid: salRes.rows.reduce((s, x) => s + (parseFloat(x.amount) || 0), 0) }, classBreakdown: Object.entries(classCounts).map(([cls, count]) => ({ class: cls, count })) });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/portal-alerts', auth(['Admin', 'Teacher', 'Parent', 'SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const role = req.sess.role;
      if (role === 'SuperAdmin') {
        const [uRows, pend1, pend2] = await Promise.all([masterDb.execute("SELECT COUNT(*) c, MAX(id) m FROM saas_support_chats WHERE sender_role IN ('Admin','Visitor') AND is_read=0").catch(() => ({ rows: [{ c: 0, m: 0 }] })), masterDb.execute("SELECT COUNT(*) c, MAX(id) m FROM pending_signups WHERE status='pending'").catch(() => ({ rows: [{ c: 0, m: 0 }] })), masterDb.execute("SELECT COUNT(*) c, MAX(id) m FROM payment_requests WHERE status='pending'").catch(() => ({ rows: [{ c: 0, m: 0 }] }))]);
        const latest = Number(uRows.rows[0]?.m || 0), latestSignupId = Number(pend1.rows[0]?.m || 0), latestRenewalId = Number(pend2.rows[0]?.m || 0);
        let latestMsg = null, latestSignupText = '', latestRenewalText = '';
        if (latest) latestMsg = (await masterDb.execute({ sql: 'SELECT sender_name, school_name, message FROM saas_support_chats WHERE id=?', args: [latest] })).rows[0] || null;
        if (latestSignupId) { const ps = (await masterDb.execute({ sql: 'SELECT name, billing_cycle, currency, amount FROM pending_signups WHERE id=?', args: [latestSignupId] })).rows[0]; if (ps) latestSignupText = `${ps.name} (${ps.billing_cycle} • ${ps.currency} ${ps.amount})`; }
        if (latestRenewalId) { const pr = (await masterDb.execute({ sql: 'SELECT school_name, billing_cycle, currency, amount FROM payment_requests WHERE id=?', args: [latestRenewalId] })).rows[0]; if (pr) latestRenewalText = `${pr.school_name} (${pr.billing_cycle} • ${pr.currency} ${pr.amount})`; }
        const p1 = Number(pend1.rows[0]?.c || 0), p2 = Number(pend2.rows[0]?.c || 0);
        return res.json({ unreadSupport: Number(uRows.rows[0]?.c || 0), latestSupportId: latest, latestMsg, pendingSignupsCount: p1, pendingRenewalsCount: p2, pendingApprovals: p1 + p2, latestSignupId, latestSignupText, latestRenewalId, latestRenewalText });
      }
      await ensureSchoolSaasMeta(req.db);
      let unreadChats = 0, latestChatId = 0, latestCompId = 0, openCompCount = 0, unreadSupport = 0, latestSupportId = 0, latestBroadcastId = 0, latestAlertText = '', latestCompText = '';
      if (role === 'Admin') {
        const [c1, c2, s1] = await Promise.all([req.db.execute("SELECT COUNT(*) c, MAX(id) m FROM school_chats WHERE sender_role!='Admin' AND is_read=0").catch(() => ({ rows: [{ c: 0, m: 0 }] })), req.db.execute("SELECT MAX(id) m, SUM(CASE WHEN status!='Resolved' THEN 1 ELSE 0 END) o FROM school_complaints").catch(() => ({ rows: [{ m: 0, o: 0 }] })), masterDb.execute({ sql: "SELECT COUNT(*) c, MAX(id) m FROM saas_support_chats WHERE school_id=? AND sender_role!='Admin' AND is_read=0", args: [req.sess.school_id] }).catch(() => ({ rows: [{ c: 0, m: 0 }] }))]);
        unreadChats = Number(c1.rows[0]?.c || 0); latestChatId = Number(c1.rows[0]?.m || 0); latestCompId = Number(c2.rows[0]?.m || 0); openCompCount = Number(c2.rows[0]?.o || 0); unreadSupport = Number(s1.rows[0]?.c || 0); latestSupportId = Number(s1.rows[0]?.m || 0);
        if (latestChatId) { const lm = (await req.db.execute({ sql: 'SELECT sender_name, message FROM school_chats WHERE id=?', args: [latestChatId] })).rows[0]; if (lm) latestAlertText = `${lm.sender_name}: ${lm.message}`; }
        if (latestCompId) { const lc = (await req.db.execute({ sql: 'SELECT student_name, student_class, subject FROM school_complaints WHERE id=?', args: [latestCompId] })).rows[0]; if (lc) latestCompText = `${lc.student_name} (${lc.student_class}): ${lc.subject}`; }
      } else if (role === 'Parent') {
        const [c1, c2, m1] = await Promise.all([req.db.execute({ sql: "SELECT COUNT(*) c, MAX(id) m FROM school_chats WHERE room_type='admin_parent' AND parent_cnic=? AND sender_role='Admin' AND is_read=0", args: [String(req.sess.cnic)] }).catch(() => ({ rows: [{ c: 0, m: 0 }] })), req.db.execute({ sql: "SELECT MAX(id) m, SUM(CASE WHEN status!='Resolved' THEN 1 ELSE 0 END) o FROM school_complaints WHERE parent_cnic=?", args: [String(req.sess.cnic)] }).catch(() => ({ rows: [{ m: 0, o: 0 }] })), req.db.execute("SELECT MAX(id) m FROM school_messages WHERE target IN ('All','Parent')").catch(() => ({ rows: [{ m: 0 }] }))]);
        unreadChats = Number(c1.rows[0]?.c || 0); latestChatId = Number(c1.rows[0]?.m || 0); latestCompId = Number(c2.rows[0]?.m || 0); openCompCount = Number(c2.rows[0]?.o || 0); latestBroadcastId = Number(m1.rows[0]?.m || 0);
        if (latestChatId) { const lm = (await req.db.execute({ sql: 'SELECT sender_name, message FROM school_chats WHERE id=?', args: [latestChatId] })).rows[0]; if (lm) latestAlertText = `${lm.sender_name}: ${lm.message}`; }
        if (latestCompId) { const lc = (await req.db.execute({ sql: 'SELECT student_name, subject, status FROM school_complaints WHERE id=?', args: [latestCompId] })).rows[0]; if (lc) latestCompText = `${lc.student_name}: ${lc.subject} [${lc.status}]`; }
      } else {
        const [c1, m1] = await Promise.all([req.db.execute({ sql: "SELECT COUNT(*) c, MAX(id) m FROM school_chats WHERE room_type='admin_teacher' AND teacher_id=? AND sender_role='Admin' AND is_read=0", args: [Number(req.sess.id)] }).catch(() => ({ rows: [{ c: 0, m: 0 }] })), req.db.execute("SELECT MAX(id) m FROM school_messages WHERE target IN ('All','Teacher')").catch(() => ({ rows: [{ m: 0 }] }))]);
        unreadChats = Number(c1.rows[0]?.c || 0); latestChatId = Number(c1.rows[0]?.m || 0); latestBroadcastId = Number(m1.rows[0]?.m || 0);
        if (latestChatId) { const lm = (await req.db.execute({ sql: 'SELECT sender_name, message FROM school_chats WHERE id=?', args: [latestChatId] })).rows[0]; if (lm) latestAlertText = `${lm.sender_name}: ${lm.message}`; }
      }
      res.json({ unreadChats, latestChatId, latestCompId, openCompCount, unreadSupport, latestSupportId, latestBroadcastId, latestAlertText, latestCompText });
    } catch (e) { res.json({ unreadChats: 0, latestChatId: 0, latestCompId: 0, openCompCount: 0, unreadSupport: 0, latestSupportId: 0, latestBroadcastId: 0 }); }
  });

  app.get('/api/saas/chat/contacts', auth(['Admin', 'Teacher', 'Parent']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      if (req.sess.role === 'Admin') {
        const [stRes, tcRes, chatsRes] = await Promise.all([req.db.execute('SELECT id, name, class, cnic, parent_name, phone FROM students ORDER BY parent_name, name'), req.db.execute('SELECT id, name, email FROM teachers WHERE active=1 ORDER BY name'), req.db.execute('SELECT room_type, parent_cnic, teacher_id, sender_role, message, is_read, created_at FROM school_chats ORDER BY id DESC LIMIT 500')]);
        const pMeta = {}, tMeta = {};
        for (const c of chatsRes.rows) {
          if (c.room_type === 'admin_parent' && c.parent_cnic) { if (!pMeta[c.parent_cnic]) pMeta[c.parent_cnic] = { unread: 0, lastMsg: c.message, lastAt: c.created_at }; if (c.sender_role !== 'Admin' && !c.is_read) pMeta[c.parent_cnic].unread++; }
          else if (c.room_type === 'admin_teacher' && c.teacher_id) { if (!tMeta[c.teacher_id]) tMeta[c.teacher_id] = { unread: 0, lastMsg: c.message, lastAt: c.created_at }; if (c.sender_role !== 'Admin' && !c.is_read) tMeta[c.teacher_id].unread++; }
        }
        const parentMap = new Map();
        for (const s of stRes.rows) { const key = String(s.cnic || s.phone || s.id).trim(); if (!parentMap.has(key)) { const m = pMeta[key] || { unread: 0, lastMsg: '', lastAt: '' }; parentMap.set(key, { parent_cnic: key, parent_name: s.parent_name || s.name, phone: s.phone || '', children: [], unread: m.unread, lastMsg: m.lastMsg, lastAt: m.lastAt }); } parentMap.get(key).children.push(`${s.name} (${s.class})`); }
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
      let sql = 'SELECT * FROM school_chats WHERE room_type=?', args = [room_type];
      if (room_type === 'admin_parent') { if (!parent_cnic) return res.json([]); sql += ' AND parent_cnic=?'; args.push(parent_cnic); await req.db.execute({ sql: "UPDATE school_chats SET is_read=1 WHERE room_type='admin_parent' AND parent_cnic=? AND sender_role!=?", args: [parent_cnic, req.sess.role] }).catch(() => {}); }
      else if (room_type === 'admin_teacher') { if (!teacher_id) return res.json([]); sql += ' AND teacher_id=?'; args.push(teacher_id); await req.db.execute({ sql: "UPDATE school_chats SET is_read=1 WHERE room_type='admin_teacher' AND teacher_id=? AND sender_role!=?", args: [teacher_id, req.sess.role] }).catch(() => {}); }
      else return res.json([]);
      sql += ' ORDER BY id ASC LIMIT 120'; res.json((await req.db.execute({ sql, args })).rows);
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
      const msg = String(req.body.message || '').trim(); if (!msg) return res.status(400).json({ error: 'Message empty' });
      const parent_cnic = req.sess.role === 'Parent' ? String(req.sess.cnic) : String(req.body.parent_cnic || '').trim(), tid = req.sess.role === 'Teacher' ? Number(req.sess.id) : (req.body.teacher_id ? Number(req.body.teacher_id) : null), sName = req.sess.name || req.sess.user || req.sess.role, now = new Date().toISOString();
      await req.db.execute({ sql: 'INSERT INTO school_chats(room_type,parent_cnic,parent_name,teacher_id,teacher_name,sender_role,sender_name,message,is_read,created_at) VALUES(?,?,?,?,?,?,?,?,0,?)', args: [room_type, parent_cnic, req.sess.role === 'Parent' ? sName : (req.body.parent_name || ''), tid, req.sess.role === 'Teacher' ? sName : (req.body.teacher_name || ''), req.sess.role, sName, msg, now] });
      await req.db.execute({ sql: 'INSERT INTO notifications(actor_name,message,date) VALUES(?,?,?)', args: [`${sName} (${req.sess.role})`, `💬 Chat Message (${room_type === 'admin_parent' ? 'Parent' : 'Teacher'}): "${msg.slice(0, 80)}"`, now] }).catch(() => {});
      if (req.sess.role === 'Admin') {
        if (room_type === 'admin_parent' && parent_cnic) sendWebPushToTargets("role='Parent' AND school_id=? AND user_key=?", [req.sess.school_id, parent_cnic], `💬 Message from School Admin`, msg, `/?school=${req.school?.slug || ''}`).catch(() => {});
        if (room_type === 'admin_teacher' && tid) sendWebPushToTargets("role='Teacher' AND school_id=?", [req.sess.school_id], `💬 Message from School Admin`, msg, `/?school=${req.school?.slug || ''}`).catch(() => {});
      } else sendWebPushToTargets("role='Admin' AND school_id=?", [req.sess.school_id], `💬 Chat from ${sName}`, msg, `/?school=${req.school?.slug || ''}`).catch(() => {});
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/visitor-chat', async (req, res) => { try { await ensureSaasMaster(); const vk = String(req.query.visitor_key || '').trim(); if (!vk) return res.json([]); await masterDb.execute({ sql: "UPDATE saas_support_chats SET is_read=1 WHERE visitor_key=? AND sender_role='SuperAdmin'", args: [vk] }).catch(() => {}); res.json((await masterDb.execute({ sql: 'SELECT * FROM saas_support_chats WHERE visitor_key=? ORDER BY id ASC LIMIT 80', args: [vk] })).rows); } catch (e) { res.json([]); } });
  app.post('/api/saas/visitor-chat', async (req, res) => {
    if (!(await checkRateLimit(getClientIp(req)))) return res.status(429).json({ error: 'Too many requests.' });
    try { await ensureSaasMaster(); const vk = String(req.body.visitor_key || '').trim().slice(0, 48), vname = String(req.body.visitor_name || 'Website Visitor').trim().slice(0, 40), msg = String(req.body.message || '').trim(); if (!vk || !msg) return res.status(400).json({ error: 'Message required' }); await masterDb.execute({ sql: "INSERT INTO saas_support_chats(school_id,visitor_key,school_name,school_slug,sender_role,sender_name,message,is_read,created_at) VALUES(0,?,?,'visitor','Visitor',?,?,0,?)", args: [vk, `Visitor: ${vname}`, vname, msg, new Date().toISOString()] }); if (sendOwnerEmail) sendOwnerEmail(`💬 New Landing Support Chat from ${vname}`, `<p><b>${vname}</b> (${vk}):<br>${msg}</p>`).catch(() => {}); sendWebPushToTargets("role='SuperAdmin'", [], `🤖 Visitor Support: ${vname}`, msg, '/').catch(() => {}); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/support-chat', auth(['Admin', 'SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      if (req.sess.role === 'Admin') { await masterDb.execute({ sql: "UPDATE saas_support_chats SET is_read=1 WHERE school_id=? AND sender_role='SuperAdmin'", args: [req.sess.school_id] }).catch(() => {}); return res.json((await masterDb.execute({ sql: 'SELECT * FROM saas_support_chats WHERE school_id=? ORDER BY id ASC LIMIT 120', args: [req.sess.school_id] })).rows); }
      const sid = Number(req.query.school_id || 0), vk = String(req.query.visitor_key || '').trim();
      if (sid) { await masterDb.execute({ sql: "UPDATE saas_support_chats SET is_read=1 WHERE school_id=? AND sender_role='Admin'", args: [sid] }).catch(() => {}); return res.json((await masterDb.execute({ sql: 'SELECT * FROM saas_support_chats WHERE school_id=? ORDER BY id ASC LIMIT 120', args: [sid] })).rows); }
      if (vk) { await masterDb.execute({ sql: "UPDATE saas_support_chats SET is_read=1 WHERE visitor_key=? AND sender_role='Visitor'", args: [vk] }).catch(() => {}); return res.json((await masterDb.execute({ sql: 'SELECT * FROM saas_support_chats WHERE visitor_key=? ORDER BY id ASC LIMIT 120', args: [vk] })).rows); }
      const [schools, allChats] = await Promise.all([masterDb.execute("SELECT id, name, slug FROM super_schools WHERE slug!='demo' ORDER BY id ASC"), masterDb.execute('SELECT school_id, visitor_key, school_name, sender_role, message, is_read, created_at FROM saas_support_chats ORDER BY id DESC LIMIT 600')]);
      const scMeta = {}, visMap = new Map();
      for (const c of allChats.rows) {
        if (c.school_id && c.school_id > 0) { if (!scMeta[c.school_id]) scMeta[c.school_id] = { total: 0, unread: 0, lastMsg: c.message, lastAt: c.created_at }; scMeta[c.school_id].total++; if (c.sender_role === 'Admin' && !c.is_read) scMeta[c.school_id].unread++; }
        else if (c.visitor_key) { if (!visMap.has(c.visitor_key)) visMap.set(c.visitor_key, { visitor_key: c.visitor_key, name: c.school_name || 'Visitor', total: 0, unread: 0, lastMsg: c.message, lastAt: c.created_at }); const v = visMap.get(c.visitor_key); v.total++; if (c.sender_role === 'Visitor' && !c.is_read) v.unread++; }
      }
      res.json({ threads: [...schools.rows.map(s => ({ type: 'school', school_id: s.id, name: s.name, slug: s.slug, ...(scMeta[s.id] || { total: 0, unread: 0, lastMsg: '', lastAt: '' }) })), ...Array.from(visMap.values()).map(v => ({ type: 'visitor', ...v }))].sort((a, b) => (b.unread - a.unread) || String(b.lastAt).localeCompare(String(a.lastAt))) });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/support-chat', auth(['Admin', 'SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const msg = String(req.body.message || '').trim(); if (!msg) return res.status(400).json({ error: 'Message required' });
      let sid = req.sess.school_id || 0, vk = '', sname = req.school?.name || 'School', sslug = req.school?.slug || '';
      if (req.sess.role === 'SuperAdmin') {
        if (req.body.visitor_key) { sid = 0; vk = String(req.body.visitor_key).trim(); sname = 'Website Visitor'; sslug = 'visitor'; }
        else { sid = Number(req.body.school_id); const sc = (await masterDb.execute({ sql: 'SELECT id, name, slug FROM super_schools WHERE id=?', args: [sid] })).rows[0]; if (!sc) return res.status(404).json({ error: 'School not found' }); sname = sc.name; sslug = sc.slug; }
      }
      await masterDb.execute({ sql: 'INSERT INTO saas_support_chats(school_id,visitor_key,school_name,school_slug,sender_role,sender_name,message,is_read,created_at) VALUES(?,?,?,?,?,?,?,0,?)', args: [sid, vk, sname, sslug, req.sess.role, req.sess.name || req.sess.user || req.sess.role, msg, new Date().toISOString()] });
      if (req.sess.role === 'Admin') { if (sendOwnerEmail) sendOwnerEmail(`💬 Support Chat from ${sname} (${sslug})`, `<p><b>${req.sess.name || 'Admin'}</b>:<br>${msg}</p>`).catch(() => {}); sendWebPushToTargets("role='SuperAdmin'", [], `🤖 Support Chat: ${sname}`, msg, '/').catch(() => {}); }
      else if (sid > 0) sendWebPushToTargets("role='Admin' AND school_id=?", [sid], `🤖 Support Reply`, msg, `/?school=${sslug}`).catch(() => {});
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.delete('/api/saas/superadmin/support-chat', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const sid = Number(req.query.school_id || 0), vk = String(req.query.visitor_key || '').trim();
      if (vk) { await masterDb.execute({ sql: 'DELETE FROM saas_support_chats WHERE visitor_key=?', args: [vk] }); return res.json({ ok: 1, message: 'Visitor chat deleted!' }); }
      const sc = (await masterDb.execute({ sql: 'SELECT id FROM super_schools WHERE id=?', args: [sid] })).rows[0]; if (!sc) return res.status(404).json({ error: 'Not found' });
      await masterDb.execute({ sql: 'DELETE FROM saas_support_chats WHERE school_id=?', args: [sid] });
      res.json({ ok: 1, message: 'Chat deleted!' });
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
      await req.db.execute({ sql: `INSERT INTO school_complaints(student_id,student_name,student_class,student_roll,parent_cnic,parent_name,filed_by_role,filed_by_name,category,priority,subject,description,status,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, args: [st.id, st.name, st.class, st.roll || '', st.cnic || '', st.parent_name || '', req.sess.role, actor, category, priority, String(subject).trim(), String(description).trim(), 'Open', now, now] });
      await req.db.execute({ sql: 'INSERT INTO notifications(actor_name,message,date) VALUES(?,?,?)', args: [`${actor} (${req.sess.role})`, `📢 Complaint (${priority}) for ${st.name} (Class ${st.class}): "${String(subject).trim()}"`, now] }).catch(() => {});
      if (req.sess.role === 'Parent') sendWebPushToTargets("role='Admin' AND school_id=?", [req.sess.school_id], `📢 Complaint: ${st.name}`, String(subject).trim(), `/?school=${req.school?.slug || ''}`).catch(() => {});
      else if (st.cnic) sendWebPushToTargets("role='Parent' AND school_id=? AND user_key=?", [req.sess.school_id, String(st.cnic)], `📢 School Report: ${st.name}`, String(subject).trim(), `/?school=${req.school?.slug || ''}`).catch(() => {});
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.put('/api/saas/complaints/:id', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const comp = (await req.db.execute({ sql: 'SELECT student_name, parent_cnic, subject FROM school_complaints WHERE id=?', args: [req.params.id] })).rows[0];
      const stVal = req.body.status || 'Resolved', respTxt = String(req.body.response || '').trim();
      await req.db.execute({ sql: 'UPDATE school_complaints SET status=?, response=?, responded_by=?, updated_at=? WHERE id=?', args: [stVal, respTxt, req.sess.name || req.sess.user || 'Admin', new Date().toISOString(), req.params.id] });
      if (comp?.parent_cnic) sendWebPushToTargets("role='Parent' AND school_id=? AND user_key=?", [req.sess.school_id, String(comp.parent_cnic)], `📢 Complaint ${stVal}: ${comp.student_name}`, respTxt || comp.subject, `/?school=${req.school?.slug || ''}`).catch(() => {});
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.delete('/api/saas/complaints/:id', auth(['Admin']), async (req, res) => { try { await ensureSchoolSaasMeta(req.db); await req.db.execute({ sql: 'DELETE FROM school_complaints WHERE id=?', args: [req.params.id] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });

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
          const [ad, tc, st] = await Promise.all([sdb.execute('SELECT id, user, name, status, pass_enc FROM admins'), sdb.execute('SELECT id, name, email, phone, joining_date, active, pass_enc FROM teachers'), sdb.execute('SELECT id, name, class, roll, cnic, parent_name, phone, joining_date, feePaid, portalLocked FROM students')]);
          ad.rows.forEach(a => { const pp = decPwd(a.pass_enc); if (showAll || `${a.name} ${a.user} ${sc.name} ${sc.slug} ${pp}`.toLowerCase().includes(rawQ)) admins.push({ school_id: sc.id, school_name: sc.name, school_slug: sc.slug, id: a.id, name: a.name, user: a.user, status: a.status, pass_plain: pp }); });
          tc.rows.forEach(t => { const pp = decPwd(t.pass_enc); if (showAll || `${t.name} ${t.email} ${t.phone} ${sc.name} ${sc.slug} ${pp}`.toLowerCase().includes(rawQ)) teachers.push({ school_id: sc.id, school_name: sc.name, school_slug: sc.slug, id: t.id, name: t.name, user: t.email, phone: t.phone, joining_date: t.joining_date, active: t.active, pass_plain: pp }); });
          st.rows.forEach(s => { if (showAll || `${s.name} ${s.parent_name} ${s.cnic} ${s.phone} ${s.class} ${s.roll} ${sc.name} ${sc.slug}`.toLowerCase().includes(rawQ)) students.push({ school_id: sc.id, school_name: sc.name, school_slug: sc.slug, id: s.id, name: s.name, parent_name: s.parent_name, class: s.class, roll: s.roll, login_key: s.cnic, phone: s.phone, joining_date: s.joining_date, feePaid: s.feePaid, portalLocked: s.portalLocked }); });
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
      res.json({ school: { id: sc.id, name: sc.name, slug: sc.slug, currency: sc.currency || 'Rs.' }, student, fees: fees.rows, attendance: recs.rows.filter(r => r.type === 'attendance'), exams: recs.rows.filter(r => r.type === 'test'), complaints: complaints.rows });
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

  app.post('/api/saas/superadmin/set-user-password', auth(['SuperAdmin']), async (req, res) => {
    try { const { school_id, role, user_id, new_pass } = req.body; if (!new_pass || String(new_pass).length < 4) return res.status(400).json({ error: 'Min 4 chars' }); const sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [school_id] })).rows[0]; if (!sc) return res.status(404).json({ error: 'School not found' }); const sdb = await getSchoolClient(sc); await ensureSchoolSaasMeta(sdb); const hash = bcrypt.hashSync(String(new_pass), 10), enc = encPwd(String(new_pass)); if (role === 'Admin') await sdb.execute({ sql: 'UPDATE admins SET pass=?, pass_enc=? WHERE id=?', args: [hash, enc, user_id] }); else if (role === 'Teacher') await sdb.execute({ sql: 'UPDATE teachers SET pass=?, pass_enc=? WHERE id=?', args: [hash, enc, user_id] }); res.json({ ok: 1, pass_plain: new_pass }); } catch (e) { res.status(500).json({ error: e.message }); }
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
      const { action, custom_date, lock_now, name, phone, email, monthly_fee, plan_cycle, system_type, record_payment } = req.body, todayStr = new Date().toISOString().slice(0, 10);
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
        const cfg = await getConfig(), sys = system_type || sc.system_type || 'PK_BOARDS', cyc = ['monthly', '6months', 'yearly'].includes(plan_cycle) ? plan_cycle : (sc.plan_cycle || 'monthly'), pInfo = cfg.pricing[sys] || cfg.pricing.CUSTOM, fee = monthly_fee !== undefined && monthly_fee !== '' ? Number(monthly_fee) : (sc.monthly_fee || calcPriceForCycle(pInfo, cyc)), cur = pInfo?.currency || sc.currency || 'Rs.', ctry = pInfo?.country || sc.country || 'PK';
        const expDate = (custom_date && /^\d{4}-\d{2}-\d{2}$/.test(custom_date)) ? custom_date : calcNextDueDate(sc.next_due_date, sc.plan_status, cyc);
        await masterDb.execute({ sql: `UPDATE super_schools SET status='active', plan_status='paid', plan_cycle=?, system_type=?, country=?, currency=?, monthly_fee=?, last_paid_date=?, next_due_date=? WHERE id=?`, args: [cyc, sys, ctry, cur, fee, todayStr, expDate, sid] });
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
        await masterDb.execute({ sql: `UPDATE super_schools SET name=COALESCE(NULLIF(?,''),name), phone=COALESCE(?,phone), email=COALESCE(?,email), monthly_fee=COALESCE(?,monthly_fee), plan_cycle=COALESCE(?,plan_cycle) WHERE id=?`, args: [name || '', phone !== undefined ? phone : null, email !== undefined ? email : null, monthly_fee !== undefined ? Number(monthly_fee) : null, plan_cycle || null, sid] });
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

  app.post('/api/saas/demo-login', async (req, res) => {
    if (!(await checkRateLimit(getClientIp(req)))) return res.status(429).json({ error: 'Too many requests.' });
    try {
      const cfg = await getConfig(), role = ['Admin', 'Teacher', 'Parent'].includes(req.body?.role) ? req.body.role : 'Admin', { demoRow, demoDb } = await getOrCreateDemoSchool(true), demoExpiresAt = Date.now() + (Number(cfg.demo_minutes) || 60) * 60 * 1000;
      if (role === 'Admin') { const a = (await demoDb.execute('SELECT * FROM admins ORDER BY id ASC LIMIT 1')).rows[0]; return res.json({ token: await createSession({ role: 'Admin', school_id: demoRow.id, school_slug: 'demo', user_id: a.id, user_key: a.user, name: a.name || 'Demo Principal' }), role: 'Admin', name: a.name || 'Demo Principal', id: a.id, school: 'demo', demoExpiresAt }); }
      if (role === 'Teacher') { const tc = (await demoDb.execute('SELECT * FROM teachers ORDER BY id ASC LIMIT 1')).rows[0]; return res.json({ token: await createSession({ role: 'Teacher', school_id: demoRow.id, school_slug: 'demo', user_id: tc.id, user_key: tc.email, name: tc.name }), role: 'Teacher', name: tc.name, id: tc.id, school: 'demo', demoExpiresAt }); }
      const st = (await demoDb.execute('SELECT * FROM students WHERE portalLocked=0 ORDER BY id ASC LIMIT 1')).rows[0];
      return res.json({ token: await createSession({ role: 'Parent', school_id: demoRow.id, school_slug: 'demo', user_key: st.cnic, name: st.parent_name || st.name }), role: 'Parent', name: st.parent_name || st.name, school: 'demo', demoExpiresAt });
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
      const cfg = await getConfig(), { name, slug: rawSlug, system_type = 'PK_BOARDS', phone, email, logo = '', proof_image = '', admin_name, admin_user, admin_pass, mode = 'direct_buy', billing_cycle = 'monthly', pay_method = '', trx_id = '' } = req.body;
      if (mode === 'trial' && !cfg.free_trial_enabled) return res.status(403).json({ error: 'Free trial is disabled.' });
      if (!isSafeImageDataUrl(logo) || !isSafeImageDataUrl(proof_image)) return res.status(400).json({ error: 'Invalid image (PNG/JPG/WEBP under 3MB).' });
      const slug = String(rawSlug || name || '').trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
      if (!name || !slug || !admin_user || !admin_pass || String(admin_pass).length < 6) return res.status(400).json({ error: 'Fill School Name, Portal ID, Username & 6+ char Password!' });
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
      const tpl = SYSTEM_TEMPLATES[system_type] || SYSTEM_TEMPLATES.PK_BOARDS, priceInfo = cfg.pricing[system_type] || cfg.pricing.CUSTOM, cycle = ['monthly', '6months', 'yearly'].includes(billing_cycle) ? billing_cycle : 'monthly', serverAmount = calcPriceForCycle(priceInfo, cycle), currency = priceInfo?.currency || tpl.currency;

      if (mode === 'direct_buy') {
        const cleanTrx = String(trx_id || '').trim(), pmLow = String(pay_method || '').toLowerCase(), isAutoGateway = pmLow.includes('polar') || pmLow.includes('paddle') || pmLow.includes('card');
        if (!isAutoGateway) { if (!cleanTrx) return res.status(400).json({ error: 'Enter Transaction ID / Reference!' }); if (!proof_image) return res.status(400).json({ error: 'Payment Screenshot is required!' }); }
        if (cleanTrx) {
          const [d1, d2] = await Promise.all([masterDb.execute({ sql: "SELECT id FROM pending_signups WHERE LOWER(trx_id)=LOWER(?) AND trx_id!=''", args: [cleanTrx] }), masterDb.execute({ sql: 'SELECT id FROM payment_requests WHERE LOWER(trx_id)=LOWER(?)', args: [cleanTrx] })]);
          if (d1.rows.length || d2.rows.length) return res.status(400).json({ error: 'Transaction ID already used!' });
        }
        const refCode = 'SF-' + crypto.randomBytes(3).toString('hex').toUpperCase(), passHash = bcrypt.hashSync(String(admin_pass), 10), passEnc = encPwd(String(admin_pass));
        await masterDb.execute({ sql: `INSERT INTO pending_signups(ref_code,name,slug,system_type,country,currency,billing_cycle,amount,phone,email,logo,admin_name,admin_user,admin_pass_hash,admin_pass_enc,pay_method,trx_id,proof_image,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, args: [refCode, name.trim(), slug, system_type, tpl.country, currency, cycle, serverAmount, (phone || '').trim(), (email || '').trim(), logo || '', (admin_name || 'Head Admin').trim(), admin_user.trim(), passHash, passEnc, pay_method || 'Manual Transfer', cleanTrx, proof_image || '', 'pending', new Date().toISOString()] });
        if (sendOwnerEmail) sendOwnerEmail(`💳 ${isResubscribe ? 'Re-Subscribe' : 'Pending Subscription'} (${refCode}): ${name.trim()}`, `<p>Ref: <b>${refCode}</b><br>School: <b>${name.trim()}</b> (${slug})<br>Plan: ${cycle} (${currency} ${serverAmount})<br>Method: ${pay_method}<br>Trx: <b>${cleanTrx || 'Auto'}</b></p>`).catch(() => {});
        sendWebPushToTargets("role='SuperAdmin'", [], `🆕 ${isResubscribe ? 'Re-Subscribe' : 'Approval Needed'}: ${name.trim()}`, `${cycle} • ${currency} ${serverAmount} (${pay_method})`, '/').catch(() => {});
        const matchedPay = (cfg.custom_payments || []).find(m => m.enabled && m.title === pay_method && m.checkout_url);
        let autoUrl = matchedPay?.checkout_url || '';
        if (!autoUrl && pmLow.includes('polar')) autoUrl = (cycle === 'yearly' ? priceInfo.polar_yearly_url : cycle === '6months' ? priceInfo.polar_6m_url : priceInfo.polar_url) || '';
        if (!autoUrl && pmLow.includes('paddle')) autoUrl = (cycle === 'yearly' ? priceInfo.paddle_yearly_url : cycle === '6months' ? priceInfo.paddle_6m_url : priceInfo.paddle_url) || '';
        return res.json({ ok: 1, pendingVerification: true, ref_code: refCode, slug, amount: serverAmount, currency, billing_cycle: cycle, admin_user: admin_user.trim(), admin_pass, portal_url: `${resolvePlatformUrl(req, cfg)}/?school=${encodeURIComponent(slug)}`, checkout_url: autoUrl });
      }

      const dbInfo = await provisionTursoDatabase(slug), schoolDb = createClient({ url: dbInfo.db_url, authToken: dbInfo.db_token || undefined });
      await initSchool(schoolDb, name.trim()); await ensureSchoolSaasMeta(schoolDb);
      await schoolDb.execute({ sql: 'UPDATE admins SET user=?, name=?, pass=?, pass_enc=? WHERE user=?', args: [admin_user.trim(), (admin_name || 'Head Admin').trim(), bcrypt.hashSync(admin_pass, 10), encPwd(admin_pass), 'admin'] });
      await schoolDb.execute({ sql: 'UPDATE school SET logo=?, phone=?, email=? WHERE id=(SELECT id FROM school ORDER BY id ASC LIMIT 1)', args: [logo || '', (phone || '').trim(), (email || '').trim()] });
      await applyTemplateToSchoolDb(schoolDb, system_type, name.trim(), { currency });
      const trialEndsAt = new Date(Date.now() + Math.max(1, Number(cfg.trial_hours) || 24) * 3600 * 1000).toISOString(), refCode = 'TR-' + crypto.randomBytes(3).toString('hex').toUpperCase();
      await masterDb.execute({ sql: `INSERT INTO super_schools(name,slug,ref_code,admin_user,admin_pass,db_name,db_url,db_token,status,phone,email,country,system_type,currency,monthly_fee,plan_status,plan_cycle,trial_ends_at,next_due_date,apk_status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, args: [name.trim(), slug, refCode, `reg_${slug}_${Date.now()}`, 'n/a', dbInfo.db_name, dbInfo.db_url, dbInfo.db_token, 'active', (phone || '').trim(), (email || '').trim(), tpl.country, system_type, currency, serverAmount, 'trial', 'monthly', trialEndsAt, trialEndsAt.slice(0, 10), 'none', new Date().toISOString()] });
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
      const { system_type, currency, id_label, login_key_type, attendance_mode, period_count, result_template, voucher_template, stamp_image, signature_image, pc_hub_look, exams, apply_curriculum } = req.body;
      if ((stamp_image !== undefined && !isSafeImageDataUrl(stamp_image)) || (signature_image !== undefined && !isSafeImageDataUrl(signature_image))) return res.status(400).json({ error: 'Invalid image (PNG/JPG/WEBP under 3MB)' });
      if (apply_curriculum && system_type && SYSTEM_TEMPLATES[system_type]) {
        const tpl = SYSTEM_TEMPLATES[system_type];
        await applyTemplateToSchoolDb(req.db, system_type, '', { currency, id_label, login_key_type, attendance_mode });
        if (req.sess.school_id) await masterDb.execute({ sql: 'UPDATE super_schools SET country=?, system_type=?, currency=? WHERE id=?', args: [tpl.country, system_type, currency || tpl.currency, req.sess.school_id] }).catch(() => {});
      } else await req.db.execute({ sql: `UPDATE school SET currency=COALESCE(?,currency), id_label=COALESCE(?,id_label), login_key_type=COALESCE(?,login_key_type), attendance_mode=COALESCE(?,attendance_mode), period_count=COALESCE(?,period_count), result_template=COALESCE(?,result_template), voucher_template=COALESCE(?,voucher_template), stamp_image=COALESCE(?,stamp_image), signature_image=COALESCE(?,signature_image), pc_hub_look=COALESCE(?,pc_hub_look), exams=COALESCE(?,exams) WHERE id=(SELECT id FROM school ORDER BY id ASC LIMIT 1)`, args: [currency || null, id_label || null, login_key_type || null, attendance_mode || null, period_count ? Number(period_count) : null, result_template || null, voucher_template || null, stamp_image !== undefined ? stamp_image : null, signature_image !== undefined ? signature_image : null, pc_hub_look || null, Array.isArray(exams) ? JSON.stringify(exams) : null] });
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
      const sysKey = sc.system_type || 'PK_BOARDS', filtered = filterMethodsForPrice(cfg, sysKey);
      const activePlans = officialPayments.rows.filter(p => (p.status || 'active') === 'active' && String(p.next_due_after || '') >= todayStr);
      res.json({ brandLogo, school: { id: sc.id, name: sc.name, slug: sc.slug, status: sc.status || 'active', ref_code: sc.ref_code || '', plan_status: sc.plan_status || 'active', plan_cycle: sc.plan_cycle || 'monthly', trial_ends_at: sc.trial_ends_at || '', next_due_date: sc.next_due_date || '', monthly_fee: sc.monthly_fee || filtered.priceInfo.price, currency: sc.currency || filtered.priceInfo.currency, country: sc.country || 'PK', system_type: sysKey }, apk: { status: apkStatus, downloadUrl: apkUrl, qrDownloadUrl: `${qrUrl}?download=1`, qrPreviewUrl: qrUrl }, pricing: filtered.priceInfo, mode: filtered.mode, methods: filtered.methods, requests: reqs.rows, paidHistory: officialPayments.rows, activePlans });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/payment-submit', auth(['Admin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const cfg = await getConfig(), { method, trx_id, note, proof_image = '', billing_cycle = 'monthly' } = req.body, cleanTrx = String(trx_id || '').trim(), pmLow = String(method || '').toLowerCase(), isAuto = pmLow.includes('polar') || pmLow.includes('paddle') || pmLow.includes('card');
      if (!isAuto && !cleanTrx) return res.status(400).json({ error: 'Transaction ID required!' });
      if (!isAuto && !proof_image) return res.status(400).json({ error: 'Transaction Screenshot is required!' });
      if (!isSafeImageDataUrl(proof_image)) return res.status(400).json({ error: 'Invalid screenshot (max 3MB)' });
      if (cleanTrx && (await masterDb.execute({ sql: 'SELECT id FROM payment_requests WHERE LOWER(trx_id)=LOWER(?)', args: [cleanTrx] })).rows.length) return res.status(400).json({ error: 'Transaction ID already used!' });
      const sc = req.school, priceInfo = cfg.pricing[sc.system_type || 'PK_BOARDS'] || cfg.pricing.CUSTOM, cycle = ['monthly', '6months', 'yearly'].includes(billing_cycle) ? billing_cycle : 'monthly', serverAmt = calcPriceForCycle(priceInfo, cycle);
      await masterDb.execute({ sql: 'INSERT INTO payment_requests(school_id,school_name,school_slug,country,system_type,billing_cycle,amount,currency,method,trx_id,proof_image,note,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)', args: [sc.id, sc.name, sc.slug, sc.country || 'PK', sc.system_type || 'PK_BOARDS', cycle, serverAmt, priceInfo.currency || sc.currency || 'Rs.', method || 'Payment', cleanTrx, proof_image || '', String(note || '').trim(), 'pending', new Date().toISOString()] });
      if (sendOwnerEmail) sendOwnerEmail(`💳 Renewal Payment (${cycle}): ${sc.name}`, `<p>School: <b>${sc.name}</b><br>Plan: ${cycle}<br>Method: ${method}<br>Trx: <b>${cleanTrx}</b></p>`).catch(() => {});
      sendWebPushToTargets("role='SuperAdmin'", [], `💳 Renewal Approval: ${sc.name}`, `${cycle} • ${priceInfo.currency || sc.currency} ${serverAmt}`, '/').catch(() => {});
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/notifications-paged', auth(['Admin']), async (req, res) => { try { const cfg = await getConfig(), offset = Math.max(0, parseInt(req.query.offset, 10) || 0), date = String(req.query.date || '').trim(); let sql = 'SELECT * FROM notifications WHERE 1=1', args = []; if (date) { sql += ' AND date LIKE ?'; args.push(`%${date}%`); } sql += ' ORDER BY id DESC LIMIT 40 OFFSET ?'; args.push(offset); res.json({ rows: (await req.db.execute({ sql, args })).rows, retentionDays: cfg.log_retention_days || 30 }); } catch (e) { res.json({ rows: [], retentionDays: 30 }); } });

  async function activateAutoGatewayOrder(slug, refCode, cycle, methodLabel, orderId, paidAmt, req) {
    if (!refCode && !slug) return;
    const pend = await masterDb.execute({ sql: "SELECT * FROM pending_signups WHERE (ref_code=? OR LOWER(slug)=LOWER(?)) AND status='pending' LIMIT 1", args: [refCode, slug] });
    if (pend.rows.length) { await provisionApprovedPendingSignup(pend.rows[0], req); return; }
    const r = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE LOWER(slug)=LOWER(?)', args: [slug] });
    if (r.rows.length) {
      const sc = r.rows[0], todayStr = new Date().toISOString().slice(0, 10), nextDue = calcNextDueDate(sc.next_due_date, sc.plan_status, cycle), amt = paidAmt || sc.monthly_fee || 0;
      await masterDb.execute({ sql: "UPDATE super_schools SET status='active', plan_status='paid', plan_cycle=?, last_paid_date=?, next_due_date=? WHERE id=?", args: [cycle, todayStr, nextDue, sc.id] });
      await masterDb.execute({ sql: "INSERT INTO school_payments(school_id,school_name,month,year,amount,paid_date,method,note,next_due_after,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)", args: [sc.id, sc.name, cycleLabel(cycle), String(new Date().getFullYear()), amt, todayStr, methodLabel, `Order ${orderId || ''}`, nextDue, 'active', new Date().toISOString()] });
      await ensureApkIfMissingOnRenew(sc, req);
    }
  }

  app.post('/api/saas/webhook/polar', async (req, res) => { try { await ensureSaasMaster(); const cfg = await getConfig(), secret = cfg.polar_webhook_secret || process.env.POLAR_WEBHOOK_SECRET; if (secret) { const sig = req.headers['webhook-signature'] || '', id = req.headers['webhook-id'] || '', ts = req.headers['webhook-timestamp'] || ''; if (!sig) return res.status(401).json({ error: 'Missing sig' }); const expected = crypto.createHmac('sha256', secret.startsWith('whsec_') ? Buffer.from(secret.slice(6), 'base64') : Buffer.from(secret)).update(`${id}.${ts}.${JSON.stringify(req.body)}`).digest('base64'); if (!sig.includes(expected)) return res.status(401).json({ error: 'Invalid sig' }); } const evt = req.body || {}; if (['order.paid', 'subscription.active', 'subscription.created'].includes(evt.type || '')) { const meta = evt.data?.metadata || evt.data?.customer?.metadata || {}; await activateAutoGatewayOrder(String(meta.school_slug || '').trim().toLowerCase(), String(meta.ref_code || '').trim().toUpperCase(), meta.billing_cycle || 'monthly', 'Polar.sh Card', evt.data?.id, evt.data?.amount ? (Number(evt.data.amount) / 100) : 0, req); } res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });
  app.post('/api/saas/webhook/paddle', async (req, res) => { try { await ensureSaasMaster(); const cfg = await getConfig(), secret = cfg.paddle_webhook_secret || process.env.PADDLE_WEBHOOK_SECRET; if (secret && !req.headers['paddle-signature']) return res.status(401).json({ error: 'Missing Paddle sig' }); const evt = req.body || {}; if (['transaction.completed', 'subscription.activated', 'subscription.created'].includes(evt.event_type || '')) { const cd = evt.data?.custom_data || {}; await activateAutoGatewayOrder(String(cd.school_slug || '').trim().toLowerCase(), String(cd.ref_code || '').trim().toUpperCase(), cd.billing_cycle || 'monthly', 'Paddle Card/PayPal', evt.data?.id, 0, req); } res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });

  app.get('/api/saas/superadmin/overview', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const cfg = await getConfig();
      const schools = (await masterDb.execute('SELECT id, name, slug, ref_code, status, phone, email, country, system_type, currency, monthly_fee, plan_status, plan_cycle, trial_ends_at, next_due_date, last_paid_date, apk_status, created_at FROM super_schools ORDER BY id ASC')).rows;
      const pendingSignups = (await masterDb.execute("SELECT id, ref_code, name, slug, system_type, country, currency, billing_cycle, amount, phone, email, logo, proof_image, admin_user, pay_method, trx_id, status, created_at FROM pending_signups WHERE status='pending' ORDER BY id DESC LIMIT 100")).rows;
      const renewalRequests = (await masterDb.execute("SELECT * FROM payment_requests WHERE status='pending' ORDER BY id DESC LIMIT 100")).rows;
      const allPayments = (await masterDb.execute("SELECT *, COALESCE(status,'active') AS status FROM school_payments ORDER BY id DESC LIMIT 500")).rows;
      const payBySchool = {};
      for (const p of allPayments) { if (!payBySchool[p.school_id]) payBySchool[p.school_id] = []; payBySchool[p.school_id].push(p); }
      const enrichedSchools = schools.map(s => ({ ...s, bought_plans: payBySchool[s.id] || [] }));
      let demoStats = { students: 0, teachers: 0, records: 0, lastReset: await getKv('last_demo_reset_ts', '0') };
      const demoRow = enrichedSchools.find(s => s.slug === 'demo');
      if (demoRow) { try { const ddb = await getSchoolClient((await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [demoRow.id] })).rows[0]); const [sc, tc, rc] = await Promise.all([ddb.execute('SELECT COUNT(*) c FROM students'), ddb.execute('SELECT COUNT(*) c FROM teachers'), ddb.execute('SELECT COUNT(*) c FROM records')]); demoStats = { students: Number(sc.rows[0]?.c || 0), teachers: Number(tc.rows[0]?.c || 0), records: Number(rc.rows[0]?.c || 0), lastReset: demoStats.lastReset }; } catch (e) {} }
      const paidSchools = enrichedSchools.filter(s => s.slug !== 'demo' && s.slug !== 'default'), trialSchools = enrichedSchools.filter(s => s.plan_status === 'trial');
      const boards = Object.entries(SYSTEM_TEMPLATES).map(([k, v]) => ({ key: k, label: cfg.pricing[k]?.label || k, country: v.country, currency: v.currency, id_label: v.id_label, weekend_days: v.weekend_days, classes: v.classes, exams: v.exams, grading: v.grading }));
      res.json({ pendingSignups, renewalRequests, paidSchools, trialSchools, allPayments, demoRow, demoStats, boards, pricing: cfg.pricing });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/pending-signup/:id/approve', auth(['SuperAdmin']), async (req, res) => { try { await ensureSaasMaster(); const r = await masterDb.execute({ sql: "SELECT * FROM pending_signups WHERE id=? AND status='pending'", args: [req.params.id] }); if (!r.rows.length) return res.status(404).json({ error: 'Not found' }); const resInfo = await provisionApprovedPendingSignup(r.rows[0], req); res.json({ ok: 1, message: `✅ School Activated${resInfo.apkMsg}`, portal_url: resInfo.portalUrl }); } catch (e) { res.status(500).json({ error: e.message }); } });
  app.post('/api/saas/superadmin/pending-signup/:id/reject', auth(['SuperAdmin']), async (req, res) => { try { await masterDb.execute({ sql: "UPDATE pending_signups SET status='rejected', reviewed_at=? WHERE id=?", args: [new Date().toISOString(), req.params.id] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });

  app.get('/api/saas/superadmin/school/:id/full-record', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const cfg = await getConfig(), scRes = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [req.params.id] }); if (!scRes.rows.length) return res.status(404).json({ error: 'Not found' });
      const school = scRes.rows[0], sdb = await getSchoolClient(school); await ensureSchoolSaasMeta(sdb);
      const [admins, teachers, students, fees, payHistory] = await Promise.all([sdb.execute('SELECT id, user, name, status, pass_enc FROM admins'), sdb.execute('SELECT id, name, email, phone, joining_date, active, pass_enc FROM teachers ORDER BY name'), sdb.execute('SELECT id, name, class, roll, cnic, parent_name, phone, joining_date, feePaid, portalLocked FROM students ORDER BY class, name'), sdb.execute('SELECT * FROM fees ORDER BY id DESC LIMIT 100'), masterDb.execute({ sql: "SELECT *, COALESCE(status,'active') AS status FROM school_payments WHERE school_id=? ORDER BY id DESC", args: [school.id] })]);
      res.json({ pricing: cfg.pricing, school: { id: school.id, name: school.name, slug: school.slug, ref_code: school.ref_code || '', status: school.status, phone: school.phone, email: school.email, country: school.country, system_type: school.system_type, currency: school.currency, monthly_fee: school.monthly_fee, plan_status: school.plan_status, plan_cycle: school.plan_cycle, trial_ends_at: school.trial_ends_at, next_due_date: school.next_due_date, last_paid_date: school.last_paid_date, apk_status: school.apk_status }, admins: admins.rows.map(a => ({ ...a, pass_plain: decPwd(a.pass_enc) })), teachers: teachers.rows.map(t => ({ ...t, pass_plain: decPwd(t.pass_enc) })), students: students.rows, fees: fees.rows, billingHistory: payHistory.rows });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/superadmin/demo-reset', auth(['SuperAdmin']), async (req, res) => { try { await resetDemoData((await getOrCreateDemoSchool(false)).demoDb); res.json({ ok: 1, message: 'Demo Reset!' }); } catch (e) { res.status(500).json({ error: e.message }); } });
  app.get('/api/saas/superadmin/config', auth(['SuperAdmin']), async (req, res) => { try { res.json(await getConfig()); } catch (e) { res.status(500).json({ error: e.message }); } });
  app.put('/api/saas/superadmin/config', auth(['SuperAdmin']), async (req, res) => { try { const updated = { ...(await getConfig()), ...req.body }; await saveConfig(updated); res.json({ ok: 1, config: updated }); } catch (e) { res.status(500).json({ error: e.message }); } });

  app.post('/api/saas/superadmin/payments/:id/approve', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const r = await masterDb.execute({ sql: 'SELECT * FROM payment_requests WHERE id=?', args: [req.params.id] }); if (!r.rows.length) return res.status(404).json({ error: 'Not found' });
      const pr = r.rows[0], sc = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [pr.school_id] })).rows[0]; if (!sc) return res.status(404).json({ error: 'School not found' });
      const todayStr = new Date().toISOString().slice(0, 10), cycle = pr.billing_cycle || 'monthly', nextDue = calcNextDueDate(sc.next_due_date, sc.plan_status, cycle);
      await masterDb.execute({ sql: "UPDATE payment_requests SET status='approved', reviewed_at=? WHERE id=?", args: [new Date().toISOString(), pr.id] });
      await masterDb.execute({ sql: "UPDATE super_schools SET status='active', plan_status='paid', plan_cycle=?, last_paid_date=?, next_due_date=? WHERE id=?", args: [cycle, todayStr, nextDue, sc.id] });
      await masterDb.execute({ sql: "INSERT INTO school_payments(school_id,school_name,month,year,amount,paid_date,method,note,next_due_after,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)", args: [sc.id, sc.name, cycleLabel(cycle), String(new Date().getFullYear()), pr.amount || sc.monthly_fee || 0, todayStr, pr.method, `Trx: ${pr.trx_id}`, nextDue, 'active', new Date().toISOString()] });
      sendWebPushToTargets("role='Admin' AND school_id=?", [sc.id], `✅ Plan Approved (${cycle})`, `Valid until ${nextDue}`, `/?school=${sc.slug}`).catch(() => {});
      const apkMsg = await ensureApkIfMissingOnRenew(sc, req);
      res.json({ ok: 1, message: `Approved (${cycle}) — Valid until ${nextDue}${apkMsg}` });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.post('/api/saas/superadmin/payments/:id/reject', auth(['SuperAdmin']), async (req, res) => { try { await masterDb.execute({ sql: "UPDATE payment_requests SET status='rejected', reviewed_at=? WHERE id=?", args: [new Date().toISOString(), req.params.id] }); res.json({ ok: 1 }); } catch (e) { res.status(500).json({ error: e.message }); } });
  app.post('/api/saas/superadmin/school/:id/build-apk', auth(['SuperAdmin']), async (req, res) => { try { const r = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [req.params.id] }); if (!r.rows.length) return res.status(404).json({ error: 'Not found' }); const info = await triggerGithubApkBuild(r.rows[0], req); res.json({ ok: 1, message: `APK Build started for "${r.rows[0].slug}" (${info.portalUrl})!` }); } catch (e) { res.status(500).json({ error: e.message }); } });
  app.post('/api/saas/superadmin/run-cleanup', auth(['SuperAdmin']), async (req, res) => { try { res.json(await runSaasMaintenance(true)); } catch (e) { res.status(500).json({ error: e.message }); } });
};
Per-Plan Unsubscribe, Reactivate, Date Editor & Branded APKs</small></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="green btn-xs" onclick="saTab('SaasSearch')">🔍 Global Search</button><button class="btn-xs" onclick="saTab('SaasDataManager')">🗂️ Data & Chats</button><button class="gray btn-xs" onclick="saTab('SaasPayments')">💳 Gateways</button></div></div><div class="card"><div class="stat-summary-bar"><div class="stat-chip"><small>⏳ Pending Approvals</small><b style="color:#d97706;">${pendCount}</b></div><div class="stat-chip"><small>💎 Managed Schools</small><b>${d.paidSchools.length}</b></div><div class="stat-chip"><small>📜 Total Bought Plans</small><b>${(d.allPayments||[]).length}</b></div><div class="stat-chip"><small>🕐 Trials</small><b>${d.trialSchools.length}</b></div></div><div class="tabs" id="sa-ov-tabs"><div class="tab ${openTab==='pending'?'active':''}" onclick="window._saSwitchOv('pending',this)">⏳ Pending Approvals (${pendCount})</div><div class="tab ${openTab==='paid'?'active':''}" onclick="window._saSwitchOv('paid',this)">🏫 School List & Bought Plans (${d.paidSchools.length})</div><div class="tab ${openTab==='records'?'active':''}" onclick="window._saSwitchOv('records',this)">📜 All Purchase Records (${(d.allPayments||[]).length})</div><div class="tab ${openTab==='trial'?'active':''}" onclick="window._saSwitchOv('trial',this)">🕐 Trials (${d.trialSchools.length})</div></div><div id="sa-ov-body"></div></div>`;
  window._saSwitchOv(openTab,document.querySelector(`#sa-ov-tabs .tab${openTab==='paid'?':nth-child(2)':openTab==='records'?':nth-child(3)':openTab==='trial'?':nth-child(4)':':first-child'}`));
}
window._saViewProofImg=(imgData,title)=>openModalBox(`<h3 style="margin-top:0;">🖼️ Payment Screenshot — ${esc(title)}</h3><div style="text-align:center;"><img src="${imgData}" style="max-width:100%;max-height:70vh;border-radius:10px;border:1px solid #ddd;"></div><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:12px;">Close</button>`,'620px');

window._saSelectOverviewSchool=id=>{window._saasState.saSelectedSchoolId=Number(id);window._saRenderSelectedSchoolPanel();};
window._saRenderSelectedSchoolPanel=()=>{
  const box=document.getElementById('sa-sel-school-detail'),d=window._saOverviewData;if(!box||!d)return;
  const s=(d.paidSchools||[]).find(x=>Number(x.id)===Number(window._saasState.saSelectedSchoolId))||d.paidSchools?.[0];
  if(!s){box.innerHTML='<div class="msg info">No managed schools yet.</div>';return;}
  const bps=s.bought_plans||[],todayStr=today();
  box.innerHTML=`<div class="doc-card" style="display:block;background:#FAF6EC;border-color:#C8A24A;margin-bottom:14px;">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
      <div><h3 class="m0">🏫 ${esc(s.name)} <small style="color:#64748b;">(${esc(s.slug)} • Ref: ${esc(s.ref_code||'-')})</small></h3><div style="font-size:12.5px;margin-top:4px;">Status: <span class="badge ${s.status==='active'?'ok':'lock'}">${esc(s.status)} (${esc(s.plan_status||'-')})</span> • Package: <b>${esc(d.pricing?.[s.system_type]?.label||s.system_type||'PK_BOARDS')}</b> • Valid Until: <b>${esc(s.next_due_date||'-')}</b> • 📞 ${esc(s.phone||'-')}</div></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="${s.status==='active'?'red':'green'} btn-xs" onclick="toggleSchoolStatus(${s.id},'${s.status}').then(()=>renderSaasOverview('paid'))">${s.status==='active'?'🔒 Lock School':'🔓 Unlock School'}</button>
        <button class="green btn-xs" onclick="window._saManageSchoolModal(${s.id})">⚙️ Subscribe / Custom Date</button>
        <button class="btn-xs" onclick="window._saOpenSchoolDataStats(${s.id})">🗂️ Data & Chats</button>
        <button class="btn-xs" onclick="window._saInspectFullSchool(${s.id})">📋 Full A-Z</button>
        <button class="btn-xs" onclick="window._saBuildApkQuick(${s.id})">📱 Build APK</button>
        <a href="/api/saas/qr/${esc(s.slug)}?download=1" download class="badge info" style="text-decoration:none;padding:7px 11px;">⬇️ QR</a>
      </div>
    </div>
  </div>
  <h3 style="margin:10px 0 8px;">📜 Bought Plans for ${esc(s.name)} (${bps.length})</h3>
  <div class="table-wrap"><table><tr><th>#</th><th>Start Date</th><th>Plan Bought</th><th>Amount</th><th>Method</th><th>Ref / Note</th><th>End Date</th><th>Status</th><th>Action</th></tr>${bps.map((b,i)=>`<tr><td>${i+1}</td><td>${esc(b.paid_date)}</td><td><b>${esc(b.month)} ${esc(b.year)}</b></td><td><b>${esc(s.currency||'')} ${b.amount}</b></td><td>${esc(b.method)}</td><td><small>${esc(b.note||'-')}</small></td><td><b>${esc(b.next_due_after||'-')}</b></td><td>${planStatusBadge(b,todayStr)}</td><td>${renderPlanRowActions(s.id,b,`${b.month} ${b.year}`)}</td></tr>`).join('')||'<tr><td colspan="9">No bought plans recorded yet.</td></tr>'}</table></div>`;
};

window._saSwitchOv=function(tab,el){
  $$('#sa-ov-tabs .tab').forEach(t=>t.classList.remove('active'));if(el)el.classList.add('active');
  const d=window._saOverviewData,box=$('#sa-ov-body');if(!d||!box)return;
  if(tab==='pending'){
    box.innerHTML=`<h3>🆕 New Signups Awaiting Verification (${d.pendingSignups.length})</h3><div class="table-wrap"><table><tr><th>Ref / Logo</th><th>School & Contact</th><th>Plan, Trx & Screenshot</th><th>Action</th></tr>${d.pendingSignups.map((p,i)=>`<tr><td><b>${esc(p.ref_code)}</b><br>${p.logo?`<img src="${p.logo}" style="width:42px;height:42px;object-fit:contain;border-radius:8px;border:1px solid #ddd;">`:'<small>No Logo</small>'}</td><td><b>${esc(p.name)}</b> (${esc(p.slug)})<br><small>Admin: ${esc(p.admin_user)} • 📞 ${esc(p.phone||'-')} • ✉️ ${esc(p.email||'-')}</small></td><td><span class="badge info">${esc(p.billing_cycle)}</span> <b>${esc(p.currency)} ${p.amount}</b><br><small>${esc(p.pay_method)} • <code>${esc(p.trx_id||'-')}</code></small>${p.proof_image?`<br><button class="btn-xs" style="margin-top:4px;" onclick="window._saViewProofImg(window._saOverviewData.pendingSignups[${i}].proof_image,'${esc(p.name)}')">🖼️ Screenshot</button>`:''}</td><td style="display:flex;gap:6px;flex-wrap:wrap;"><button class="green btn-xs" onclick="window._saApproveSignup(${p.id})">✅ Verify & Build APK</button><button class="red btn-xs" onclick="window._saRejectSignup(${p.id})">✕</button></td></tr>`).join('')||'<tr><td colspan="4">No pending signups.</td></tr>'}</table></div><h3 style="margin-top:18px;">💳 Renewal Requests (${d.renewalRequests.length})</h3><div class="table-wrap"><table><tr><th>Date</th><th>School</th><th>Plan</th><th>Amount, Trx & Screenshot</th><th>Action</th></tr>${d.renewalRequests.map((r,i)=>`<tr><td>${esc((r.created_at||'').slice(0,10))}</td><td><b>${esc(r.school_name)}</b></td><td>${esc(r.billing_cycle||'monthly')}</td><td><b>${esc(r.currency)} ${r.amount}</b><br><small>${esc(r.method)} • <code>${esc(r.trx_id)}</code></small>${r.proof_image?`<br><button class="btn-xs" style="margin-top:4px;" onclick="window._saViewProofImg(window._saOverviewData.renewalRequests[${i}].proof_image,'${esc(r.school_name)}')">🖼️ Screenshot</button>`:''}</td><td><button class="green btn-xs" onclick="window._saApproveRenew(${r.id})">✅ Approve</button> <button class="red btn-xs" onclick="window._saRejectRenew(${r.id})">✕</button></td></tr>`).join('')||'<tr><td colspan="5">None</td></tr>'}</table></div>`;
  }else if(tab==='paid'){
    const list=d.paidSchools||[];
    box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;"><div style="display:flex;gap:8px;align-items:center;flex:1;min-width:260px;"><label class="m0" style="white-space:nowrap;"><b>🏫 Select School:</b></label><select id="sa-ov-school-sel" class="custom-select m0" onchange="window._saSelectOverviewSchool(this.value)">${list.map((s,i)=>`<option value="${s.id}" ${Number(s.id)===Number(window._saasState.saSelectedSchoolId)?'selected':''}>#${i+1} ${esc(s.name)} (${esc(s.slug)}) — ${esc(s.status)} | Exp: ${esc(s.next_due_date||'-')}</option>`).join('')||'<option value="">No schools</option>'}</select></div><button class="btn-xs" onclick="window._saRebuildAllApks()">🔄 Rebuild All School APKs</button></div><div id="sa-sel-school-detail" style="margin-bottom:18px;"></div><h3>📋 Sequential School Directory (${list.length})</h3><div class="table-wrap"><table><tr><th>#</th><th>School</th><th>Active Plan & Bought Count</th><th>Paid / Expiry</th><th>Status / APK</th><th>Quick Actions</th></tr>${list.map((s,i)=>`<tr style="${Number(s.id)===Number(window._saasState.saSelectedSchoolId)?'background:#FAF6EC;':''}"><td><b>${i+1}</b></td><td><b>${esc(s.name)}</b><br><small>${esc(s.slug)} • Ref: ${esc(s.ref_code||'-')} • 📞 ${esc(s.phone||'-')}</small></td><td><span class="badge info">${esc(d.pricing?.[s.system_type]?.label||s.system_type||'PK_BOARDS')}</span><br><small>${esc(s.plan_cycle||'monthly')} • <b>${esc(s.currency||'Rs.')} ${s.monthly_fee||0}</b> • Plans: <b>${(s.bought_plans||[]).length}</b></small></td><td>Paid: ${esc(s.last_paid_date||'-')}<br>Exp: <b>${esc(s.next_due_date||'-')}</b></td><td><span class="badge ${s.status==='active'?'ok':'lock'}">${esc(s.status)} (${esc(s.plan_status||'-')})</span><br><small>APK: ${esc(s.apk_status||'none')}</small></td><td style="display:flex;gap:4px;flex-wrap:wrap;"><button class="green btn-xs" onclick="document.getElementById('sa-ov-school-sel').value='${s.id}';window._saSelectOverviewSchool(${s.id});document.getElementById('sa-sel-school-detail')?.scrollIntoView({behavior:'smooth'});">📋 Select & View Plans</button><button class="${s.status==='active'?'red':'green'} btn-xs" onclick="toggleSchoolStatus(${s.id},'${s.status}').then(()=>renderSaasOverview('paid'))">${s.status==='active'?'🔒 Lock':'🔓 Unlock'}</button><button class="btn-xs" onclick="window._saManageSchoolModal(${s.id})">⚙️ Subscribe</button></td></tr>`).join('')||'<tr><td colspan="6">None</td></tr>'}</table></div>`;
    window._saRenderSelectedSchoolPanel();
  }else if(tab==='records'){
    const todayStr=today();
    box.innerHTML=`<div class="table-wrap"><table><tr><th>#</th><th>Start Date</th><th>School</th><th>Plan</th><th>Amount</th><th>Method</th><th>Ref / Trx</th><th>End Date</th><th>Status</th><th>Action</th></tr>${(d.allPayments||[]).map((p,i)=>`<tr><td>${i+1}</td><td>${esc(p.paid_date)}</td><td><b>${esc(p.school_name)}</b></td><td>${esc(p.month)} ${esc(p.year)}</td><td><b>${p.amount}</b></td><td>${esc(p.method)}</td><td><small>${esc(p.note||'-')}</small></td><td><b>${esc(p.next_due_after||'-')}</b></td><td>${planStatusBadge(p,todayStr)}</td><td style="display:flex;gap:4px;flex-wrap:wrap;">${renderPlanRowActions(p.school_id,p,`${p.school_name} - ${p.month}`)}<button class="btn-xs" onclick="window._saasPrintSubInvoice(${i},true)">🧾</button></td></tr>`).join('')||'<tr><td colspan="10">No records yet.</td></tr>'}</table></div>`;
  }else{
    box.innerHTML=`<div class="table-wrap"><table><tr><th>#</th><th>School</th><th>Plan Taken</th><th>Trial Expires</th><th>Status</th><th>Actions</th></tr>${d.trialSchools.map((s,i)=>`<tr><td>${i+1}</td><td><b>${esc(s.name)}</b> (${esc(s.slug)})<br><small>📞 ${esc(s.phone||'-')} • ✉️ ${esc(s.email||'-')}</small></td><td><span class="badge info">${esc(s.system_type||'PK_BOARDS')}</span><br><small>${esc(s.currency||'Rs.')} ${s.monthly_fee||0}</small></td><td>${esc((s.trial_ends_at||'-').replace('T',' ').slice(0,16))}</td><td><span class="badge ${s.status==='active'?'leave':'lock'}">${esc(s.status)}</span></td><td style="display:flex;gap:4px;"><button class="green btn-xs" onclick="window._saManageSchoolModal(${s.id})">⚙️ Subscribe</button><button class="red btn-xs" onclick="window._saDirectUnsubscribe(${s.id},'${esc(s.name)}')">🚫 Unsub</button><button class="btn-xs" onclick="window._saOpenSchoolDataStats(${s.id})">🗂️ Data</button><button class="btn-xs" onclick="window._saInspectFullSchool(${s.id})">📋 A-Z</button><button class="red btn-xs" onclick="deleteSchoolFromSuperAdmin(${s.id},'${esc(s.name)}','')">🗑️</button></td></tr>`).join('')||'<tr><td colspan="6">None</td></tr>'}</table></div>`;
  }
};

window._saRebuildAllApks=async()=>{toast('Starting APK rebuild for all active schools...','info');toast((await call('POST','/saas/superadmin/rebuild-all-apks')).message);};
window._saApproveSignup=async id=>{toast('Creating DB & APK...','info');toast((await call('POST',`/saas/superadmin/pending-signup/${id}/approve`)).message);renderSaasOverview();pollPortalAlerts();};
window._saRejectSignup=async id=>{await call('POST',`/saas/superadmin/pending-signup/${id}/reject`);toast('Rejected');renderSaasOverview();pollPortalAlerts();};
window._saApproveRenew=async id=>{toast('Approving...','info');toast((await call('POST',`/saas/superadmin/payments/${id}/approve`)).message);renderSaasOverview();pollPortalAlerts();};
window._saRejectRenew=async id=>{await call('POST',`/saas/superadmin/payments/${id}/reject`);toast('Rejected');renderSaasOverview();pollPortalAlerts();};
window._saBuildApkQuick=async id=>{toast('Starting APK...','info');try{toast((await call('POST',`/saas/superadmin/school/${id}/build-apk`)).message);}catch(e){}};
window._saInspectFullSchool=async id=>{
  const b=$('#sa-body');b.innerHTML='<div class="card">Loading A-Z Record...</div>';
  const d=await call('GET',`/saas/superadmin/school/${id}/full-record`),s=d.school,todayStr=today();
  b.innerHTML=`<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;"><div><h2 class="m0">📋 ${esc(s.name)}</h2><small>${esc(s.slug)} • Ref: ${esc(s.ref_code||'-')} • ${esc(s.system_type)} (${esc(s.plan_cycle||'monthly')}) • 📞 ${esc(s.phone||'-')} • ✉️ ${esc(s.email||'-')}</small></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="${s.status==='active'?'red':'green'} btn-xs" onclick="toggleSchoolStatus(${s.id},'${s.status}').then(()=>window._saInspectFullSchool(${s.id}))">${s.status==='active'?'🔒 Lock':'🔓 Unlock'}</button><button class="green btn-xs" onclick="window._saManageSchoolModal(${s.id})">⚙️ Subscribe / Date</button><button class="btn-xs" onclick="window._saOpenSchoolDataStats(${s.id})">🗂️ Data & Chats</button><button class="btn-xs" onclick="downloadSchoolFullData(${s.id},'${esc(s.name)}')">📥 Full Backup</button><button class="btn-xs" onclick="window._saBuildApkQuick(${s.id})">📱 Build APK</button><a href="/api/saas/qr/${esc(s.slug)}?download=1" download class="badge info" style="text-decoration:none;padding:8px 12px;">⬇️ QR</a><button class="gray btn-xs" onclick="renderSaasOverview('paid')">← Back</button></div></div><div class="stat-summary-bar"><div class="stat-chip"><small>Admins</small><b>${d.admins.length}</b></div><div class="stat-chip"><small>Teachers</small><b>${d.teachers.length}</b></div><div class="stat-chip"><small>Students</small><b>${d.students.length}</b></div><div class="stat-chip"><small>Bought Plans</small><b>${d.billingHistory.length}</b></div></div><h3>📜 Bought Plans (${d.billingHistory.length})</h3><div class="table-wrap"><table><tr><th>#</th><th>Start Date</th><th>Plan</th><th>Amount</th><th>Method</th><th>End Date</th><th>Status</th><th>Action</th></tr>${d.billingHistory.map((p,i)=>`<tr><td>${i+1}</td><td>${esc(p.paid_date)}</td><td><b>${esc(p.month)} ${esc(p.year)}</b></td><td><b>${esc(s.currency||'')} ${p.amount}</b></td><td>${esc(p.method)}</td><td><b>${esc(p.next_due_after||'-')}</b></td><td>${planStatusBadge(p,todayStr)}</td><td>${renderPlanRowActions(s.id,p,`${p.month} ${p.year}`)}</td></tr>`).join('')||'<tr><td colspan="8">None</td></tr>'}</table></div><h3>👑 Admins</h3><div class="table-wrap"><table><tr><th>Name</th><th>User</th><th>Saved Password</th><th>Action</th></tr>${d.admins.map(a=>`<tr><td>${esc(a.name)}</td><td><code>${esc(a.user)}</code></td><td>${a.pass_plain?`<code>${esc(a.pass_plain)}</code> <button class="btn-xs" onclick="window._saCopyText('${esc(a.pass_plain)}')">📋</button>`:'<small>Captures on login</small>'}</td><td><button class="btn-xs" onclick="window._saQuickSetPass(${s.id},'Admin',${a.id},'${esc(a.user)}')">🔑 Set Pass</button></td></tr>`).join('')||'<tr><td colspan="4">None</td></tr>'}</table></div><h3>👨‍🏫 Teachers</h3><div class="table-wrap"><table><tr><th>Name</th><th>User</th><th>Phone</th><th>Saved Password</th><th>Manage</th></tr>${d.teachers.map(t=>`<tr><td>${esc(t.name)}</td><td><code>${esc(t.email)}</code></td><td>${esc(t.phone||'-')}</td><td>${t.pass_plain?`<code>${esc(t.pass_plain)}</code> <button class="btn-xs" onclick="window._saCopyText('${esc(t.pass_plain)}')">📋</button>`:'<small>Captures on login</small>'}</td><td style="display:flex;gap:4px;"><button class="green btn-xs" onclick="window._saViewTeacherFull(${s.id},${t.id})">⚙️ Manage</button><button class="btn-xs" onclick="window._saQuickSetPass(${s.id},'Teacher',${t.id},'${esc(t.email)}')">🔑 Pass</button></td></tr>`).join('')||'<tr><td colspan="5">None</td></tr>'}</table></div><h3>🎓 Students</h3><div class="table-wrap"><table><tr><th>Name</th><th>Parent</th><th>Class / Roll</th><th>Login Key</th><th>Manage</th></tr>${d.students.map(st=>`<tr><td>${esc(st.name)}</td><td>${esc(st.parent_name||'-')}</td><td>${esc(st.class)} / ${esc(st.roll||'-')}</td><td><code>${esc(st.cnic||'-')}</code></td><td><button class="green btn-xs" onclick="window._saViewStudentFull(${s.id},${st.id})">⚙️ Manage</button></td></tr>`).join('')||'<tr><td colspan="5">None</td></tr>'}</table></div></div>`;
};

async function renderSaasPaymentsConfig(){
  const b=$('#sa-body');b.innerHTML='<div class="card">Loading Gateways...</div>';
  const cfg=await call('GET','/saas/superadmin/config');window._saSaasCfg=cfg;const list=cfg.custom_payments||[];
  b.innerHTML=`<div class="sa-hero-head"><div><h2>💳 Foreign & Local Gateways + Country Modes</h2><small>Select Manual Only, Auto (Polar/Paddle) Only, or Both + Pick Exact Methods per Country</small></div><button class="green btn-xs" onclick="window._saOpenPayMethodModal(-1)">➕ Add Custom Gateway</button></div><div class="card"><div class="row theme-filter-bar"><div><label>Platform URL (Domain for APKs)</label><input id="scfg-url" class="custom-input" value="${esc(cfg.platform_url||location.origin)}"></div><div><label>Trial Hours</label><input id="scfg-trial" type="number" class="custom-input" value="${cfg.trial_hours||24}"></div><div><label>Demo Timer (Min)</label><input id="scfg-demo" type="number" class="custom-input" value="${cfg.demo_minutes||60}"></div><div><label>Log Retention (Days)</label><input id="scfg-logdays" type="number" class="custom-input" value="${cfg.log_retention_days||30}"></div></div><div class="doc-card" style="background:#FAF5E8;border-color:var(--gold-primary);"><div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center;"><label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;"><input type="checkbox" id="scfg-freetrial" ${cfg.free_trial_enabled?'checked':''} onchange="window._saQuickToggleTrial(this.checked)"><span><b>24h Free Trial:</b> <span class="badge ${cfg.free_trial_enabled?'ok':'lock'}">${cfg.free_trial_enabled?'ON':'PAID ONLY'}</span></span></label><label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;"><input type="checkbox" id="scfg-autolock" ${cfg.auto_lock_expired?'checked':''}> <span>Auto-Lock Expired Schools</span></label></div><button class="red btn-xs" onclick="window._saRunCleanup()">🧹 Run Cleanup</button></div><h3>🌐 All Gateways (EasyPaisa, JazzCash, Bank, Polar, Paddle, Binance, PayPal, Payoneer, Custom)</h3><div class="table-wrap"><table><tr><th>Gateway</th><th>Scope</th><th>Fields / Link</th><th>Status</th><th>Actions</th></tr>${list.map((m,idx)=>`<tr><td><b>${esc(m.title)}</b></td><td><select class="custom-select m0" style="padding:5px 28px 5px 10px;font-size:12px;" onchange="window._saChangeScope(${idx},this.value)"><option value="PK" ${m.scope==='PK'?'selected':''}>🇵🇰 Pakistan</option><option value="US" ${m.scope==='US'?'selected':''}>🇺🇸 USA Only</option><option value="ME" ${m.scope==='ME'?'selected':''}>🇦🇪 Middle East</option><option value="UK" ${m.scope==='UK'?'selected':''}>🇬🇧 UK Only</option><option value="IN" ${m.scope==='IN'?'selected':''}>🇮🇳 India Only</option><option value="GLOBAL" ${m.scope==='GLOBAL'?'selected':''}>🌍 All Foreign</option><option value="ALL" ${m.scope==='ALL'?'selected':''}>🌐 All Countries</option></select></td><td>${m.checkout_url?`<div><small>🔗 ${esc(m.checkout_url)}</small></div>`:''}${(m.fields||[]).map(f=>`<div style="font-size:12px;"><b>${esc(f.label)}:</b> <code>${esc(f.value)}</code></div>`).join('')}</td><td><button class="${m.enabled?'green':'gray'} btn-xs" onclick="window._saTogglePayMethod(${idx})">${m.enabled?'✅ ON':'⭕ OFF'}</button></td><td style="display:flex;gap:4px;"><button class="btn-xs" onclick="window._saOpenPayMethodModal(${idx})">✏️ Edit</button><button class="red btn-xs" onclick="window._saDelPayMethod(${idx})">🗑️</button></td></tr>`).join('')}</table></div><div class="row theme-filter-bar"><div><label>Polar Webhook Secret</label><input id="scfg-psec" type="password" class="custom-input" value="${esc(cfg.polar_webhook_secret||'')}" placeholder="whsec_..."></div><div><label>Paddle Webhook Secret</label><input id="scfg-padsec" type="password" class="custom-input" value="${esc(cfg.paddle_webhook_secret||'')}" placeholder="pdl_ntfset_..."></div></div><h3>💰 Country Pricing (1 Month, 6 Months, 1 Year) + Mode + Allowed Methods</h3><div class="table-wrap"><table><tr><th>Region & Allowed Gateways</th><th>Mode</th><th>Currency</th><th>1 Mo / 6 Mo / 1 Yr</th><th>Polar / Paddle Checkout Links</th></tr>${Object.entries(cfg.pricing).map(([k,p])=>{const am=Array.isArray(p.allowed_methods)?p.allowed_methods:[],isPkC=(p.country||(k.startsWith('PK')?'PK':'INTL'))==='PK';return `<tr><td><b>${esc(p.label)}</b><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px;">${list.filter(m=>m.enabled).map(m=>{const defMatch=m.scope==='ALL'||(m.scope==='GLOBAL'&&!isPkC)||m.scope===p.country,chk=am.length?am.includes(m.id):defMatch;return `<label style="display:inline-flex;align-items:center;gap:4px;font-size:11px;margin:0;"><input type="checkbox" class="scfg-am" data-key="${k}" value="${esc(m.id)}" ${chk?'checked':''}> ${esc(m.title)}</label>`;}).join('')}</div></td><td><select class="scfg-pmode custom-select m0" data-key="${k}" style="padding:6px 26px 6px 8px;font-size:12px;"><option value="manual" ${p.checkout_mode==='manual'?'selected':''}>Manual Only</option><option value="auto" ${p.checkout_mode==='auto'?'selected':''}>Auto Only</option><option value="both" ${(!p.checkout_mode||p.checkout_mode==='both')?'selected':''}>Both</option></select></td><td><input class="scfg-pcur custom-input m0" data-key="${k}" value="${esc(p.currency)}"></td><td><input type="number" class="scfg-pamt custom-input m0" data-key="${k}" value="${p.price}" placeholder="1M" style="margin-bottom:4px!important;"><input type="number" class="scfg-p6amt custom-input m0" data-key="${k}" value="${p.six_month_price||Math.round(p.price*5.2)}" placeholder="6M" style="margin-bottom:4px!important;"><input type="number" class="scfg-pyamt custom-input m0" data-key="${k}" value="${p.yearly_price||p.price*10}" placeholder="1Y"></td><td><input class="scfg-purl custom-input m0" data-key="${k}" value="${esc(p.polar_url||'')}" placeholder="Polar 1M" style="margin-bottom:3px!important;"><input class="scfg-p6url custom-input m0" data-key="${k}" value="${esc(p.polar_6m_url||'')}" placeholder="Polar 6M" style="margin-bottom:3px!important;"><input class="scfg-pyurl custom-input m0" data-key="${k}" value="${esc(p.polar_yearly_url||'')}" placeholder="Polar 1Y" style="margin-bottom:3px!important;"><input class="scfg-padurl custom-input m0" data-key="${k}" value="${esc(p.paddle_url||'')}" placeholder="Paddle 1M" style="margin-bottom:3px!important;"><input class="scfg-pad6url custom-input m0" data-key="${k}" value="${esc(p.paddle_6m_url||'')}" placeholder="Paddle 6M" style="margin-bottom:3px!important;"><input class="scfg-padyurl custom-input m0" data-key="${k}" value="${esc(p.paddle_yearly_url||'')}" placeholder="Paddle 1Y"></td></tr>`;}).join('')}</table></div><button class="green w-100" onclick="window._saSaveSaasConfig()">💾 Save All Settings</button></div>`;
}
window._saQuickToggleTrial=async isOn=>{const cfg=JSON.parse(JSON.stringify(window._saSaasCfg||{}));cfg.free_trial_enabled=!!isOn;await call('PUT','/saas/superadmin/config',cfg);toast(isOn?'✅ Free Trial ON!':'🔒 Paid Only!');renderSaasPaymentsConfig();};
window._saChangeScope=async(idx,val)=>{const cfg=JSON.parse(JSON.stringify(window._saSaasCfg||{}));if(cfg.custom_payments[idx]){cfg.custom_payments[idx].scope=val;await call('PUT','/saas/superadmin/config',cfg);window._saSaasCfg=cfg;toast('Updated!');}};
window._saTogglePayMethod=async idx=>{const cfg=JSON.parse(JSON.stringify(window._saSaasCfg||{}));if(cfg.custom_payments[idx])cfg.custom_payments[idx].enabled=!cfg.custom_payments[idx].enabled;await call('PUT','/saas/superadmin/config',cfg);renderSaasPaymentsConfig();};
window._saDelPayMethod=async idx=>{const cfg=JSON.parse(JSON.stringify(window._saSaasCfg||{}));cfg.custom_payments.splice(idx,1);await call('PUT','/saas/superadmin/config',cfg);renderSaasPaymentsConfig();};
window._saOpenPayMethodModal=(editIdx=-1)=>{
  const cfg=window._saSaasCfg||{},ex=editIdx>=0?(cfg.custom_payments||[])[editIdx]:null,fields=ex&&Array.isArray(ex.fields)&&ex.fields.length?ex.fields:[{label:'Account / Pay ID',value:''}];
  openModalBox(`<h3 style="margin-top:0;">${ex?'✏️ Edit Gateway':'➕ Add Payment Method'}</h3><label>Country Scope</label><select id="pm-scope" class="custom-select"><option value="PK" ${ex?.scope==='PK'?'selected':''}>🇵🇰 Pakistan</option><option value="US" ${ex?.scope==='US'?'selected':''}>🇺🇸 USA Only</option><option value="ME" ${ex?.scope==='ME'?'selected':''}>🇦🇪 Middle East</option><option value="UK" ${ex?.scope==='UK'?'selected':''}>🇬🇧 UK Only</option><option value="IN" ${ex?.scope==='IN'?'selected':''}>🇮🇳 India Only</option><option value="GLOBAL" ${ex?.scope==='GLOBAL'?'selected':''}>🌍 All Foreign</option><option value="ALL" ${ex?.scope==='ALL'?'selected':''}>🌐 All Countries</option></select><label>Title</label><input id="pm-title" class="custom-input" value="${esc(ex?.title||'')}" placeholder="e.g. Polar.sh, Paddle, Binance Pay, PayPal"><label>Checkout Link (Optional)</label><input id="pm-url" class="custom-input" value="${esc(ex?.checkout_url||'')}" placeholder="https://..."><div style="display:flex;justify-content:space-between;align-items:center;margin:8px 0;"><label class="m0">Custom Fields</label><button type="button" class="btn-xs" onclick="window._saAddCustomFieldRow()">➕ Add Field</button></div><div id="pm-fields-wrap">${fields.map(f=>`<div class="pm-field-row" style="display:flex;gap:6px;margin-bottom:6px;align-items:center;"><input class="pm-flbl custom-input m0" value="${esc(f.label)}" placeholder="Label"><input class="pm-fval custom-input m0" value="${esc(f.value)}" placeholder="Value"><button type="button" class="red btn-xs" onclick="this.parentElement.remove()">✕</button></div>`).join('')}</div><button class="green w-100" style="margin-top:10px;" onclick="window._saSavePayMethod(${editIdx})">💾 Save</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:6px;">Cancel</button>`,'520px');
};
window._saAddCustomFieldRow=()=>{const w=$('#pm-fields-wrap');if(w)w.insertAdjacentHTML('beforeend',`<div class="pm-field-row" style="display:flex;gap:6px;margin-bottom:6px;align-items:center;"><input class="pm-flbl custom-input m0" placeholder="Label"><input class="pm-fval custom-input m0" placeholder="Value"><button type="button" class="red btn-xs" onclick="this.parentElement.remove()">✕</button></div>`);};
window._saSavePayMethod=async editIdx=>{
  const cfg=JSON.parse(JSON.stringify(window._saSaasCfg||{})),title=$('#pm-title').value.trim();if(!title)return toast('Title required','error');
  const fields=[];$$('.pm-field-row').forEach(r=>{const l=r.querySelector('.pm-flbl')?.value.trim(),v=r.querySelector('.pm-fval')?.value.trim();if(l||v)fields.push({label:l||'Details',value:v||''});});
  const obj={id:editIdx>=0?cfg.custom_payments[editIdx].id:('cp_'+Date.now()),scope:$('#pm-scope').value,gateway:title.toLowerCase().includes('polar')?'polar':title.toLowerCase().includes('paddle')?'paddle':'custom',type:$('#pm-url').value.trim()?'checkout_link':'manual',title,checkout_url:$('#pm-url').value.trim(),fields,enabled:editIdx>=0?cfg.custom_payments[editIdx].enabled:true};
  cfg.custom_payments=cfg.custom_payments||[];if(editIdx>=0)cfg.custom_payments[editIdx]=obj;else cfg.custom_payments.push(obj);
  await call('PUT','/saas/superadmin/config',cfg);$('.modal-overlay').remove();toast('✅ Saved!');renderSaasPaymentsConfig();
};
window._saSaveSaasConfig=async()=>{
  const cfg=JSON.parse(JSON.stringify(window._saSaasCfg||{}));
  cfg.platform_url=$('#scfg-url').value.trim();cfg.free_trial_enabled=!!$('#scfg-freetrial').checked;cfg.trial_hours=Number($('#scfg-trial').value)||24;cfg.demo_minutes=Number($('#scfg-demo').value)||60;cfg.log_retention_days=Number($('#scfg-logdays').value)||30;cfg.auto_lock_expired=!!$('#scfg-autolock').checked;cfg.polar_webhook_secret=$('#scfg-psec').value.trim();cfg.paddle_webhook_secret=$('#scfg-padsec').value.trim();
  $$('.scfg-pcur').forEach(inp=>{const k=inp.dataset.key;if(cfg.pricing[k]){cfg.pricing[k].checkout_mode=document.querySelector(`.scfg-pmode[data-key="${k}"]`).value;cfg.pricing[k].currency=inp.value.trim();cfg.pricing[k].price=Number(document.querySelector(`.scfg-pamt[data-key="${k}"]`).value)||0;cfg.pricing[k].six_month_price=Number(document.querySelector(`.scfg-p6amt[data-key="${k}"]`).value)||0;cfg.pricing[k].yearly_price=Number(document.querySelector(`.scfg-pyamt[data-key="${k}"]`).value)||0;cfg.pricing[k].polar_url=document.querySelector(`.scfg-purl[data-key="${k}"]`).value.trim();cfg.pricing[k].polar_6m_url=document.querySelector(`.scfg-p6url[data-key="${k}"]`).value.trim();cfg.pricing[k].polar_yearly_url=document.querySelector(`.scfg-pyurl[data-key="${k}"]`).value.trim();cfg.pricing[k].paddle_url=document.querySelector(`.scfg-padurl[data-key="${k}"]`).value.trim();cfg.pricing[k].paddle_6m_url=document.querySelector(`.scfg-pad6url[data-key="${k}"]`).value.trim();cfg.pricing[k].paddle_yearly_url=document.querySelector(`.scfg-padyurl[data-key="${k}"]`).value.trim();cfg.pricing[k].allowed_methods=Array.from(document.querySelectorAll(`.scfg-am[data-key="${k}"]:checked`)).map(x=>x.value);}});
  await call('PUT','/saas/superadmin/config',cfg);toast('✅ Saved!');
};
window._saRunCleanup=async()=>{toast('Cleaning...','info');toast('✅ Done! '+((await call('POST','/saas/superadmin/run-cleanup')).summary?.join(', ')||''));};

async function renderSaasBoardsAndDemo(){
  const b=$('#sa-body');b.innerHTML='<div class="card">Loading...</div>';
  const d=await call('GET','/saas/superadmin/overview'),ds=d.demoStats,dr=d.demoRow;
  b.innerHTML=`<div class="card"><h2>🧪 Live Demo Monitor</h2><p>Students: <b>${ds.students}</b> • Teachers: <b>${ds.teachers}</b> • Records: <b>${ds.records}</b></p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;">${dr?`<button class="green btn-xs" onclick="window._saInspectFullSchool(${dr.id})">📋 Inspect Demo</button>`:''}<button class="red btn-xs" onclick="call('POST','/saas/superadmin/demo-reset').then(()=>{toast('Reset!');renderSaasBoardsAndDemo();})">🔄 Reset Demo</button></div><h2>📚 Test Any Country/Board Inside Default School</h2>${d.boards.map(bd=>`<div class="doc-card" style="display:block;"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:6px;"><b style="color:var(--theme-mid);">${esc(bd.label)}</b><span class="badge info">${esc(bd.currency)} • ${esc(bd.id_label)}</span></div><div style="font-size:12px;"><b>Classes:</b> ${esc(bd.classes.join(', '))}</div><div style="font-size:12px;margin-top:3px;"><b>Exams:</b> ${esc(bd.exams.slice(0,8).join(', '))}...</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;"><button class="green btn-xs" onclick="window._saTestDefaultPortal('${bd.key}','Admin')">👑 Admin</button><button class="btn-xs" onclick="window._saTestDefaultPortal('${bd.key}','Teacher')">👨‍🏫 Teacher</button><button class="gray btn-xs" onclick="window._saTestDefaultPortal('${bd.key}','Parent')">👨‍👩‍👧 Parent</button></div></div>`).join('')}</div>`;
}
window._saTestDefaultPortal=async(system_type,role)=>{toast(`Opening ${role} (${system_type})...`,'info');const r=await call('POST','/saas/superadmin/test-default-portal',{system_type,role});token=r.token;sess={role:r.role,name:r.name,id:r.id,school:r.school||'default'};setSchoolSlug(sess.school);sessionStorage.setItem('token',token);sessionStorage.setItem('sess',JSON.stringify(sess));await loadBgLogo();if(role!=='Parent')await loadAllSubjects();if(role==='Admin')adminPanel();else if(role==='Teacher')teacherPanel();else parentPanel();showWelcomeAnimation(role,r.name);};

function shouldShowSaasLanding(){return!token&&!(new URLSearchParams(location.search).get('school')||'').trim();}
function renderMediaEmbed(m,idx){
  const src=m.media_data||m.media_url||'';
  if(m.media_type==='image')return `<img src="${esc(src)}" alt="${esc(m.title)}" style="cursor:zoom-in;" title="Click to Zoom" onclick="window._saasZoomMedia(${idx})">`;
  if(src.includes('youtube.com/watch?v='))return `<iframe height="220" src="https://www.youtube.com/embed/${esc(src.split('v=')[1].split('&')[0])}" frameborder="0" allowfullscreen></iframe>`;
  if(src.includes('youtu.be/'))return `<iframe height="220" src="https://www.youtube.com/embed/${esc(src.split('youtu.be/')[1].split('?')[0])}" frameborder="0" allowfullscreen></iframe>`;
  return `<video controls src="${esc(src)}"></video>`;
}
window._saasZoomMedia=idx=>{const m=(window._saasMediaList||[])[idx];if(!m)return;const src=m.media_data||m.media_url||'';openModalBox(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;"><h3 class="m0">🖼️ ${esc(m.title)}</h3><div style="display:flex;gap:6px;"><button class="btn-xs" onclick="const im=$('#sf-zoom-img');if(im){const z=im.dataset.z==='1';im.style.transform=z?'scale(1)':'scale(1.85)';im.style.cursor=z?'zoom-in':'zoom-out';im.dataset.z=z?'0':'1';}">🔍 Toggle Zoom</button><button class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">✕ Close</button></div></div><div style="overflow:auto;max-height:76vh;text-align:center;background:#0F172A;border-radius:12px;padding:10px;"><img id="sf-zoom-img" data-z="0" src="${esc(src)}" style="max-width:100%;max-height:70vh;object-fit:contain;transition:transform .25s ease;transform-origin:center center;cursor:zoom-in;" onclick="const z=this.dataset.z==='1';this.style.transform=z?'scale(1)':'scale(1.85)';this.style.cursor=z?'zoom-in':'zoom-out';this.dataset.z=z?'0':'1';"></div>${m.description?`<p style="font-size:13px;color:#475569;margin:8px 0 0;text-align:center;">${esc(m.description)}</p>`:''}`,'860px');};
window._saasOpenLegalModal=kind=>{
  const body=kind==='privacy'?`<p><b>Data Isolation:</b> Each subscribed school receives a dedicated cloud database with encrypted credentials and role-based access control.</p><p><b>Zero Third-Party Selling:</b> Student, parent, teacher, and financial records belong exclusively to your institution.</p>`:kind==='sla'?`<p><b>99.9% Cloud Uptime:</b> Hosted on globally distributed edge & isolated cloud database infrastructure with instant portal & APK sync.</p><p><b>Auto-Updating APKs:</b> Platform improvements roll out automatically across your school portals & Android apps.</p>`:`<p><b>SaaS Subscription:</b> Subscriptions run on 1-Month, 6-Month, or 1-Year cycles. Schools may cancel or re-subscribe anytime with their Portal ID.</p><p><b>Support:</b> Official support via Live Desk & WhatsApp (+923360905180).</p>`;
  openModalBox(`<h3 style="margin-top:0;">${kind==='privacy'?'🔒 Privacy Policy':kind==='sla'?'⚡ Cloud SLA & Status':'📜 Terms of Service'} — SchoolField Cloud</h3><div style="font-size:13px;line-height:1.6;color:#334155;">${body}</div><button class="green w-100" style="margin-top:12px;" onclick="this.closest('.modal-overlay').remove()">Close</button>`,'480px');
};

function paintSaasLanding(boot){
  const appEl=document.getElementById('app');if(!appEl)return;
  const pricing=boot?.pricing||FALLBACK_BOOT.pricing,curCountry=window._saasState.selectedCountry||'ALL',activeKey=window._saasState.selectedPreset||'PK_BOARDS',cycle=window._saasState.cycle||'monthly',trialOn=!!boot?.free_trial_enabled,logoSrc=boot?.brandLogo||'/icon-192.png',media=boot?.media||[],vDev=window._saasState.viewDevice||'pc';
  const sig=JSON.stringify({c:boot?.activeSchoolsCount,t:trialOn,l:logoSrc,cy:cycle,cc:curCountry,ak:activeKey,vd:vDev,m:media.length,p:Object.values(pricing).map(x=>x.price+'_'+x.six_month_price+'_'+x.yearly_price)});
  if(document.getElementById('saas-landing-page')&&window._saasBootSig===sig)return;
  window._saasBootSig=sig;
  const devMedia=media.filter(m=>m.view_type===vDev);window._saasMediaList=devMedia;
  const mediaHtml=devMedia.length?`<div class="media-grid">${devMedia.map((m,idx)=>`<div class="media-item">${renderMediaEmbed(m,idx)}<b style="display:block;margin-top:8px;font-size:13.5px;color:#153324;">${esc(m.title)}</b>${m.description?`<small style="color:#64748b;">${esc(m.description)}</small>`:''}</div>`).join('')}</div>`:`<div style="padding:28px;text-align:center;background:#F8FAFC;color:#153324;"><b>${vDev==='pc'?'🖥️ PC & Laptop Real-Glass Card Hub':'📱 Dedicated School Android .APK & Mobile View'}</b><p style="font-size:13px;color:#64748b;margin:6px 0 0;">Upload showcase screenshots & tour videos from SuperAdmin → Landing Media Manager!</p></div>`;

  appEl.innerHTML=`<div class="saas-page" id="saas-landing-page"><div class="saas-nav-wrap"><div class="saas-nav-inner"><div style="display:flex;align-items:center;gap:12px;"><div class="saas-logo-box"><img src="${esc(logoSrc)}" alt="SchoolField"></div><div><h2 class="m0" style="font-size:19px;color:#153324;">SchoolField Cloud</h2><small style="color:#68766B;font-weight:600;">Official Global School ERP + Branded Android App</small></div></div><div class="saas-nav-links"><a class="saas-simple-cap" onclick="document.getElementById('sec-demo')?.scrollIntoView({behavior:'smooth'})">Live Demo</a><a class="saas-simple-cap" onclick="document.getElementById('sec-packages')?.scrollIntoView({behavior:'smooth'})">Packages</a><a class="saas-simple-cap" onclick="document.getElementById('sec-showcase')?.scrollIntoView({behavior:'smooth'})">PC & Mobile</a><a class="saas-simple-cap" onclick="document.getElementById('sec-portals')?.scrollIntoView({behavior:'smooth'})">All Portals</a><a class="saas-simple-cap" onclick="document.getElementById('sec-contact')?.scrollIntoView({behavior:'smooth'})">Contact Us</a></div><div class="saas-nav-right"><select id="landing-country-sel" class="custom-select m0 saas-simple-cap" onchange="window._saasSwitchCountry(this.value)">${COUNTRY_PRESETS_UI.map(c=>`<option value="${c.code}" ${c.code===curCountry?'selected':''}>${c.label}</option>`).join('')}</select><button type="button" class="gray btn-xs saas-simple-cap" onclick="window._saasDemoLogin('Admin')">🧪 Live Demo</button><button type="button" class="gray btn-xs saas-simple-cap" onclick="window._saasOpenCheckStatusModal()">🔍 Order Status</button><button type="button" class="gray btn-xs saas-simple-cap" onclick="window._saasOpenClientSignIn()">🔐 Client Login</button><button type="button" class="gray btn-xs saas-simple-cap" onclick="window._saasOpenRegisterModal('direct_buy')">💎 Subscribe Now</button></div></div></div><div class="saas-wrap"><div class="saas-hero" id="sec-demo"><div class="saas-panel"><div class="saas-tag">✨ ${boot?.activeSchoolsCount||1}+ Active Schools • Add Unlimited Classes, Subjects, Exams & Grading!</div><div class="saas-h1">All-in-One School ERP & Branded Android App — Built for Every Country</div><p style="color:#5B6B60;font-size:14.5px;margin-bottom:14px;">Dedicated cloud database per school, custom logo Android APK & QR Code, flexible Daily/Period/Subject attendance, 5 result & voucher templates with Principal Signature & School Stamp, live support & complete accounting ledger.</p><div style="font-size:12px;font-weight:800;color:#19472F;">🧪 TRY 1-HOUR INTERACTIVE DEMO (CREATE STUDENTS, CHAT & TEST ALL 3 PORTALS):</div><div class="saas-demo-row"><button class="saas-demo-btn" onclick="window._saasDemoLogin('Admin')"><span style="font-size:22px;">👑</span><span>Admin Demo</span></button><button class="saas-demo-btn" onclick="window._saasDemoLogin('Teacher')"><span style="font-size:22px;">👨‍🏫</span><span>Teacher Demo</span></button><button class="saas-demo-btn" onclick="window._saasDemoLogin('Parent')"><span style="font-size:22px;">👨‍👩‍👧</span><span>Parent Demo</span></button></div><div><b style="font-size:13px;color:#153324;">🌐 Preview Any Country / Board Curriculum:</b><div class="saas-chip-list" id="saas-board-chips"></div><div class="saas-spec-box" id="saas-preset-preview"></div></div></div><div class="saas-plan-box" id="sec-pricing"><div><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><span style="font-size:12px;font-weight:700;color:#E5C878;text-transform:uppercase;">Selected Country Plan</span><div class="saas-cycle-toggle"><button type="button" class="saas-cycle-btn ${cycle==='monthly'?'active':''}" onclick="window._saasSetCycle('monthly',this)">1 Mo</button><button type="button" class="saas-cycle-btn ${cycle==='6months'?'active':''}" onclick="window._saasSetCycle('6months',this)">6 Mo</button><button type="button" class="saas-cycle-btn ${cycle==='yearly'?'active':''}" onclick="window._saasSetCycle('yearly',this)">1 Yr</button></div></div><div id="saas-price-display" style="font-size:34px;font-weight:800;color:#fff;margin:6px 0;"></div><div id="saas-plan-region-label" style="font-size:13px;color:#D2DDD6;margin-bottom:10px;"></div><div id="saas-plan-details" class="saas-plan-details"></div><div class="saas-wa-notice">💬 <b>Package Payment Support:</b> Whenever you complete a package payment, please make sure to chat with our company WhatsApp at <a href="https://wa.me/923360905180" target="_blank" rel="noopener">+923360905180</a> for instant verification & app setup!</div></div><div><button type="button" class="w-100" onclick="window._saasOpenRegisterModal('direct_buy')" style="background:linear-gradient(135deg,#E5C878,#C8A24A)!important;color:#133423!important;font-weight:800!important;margin-bottom:10px;">💎 Subscribe & Get Your App Now</button>${trialOn?`<button type="button" class="gray w-100" onclick="window._saasOpenRegisterModal('trial')" style="margin-bottom:10px;">⏳ Start ${boot?.trial_hours||24}-Hour Free Trial</button>`:''}<div style="text-align:center;font-size:11.5px;color:#CBD5E1;">⚡ Instant Verification Auto-Login & Reference Slip</div></div></div></div><h2 style="text-align:center;margin:28px 0 14px;" id="sec-packages">🌍 All Countries & Boards Packages (${cycle==='yearly'?'1 Year':cycle==='6months'?'6 Months':'1 Month'})</h2><div class="pkg-grid">${Object.entries(pricing).map(([k,p])=>{const amt=calcAmtClient(p,cycle);return `<div class="pkg-card"><div><span class="badge info">${esc(p.country)} • ${esc((p.checkout_mode||'both').toUpperCase())}</span><h3 style="margin:8px 0 4px;">${esc(p.label)}</h3><div style="font-size:26px;font-weight:800;color:#19472F;margin:8px 0;">${esc(p.currency)} ${Number(amt).toLocaleString()} <small style="font-size:12px;color:#64748b;">/${cycle==='yearly'?'yr':cycle==='6months'?'6mo':'mo'}</small></div><div style="font-size:12px;color:#64748b;margin-bottom:12px;">Cloud DB • Android .APK • QR Code • All 3 Portals</div></div><button class="green w-100" onclick="window._saasState.selectedPreset='${k}';window._saasOpenRegisterModal('direct_buy')">Subscribe ${esc(p.country)} →</button></div>`;}).join('')}</div><div class="showcase-box" id="sec-showcase"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;"><div><h2 class="m0">🖥️ PC & 📱 Mobile Interactive Showcase</h2><small style="color:#64748b;">Click any image to zoom in • Switch between Desktop Web Portal & Mobile App views</small></div><div style="display:flex;gap:8px;"><button class="${vDev==='pc'?'green':'gray'} btn-xs" onclick="window._saasState.viewDevice='pc';window._saasRepaintLanding()">🖥️ PC View</button><button class="${vDev==='mobile'?'green':'gray'} btn-xs" onclick="window._saasState.viewDevice='mobile';window._saasRepaintLanding()">📱 Mobile View</button></div></div>${vDev==='pc'?`<div class="frame-pc"><div class="frame-pc-bar"><span class="frame-pc-dot"></span><span class="frame-pc-dot"></span><span class="frame-pc-dot"></span><small style="color:#94A3B8;margin-left:8px;">SchoolField Cloud — Desktop View</small></div>${mediaHtml}</div>`:`<div class="frame-mobile"><div class="frame-mobile-notch"></div>${mediaHtml}</div>`}</div><h2 style="text-align:center;margin:28px 0 14px;" id="sec-portals">🧩 Complete A-to-Z Functions of All 3 Portals</h2><div class="portal-funcs-grid"><div class="portal-func-col"><h3 style="margin:0;color:#19472F;">👑 Admin Portal Functions</h3><ul><li><b>PC Glass Card Hub & Analytics:</b> Live attendance donut, class bars, fee progress & yearly income/expense charts.</li><li><b>Students & Admissions:</b> All Students view, Add & Country-Wise Bulk CSV Add, Promotion History, Portal Lock/Unlock.</li><li><b>3 Attendance Modes:</b> 1-Time Daily, Period-Wise (1..N), or Subject-Wise + Teacher Attendance.</li><li><b>Complete Finance & Payroll:</b> Fee Paid/Unpaid, 12-Month Grid, Teacher Salaries, Expenses, Extra Collections & Net Profit/Loss.</li><li><b>5 Result & 5 Voucher Designs:</b> Live preview, Principal Signature & School Stamp lines, A4/A5/80mm/58mm Print + WhatsApp Share.</li><li><b>Full Control:</b> Custom Classes, Subjects, Exams, Grading Criteria, Live Parent/Teacher Chat (Excel/Word/Notepad Export), Complaints, Broadcast Messages & PDF/Word Docs, Audit Notifications & Branded Android .APK + QR.</li></ul></div><div class="portal-func-col"><h3 style="margin:0;color:#19472F;">👨‍🏫 Teacher Portal Functions</h3><ul><li><b>Smart Attendance:</b> Mark Daily, Period-Wise, or Subject-Wise attendance matching school policy (past-date Admin password lock).</li><li><b>Daily Diary & Assignments:</b> Write class diaries, give marked or unmarked assignments, and print Daily Diary Vouchers.</li><li><b>Daily Tests & Term Exams:</b> Enter subject marks with live auto Total & Percentage calculation + Admin lock protection on saved marks.</li><li><b>My Activity & Exports:</b> Full filterable history by date, class, student, or type + 1-click Excel/Word/TXT export & Test Vouchers.</li><li><b>Communication:</b> View Admin announcements/documents & live chat directly with School Admin.</li></ul></div><div class="portal-func-col"><h3 style="margin:0;color:#19472F;">👨‍👩‍👧 Parent Portal Functions</h3><ul><li><b>Multi-Child Family Login:</b> Single login key (CNIC, Emirates ID, Email, Phone, or Family ID) to manage all children in one account.</li><li><b>Fees & Receipts:</b> Full fee history, 12-month Paid/Pending grid, and printable official fee receipts.</li><li><b>Attendance & Diary:</b> Daily/Period attendance breakdown, daily homework diaries & assignments.</li><li><b>Exam Results & Vouchers:</b> Daily Test vouchers & official Term Result cards with grading criteria + WhatsApp/Facebook Share.</li><li><b>Communication & Complaints:</b> Live chat with School Admin, file & track Student Complaints with full details, & view notices/documents.</li></ul></div></div><div class="contact-band" id="sec-contact"><div><h2>📞 Contact Us & Priority Support</h2><p style="margin:0;font-size:13.5px;color:#E2ECE6;">Need custom onboarding, payment verification, or technical assistance? Reach us directly:</p><div style="margin-top:10px;font-size:13.5px;"><b>📱 WhatsApp:</b> <a href="https://wa.me/923360905180" target="_blank" style="color:#86EFAC;font-weight:800;">+923360905180</a> &nbsp;•&nbsp; <b>✉️ Email:</b> syedali55582@gmail.com</div></div><div style="display:flex;gap:10px;flex-wrap:wrap;"><a href="https://wa.me/923360905180" target="_blank" class="share-btn wa" style="text-decoration:none;">💬 WhatsApp (+923360905180)</a><button class="green btn-xs" onclick="window._saasToggleRobotChat()">🤖 Live Support Chat</button></div></div><div class="saas-footer"><div><b>SchoolField Cloud ERP</b> &copy; 2026 — Official Multi-Tenant SaaS Platform</div><div style="display:flex;gap:16px;flex-wrap:wrap;"><a onclick="window._saasOpenLegalModal('terms')">Terms of Service</a><a onclick="window._saasOpenLegalModal('privacy')">Privacy Policy</a><a onclick="window._saasOpenLegalModal('sla')">99.9% Cloud SLA</a></div></div></div></div><span onclick="showSuperAdminLogin()" style="position:fixed;bottom:8px;right:10px;opacity:.08;cursor:pointer;z-index:9999;">•</span>`;
  window._saasRenderCountryBoards(curCountry,activeKey);syncRobotWidget();
}
window._saasRepaintLanding=()=>paintSaasLanding(window._saasState.bootstrap);
async function renderSaasLandingIfNeeded(forceReload=false){
  if(!shouldShowSaasLanding())return;
  let cached=null;try{cached=JSON.parse(localStorage.getItem('schoolhub_boot_cache')||'null');}catch(e){}
  if(!document.getElementById('saas-landing-page')){paintSaasLanding(cached||FALLBACK_BOOT);document.documentElement.classList.remove('saas-preboot-landing');}
  const boot=await fetchSaasBootstrap(forceReload||!window._saasState._loadedLive);
  if(boot&&shouldShowSaasLanding())paintSaasLanding(boot);
}

window._saasSwitchCountry=code=>{window._saasState.selectedCountry=code;localStorage.setItem('schoolhub_visitor_country',code);const def=COUNTRY_PRESETS_UI.find(c=>c.code===code)?.defSys||'PK_BOARDS';window._saasState.selectedPreset=def;window._saasRenderCountryBoards(code,def);};
window._saasRenderCountryBoards=(cc,ak)=>{const boot=window._saasState.bootstrap,pricing=boot?.pricing||FALLBACK_BOOT.pricing,templates=boot?.templates||FALLBACK_BOOT.templates,cb=document.getElementById('saas-board-chips');if(cb){let list=Object.entries(pricing);if(cc&&cc!=='ALL'){const f=list.filter(([k,p])=>cc==='PK'?k.startsWith('PK'):(cc==='INTL'?(k==='CUSTOM'||k==='PK_OLEVELS'):(p.country===cc||k==='PK_OLEVELS')));if(f.length)list=f;}cb.innerHTML=list.map(([k,p])=>`<span class="saas-chip ${k===ak?'active':''}" onclick="window._saasSelectPreset('${k}',this)">${esc(p.label)}</span>`).join('');}window._saasRenderPresetPreview(ak,templates,pricing);};
window._saasSetCycle=c=>{window._saasState.cycle=c;paintSaasLanding(window._saasState.bootstrap);};
window._saasSelectPreset=(k,el)=>{window._saasState.selectedPreset=k;document.querySelectorAll('.saas-chip').forEach(c=>c.classList.remove('active'));if(el)el.classList.add('active');const b=window._saasState.bootstrap;window._saasRenderPresetPreview(k,b?.templates||FALLBACK_BOOT.templates,b?.pricing||FALLBACK_BOOT.pricing);};
window._saasRenderPresetPreview=(k,tpls,pricing)=>{
  const box=document.getElementById('saas-preset-preview'),pe=document.getElementById('saas-price-display'),re=document.getElementById('saas-plan-region-label'),de=document.getElementById('saas-plan-details');
  const t=tpls[k]||{},p=pricing[k]||{},cy=window._saasState.cycle||'monthly',amt=calcAmtClient(p,cy),cur=p.currency||t.currency||'$',clsArr=t.classes||[],exArr=t.exams||[];
  if(pe)pe.innerHTML=`${esc(cur)} ${Number(amt).toLocaleString()} <span style="font-size:14px;font-weight:500;color:#CBD5E1;">/ ${cy==='yearly'?'year':cy==='6months'?'6 months':'month'}</span>`;
  if(re)re.textContent=p.label||k;
  if(de)de.innerHTML=`<div>✅ <b>System:</b> ${esc(p.label||k)} (${esc(p.country||t.country||'INTL')})</div><div>✅ <b>Classes:</b> ${clsArr.length?`${esc(clsArr[0])} → ${esc(clsArr[clsArr.length-1])} (${clsArr.length} Classes)`:'Custom'}</div><div>✅ <b>Attendance:</b> ${esc((t.attendance_mode||'daily').toUpperCase())} • <b>Parent Key:</b> ${esc(t.id_label||'Family ID')}</div><div>✅ <b>Includes:</b> Dedicated Cloud DB, Branded Android .APK, QR & All 3 Portals</div><div>✅ <b>Checkout Mode:</b> ${esc((p.checkout_mode||'both').toUpperCase())} • <b>Currency:</b> ${esc(cur)}</div>`;
  if(box)box.innerHTML=`<div><b>Classes:</b> ${esc(clsArr.slice(0,7).join(', '))}${clsArr.length>7?'...':''}</div><div style="margin-top:4px;"><b>Exams:</b> ${esc(exArr.slice(0,5).join(', '))}...</div><div style="margin-top:4px;"><b>Parent Key:</b> ${esc(t.id_label||'Family ID')} • <b>Attendance:</b> ${esc((t.attendance_mode||'daily').toUpperCase())} • <b>Currency:</b> ${esc(cur)}</div><div style="margin-top:6px;color:#19472F;font-weight:700;">✏️ Add unlimited custom Classes, Subjects & Exams anytime!</div>`;
};

window._saasAutoLoginPortal=r=>{if(!r||!r.token){if(r?.portal_url)location.href=r.portal_url;return;}if(window._saasVerifyPoll){clearInterval(window._saasVerifyPoll);window._saasVerifyPoll=null;}token=r.token;sess={role:'Admin',name:r.admin_name||r.name||'Admin',id:r.id||1,school:r.slug||r.school};setSchoolSlug(sess.school);sessionStorage.setItem('token',token);sessionStorage.setItem('sess',JSON.stringify(sess));toast('🎉 Payment Verified! Entering your Portal...');location.href='/?school='+encodeURIComponent(sess.school);};
window._saasOpenClientSignIn=()=>{const ls=localStorage.getItem('schoolhub_last_slug')||'';openModalBox(`<h3 style="margin-top:0;">🔐 Client School Portal</h3><p style="font-size:12.5px;color:#64748b;">Enter your School Portal ID (or open your Android App):</p><input id="saas-client-slug" class="custom-input" autocomplete="off" value="${esc(ls&&ls!=='demo'?ls:'')}" placeholder="School Portal ID (e.g. alfajar)"><button class="green w-100" onclick="const s=($('#saas-client-slug').value||'').trim().toLowerCase()||'default';setSchoolSlug(s);location.href='/?school='+encodeURIComponent(s);">Open Portal →</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Cancel</button>`,'400px');};
window._saasOpenCheckStatusModal=(prefillRef='')=>openModalBox(`<h3 style="margin-top:0;">🔍 Check Subscription & Get App</h3><p style="font-size:12.5px;color:#64748b;">Enter Reference Code (e.g. SF-XXXX) or Portal ID & Admin Password:</p><input id="chk-ref" name="chk_ref_x" class="custom-input" autocomplete="off" readonly onfocus="this.removeAttribute('readonly')" value="${esc(prefillRef)}" placeholder="Reference Code or Portal ID"><input id="chk-pass" name="chk_pw_x" type="password" class="custom-input" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly')" placeholder="Admin Password"><button class="green w-100" onclick="window._saasRunStatusCheck()">Check Status →</button><div id="chk-result" style="margin-top:12px;"></div><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Close</button>`,'440px');
window._saasRunStatusCheck=async()=>{
  const ref_or_slug=$('#chk-ref').value.trim(),admin_pass=$('#chk-pass').value,box=$('#chk-result');if(!ref_or_slug||!admin_pass)return toast('Fill both fields','error');
  try{
    const r=await call('POST','/saas/check-signup-status',{ref_or_slug,admin_pass});
    if(r.status==='pending')box.innerHTML=`<div class="msg info">⏳ Reference <b>${esc(r.ref_code)}</b> (${esc(r.name)}) is under verification.</div>`;
    else if(r.status==='rejected')box.innerHTML=`<div class="msg lock">❌ Request ${esc(r.ref_code)} was declined.</div>`;
    else{window._lastApprovedSignup=r;box.innerHTML=`<div class="doc-card" style="display:block;border-color:#16a34a;"><b style="color:#16a34a;">✅ Verified & Active — ${esc(r.name)}</b><div style="font-size:12.5px;margin:8px 0;"><div><b>Portal URL:</b> <a href="${esc(r.portal_url)}" target="_blank">${esc(r.portal_url)}</a></div><div><b>Admin Username:</b> <code>${esc(r.admin_user)}</code></div><div><b>Ref Code:</b> <code>${esc(r.ref_code)}</code></div></div><button class="green w-100" style="margin-bottom:10px;" onclick="window._saasAutoLoginPortal(window._lastApprovedSignup)">🚀 Enter My School Portal Now</button><div style="text-align:center;margin:10px 0;"><img src="${esc(r.qr_url)}" style="width:110px;height:110px;border:1px solid #C8A24A;border-radius:10px;padding:4px;background:#fff;"></div><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">${r.apk_ready?`<a href="${esc(r.apk_url)}" target="_blank" class="share-btn copy" style="text-decoration:none;">⬇️ .APK</a>`:`<span class="badge leave">⏳ APK Building</span>`}<a href="${esc(r.qr_url)}?download=1" download="${esc(r.slug)}-app-qr.png" class="share-btn copy" style="text-decoration:none;">⬇️ QR PNG</a></div></div>`;}
  }catch(e){}
};
window._saasDemoLogin=async role=>{try{toast(`Launching 1-Hour ${role} Demo...`,'info');const r=await call('POST','/saas/demo-login',{role});token=r.token;sess={role:r.role,name:r.name,id:r.id,school:'demo'};setSchoolSlug('demo');sessionStorage.setItem('token',token);sessionStorage.setItem('sess',JSON.stringify(sess));sessionStorage.setItem('demo_expires_at',String(r.demoExpiresAt||(Date.now()+3600000)));await loadBgLogo();if(role!=='Parent')await loadAllSubjects();if(role==='Admin')adminPanel();else if(role==='Teacher')teacherPanel();else parentPanel();showWelcomeAnimation(role,r.name);}catch(e){}};

window._saasOpenRegisterModal=async(mode='direct_buy')=>{
  const boot=await fetchSaasBootstrap(true);if(mode==='trial'&&!boot?.free_trial_enabled)mode='direct_buy';
  const pricing=boot?.pricing||FALLBACK_BOOT.pricing,sel=window._saasState.selectedPreset||'PK_BOARDS',cycle=window._saasState.cycle||'monthly',isBuy=mode==='direct_buy';
  openModalBox(`<h3 style="margin-top:0;">${isBuy?'💎 Subscribe & Create Your Branded App':`⏳ Start ${boot?.trial_hours||24}-Hour Free Trial`}</h3><div class="msg info" style="font-size:12px;">✨ Upload your school logo so your Android .APK builds with your branding!</div><div class="row" style="margin-bottom:0;"><div><label>Country & Board</label><select id="sreg-sys" class="custom-select" onchange="window._saasRefreshModalCheckout()">${Object.entries(pricing).map(([k,p])=>`<option value="${k}" ${k===sel?'selected':''}>${esc(p.label)}</option>`).join('')}</select></div>${isBuy?`<div><label>Billing Plan</label><select id="sreg-cycle" class="custom-select" onchange="window._saasRefreshModalCheckout()"><option value="monthly" ${cycle==='monthly'?'selected':''}>1 Month Plan</option><option value="6months" ${cycle==='6months'?'selected':''}>6 Months Plan</option><option value="yearly" ${cycle==='yearly'?'selected':''}>1 Year Plan</option></select></div>`:''}</div><input id="sreg-name" class="custom-input" autocomplete="off" placeholder="School / Academy Name" oninput="if(!$('#sreg-slug').dataset.ed)$('#sreg-slug').value=this.value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')"><div class="row" style="margin-bottom:0;"><input id="sreg-slug" class="custom-input" autocomplete="off" placeholder="Portal ID (e.g. oakridge)" oninput="this.dataset.ed='1'"><div><label style="font-size:11px;margin-bottom:2px;">School Logo (App Icon)</label><input id="sreg-logo" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input m0" style="padding:7px;"></div></div><div class="row" style="margin-bottom:0;"><input id="sreg-phone" class="custom-input" placeholder="WhatsApp / Phone"><input id="sreg-email" class="custom-input" placeholder="Admin Email"></div><input id="sreg-aname" class="custom-input" placeholder="Principal / Admin Full Name"><div class="row" style="margin-bottom:0;"><input id="sreg-auser" name="sr_u" class="custom-input" autocomplete="off" readonly onfocus="this.removeAttribute('readonly')" placeholder="Admin Username"><input id="sreg-apass" name="sr_p" type="password" class="custom-input" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly')" placeholder="Admin Password (6+ chars)"></div>${isBuy?`<div id="sreg-checkout-box" style="margin:10px 0;">Loading payment options...</div><div class="row" style="margin-bottom:0;"><select id="sreg-pay-method" class="custom-select" onchange="window._saasToggleProofReq()"><option>Transfer</option></select><input id="sreg-trx" class="custom-input" placeholder="Transaction ID / Reference #"></div><div id="sreg-proof-wrap"><label style="font-size:11.5px;">📸 Payment Screenshot (Required for Manual Payments):</label><input id="sreg-proof" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input" style="padding:7px;"></div>`:''}<div id="sreg-err" style="display:none;background:#FEF2F2;color:#991B1B;border:1px solid #FECACA;padding:8px 12px;border-radius:10px;font-size:12.5px;margin-bottom:10px;"></div><button type="button" class="green w-100" onclick="window._saasSubmitRegister(this,'${mode}')">${isBuy?'🔒 Submit for Verification & App Build':'⏳ Launch Trial'}</button><button type="button" class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Cancel</button>`,'560px');
  if(isBuy)window._saasRefreshModalCheckout();
};
window._saasToggleProofReq=()=>{const pm=($('#sreg-pay-method')?.value||'').toLowerCase(),w=$('#sreg-proof-wrap');if(w)w.style.display=(pm.includes('polar')||pm.includes('paddle')||pm.includes('card'))?'none':'block';};
window._saasRefreshModalCheckout=async()=>{
  const sys=$('#sreg-sys')?.value||'PK_BOARDS',cycle=$('#sreg-cycle')?.value||'monthly',box=$('#sreg-checkout-box'),selPay=$('#sreg-pay-method');if(!box)return;
  const d=await call('GET',`/saas/checkout-methods?system_type=${encodeURIComponent(sys)}`,undefined,true).catch(()=>null);
  if(d){box.innerHTML=buildDynamicMethodsHtml(d.methods,d.pricing||d.priceInfo,$('#sreg-slug')?.value||'','',cycle);if(selPay){const cm=d.mode||d.priceInfo?.checkout_mode||'both',opts=[...(d.methods||[]).map(m=>m.title)];if(cm!=='manual'&&(d.pricing?.polar_url||d.pricing?.polar_6m_url||d.pricing?.polar_yearly_url))opts.unshift('Card (Polar.sh Auto)');if(cm!=='manual'&&(d.pricing?.paddle_url||d.pricing?.paddle_6m_url||d.pricing?.paddle_yearly_url))opts.unshift('Card / PayPal (Paddle Auto)');selPay.innerHTML=opts.map(o=>`<option>${esc(o)}</option>`).join('')||'<option>Transfer</option>';window._saasToggleProofReq();}}
};
function readLogoDataUrl(file){return new Promise((res,rej)=>{const fr=new FileReader();fr.onload=e=>res(e.target.result);fr.onerror=()=>rej(new Error('Failed to read image'));fr.readAsDataURL(file);});}
window._saasDownloadSlip=(ref,slug,user,pass,url)=>{const txt=`SCHOOLFIELD CLOUD - SUBSCRIPTION & LOGIN DETAILS\n================================================\nReference Code: ${ref}\nPortal ID:      ${slug}\nPortal URL:     ${url}\nAdmin Username: ${user}\nAdmin Password: ${pass}\n================================================\nKeep this file safe to check your activation status anytime!`;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain'}));a.download=`SchoolField_${slug}_${ref}.txt`;document.body.appendChild(a);a.click();a.remove();};

window._saasSubmitRegister=async(btn,mode='direct_buy')=>{
  const errBox=$('#sreg-err'),showErr=msg=>{if(errBox){errBox.style.display='block';errBox.textContent='⚠️ '+msg;}toast(msg,'error');};if(errBox)errBox.style.display='none';
  try{
    const file=$('#sreg-logo')?.files?.[0],pFile=$('#sreg-proof')?.files?.[0];let logo='',proof_image='';
    if(file){if(file.size>3*1024*1024)return showErr('Logo under 3MB');logo=await readLogoDataUrl(file);}
    const pay_method=$('#sreg-pay-method')?.value||'',pmLow=pay_method.toLowerCase(),isAuto=pmLow.includes('polar')||pmLow.includes('paddle')||pmLow.includes('card');
    if(mode==='direct_buy'&&!isAuto&&!pFile)return showErr('Payment Screenshot is required!');
    if(pFile){if(pFile.size>3*1024*1024)return showErr('Screenshot under 3MB');proof_image=await readLogoDataUrl(pFile);}
    const payload={mode,billing_cycle:$('#sreg-cycle')?.value||'monthly',system_type:$('#sreg-sys').value,name:$('#sreg-name').value.trim(),slug:$('#sreg-slug').value.trim(),phone:$('#sreg-phone').value.trim(),email:$('#sreg-email').value.trim(),logo,proof_image,admin_name:$('#sreg-aname').value.trim(),admin_user:$('#sreg-auser').value.trim(),admin_pass:$('#sreg-apass').value,pay_method,trx_id:$('#sreg-trx')?.value.trim()||''};
    if(!payload.name||!payload.slug||!payload.admin_user||payload.admin_pass.length<6)return showErr('Fill School Name, Portal ID, Username & 6+ char Password');
    if(mode==='direct_buy'&&!isAuto&&!payload.trx_id)return showErr('Enter Transaction ID / Reference #');
    btn.disabled=true;btn.textContent='⏳ Securing Request...';
    const r=await call('POST','/saas/register-school',payload);
    if(r.pendingVerification){
      try{localStorage.setItem('sh_last_ref',r.ref_code);}catch(e){}
      const payHref=r.checkout_url?(r.checkout_url+(r.checkout_url.includes('?')?'&':'?')+`metadata[school_slug]=${encodeURIComponent(r.slug)}&metadata[ref_code]=${encodeURIComponent(r.ref_code)}&metadata[billing_cycle]=${r.billing_cycle}`):'';
      openModalBox(`<div style="text-align:center;"><h2 style="color:#19472F;margin:0 0 8px;">⏳ Submitted for Payment Verification</h2><div id="sreg-auto-poll-msg" class="msg info" style="font-size:12.5px;margin-bottom:10px;">🔄 Auto-checking verification... As soon as verified, you will be automatically logged into your School Portal!</div><div style="background:#FAF5E8;border:1.5px solid #C8A24A;border-radius:12px;padding:12px;margin:12px 0;font-size:13px;text-align:left;"><div><b>Reference Code:</b> <code>${esc(r.ref_code)}</code></div><div><b>Portal ID:</b> <code>${esc(r.slug)}</code></div><div><b>Admin Username:</b> <code>${esc(r.admin_user)}</code></div><div><b>Admin Password:</b> <code>${esc(r.admin_pass)}</code></div><div><b>Amount:</b> ${esc(r.currency)} ${r.amount} (${esc(r.billing_cycle)})</div></div><button class="btn-xs" style="margin-bottom:10px;" onclick="window._saasDownloadSlip('${esc(r.ref_code)}','${esc(r.slug)}','${esc(r.admin_user)}','${esc(r.admin_pass)}','${esc(r.portal_url)}')">⬇️ Download Login & Reference Slip (.txt)</button>${payHref?`<br><a href="${esc(payHref)}" target="_blank" class="share-btn wa" style="text-decoration:none;margin-bottom:10px;">💳 Complete Instant Checkout →</a>`:''}<br><a href="https://wa.me/923360905180?text=${encodeURIComponent(`Hello SchoolField! I just paid for ${r.slug} (Ref: ${r.ref_code}). Please verify.`)}" target="_blank" class="share-btn wa" style="text-decoration:none;margin-bottom:10px;">💬 Chat on WhatsApp (+923360905180)</a><button class="green w-100" onclick="window._saasOpenCheckStatusModal('${esc(r.ref_code)}')">🔍 Check Activation Status & Download App</button><button class="gray w-100" onclick="if(window._saasVerifyPoll){clearInterval(window._saasVerifyPoll);window._saasVerifyPoll=null;}this.closest('.modal-overlay').remove()" style="margin-top:8px;">Close</button></div>`,'480px');
      if(window._saasVerifyPoll)clearInterval(window._saasVerifyPoll);
      window._saasVerifyPoll=setInterval(async()=>{const msgEl=document.getElementById('sreg-auto-poll-msg');if(!msgEl){clearInterval(window._saasVerifyPoll);window._saasVerifyPoll=null;return;}try{const st=await call('POST','/saas/check-signup-status',{ref_or_slug:r.ref_code,admin_pass:payload.admin_pass},true);if(st?.status==='approved'&&st?.token){msgEl.className='msg ok';msgEl.textContent='🎉 Payment Verified! Logging into your School Portal...';window._saasAutoLoginPortal(st);}else if(st?.status==='rejected'){msgEl.className='msg lock';msgEl.textContent='❌ Payment verification declined. Contact WhatsApp +923360905180.';clearInterval(window._saasVerifyPoll);window._saasVerifyPoll=null;}}catch(e){}},4000);
      return;
    }
    $('.modal-overlay')?.remove();token=r.token;sess={role:'Admin',name:r.name,id:r.id,school:r.school};setSchoolSlug(r.school);sessionStorage.setItem('token',token);sessionStorage.setItem('sess',JSON.stringify(sess));await loadBgLogo();await loadAllSubjects();adminPanel();showWelcomeAnimation('Admin',r.name);toast('🎉 Trial Active!');
  }catch(e){showErr((e&&e.error)||(e&&e.message)||'Submission failed');btn.disabled=false;btn.textContent=mode==='direct_buy'?'🔒 Submit for Verification & App Build':'⏳ Launch Trial';}
};

const _origShowLogin=window.showLogin;
window.showLogin=async function(){if(shouldShowSaasLanding()){loadUserTheme();return renderSaasLandingIfNeeded(false);}document.documentElement.classList.remove('saas-preboot-landing');if(typeof _origShowLogin==='function')await _origShowLogin();await fetchSaasBootstrap(true);localizeVisibleUi();};

let _mutBusy=false;
new MutationObserver(()=>{if(_mutBusy)return;_mutBusy=true;try{patchFinanceDelete();enhanceAllPortalsSidebars();enhanceSuperAdmin();renderTopBars();localizeVisibleUi();injectAttendanceModeControl();refreshNotifButtons();injectTeacherManageButtons();if(window._saasCurrentATab==='Add')injectBulkStudentCountryHelper();if(shouldShowSaasLanding()&&document.querySelector('.login-card')&&!document.getElementById('saas-landing-page'))renderSaasLandingIfNeeded();}finally{_mutBusy=false;}}).observe(document.body,{childList:true,subtree:true});

if(shouldShowSaasLanding())renderSaasLandingIfNeeded(true);
else{document.documentElement.classList.remove('saas-preboot-landing');setTimeout(async()=>{await fetchSaasBootstrap(true);patchFinanceDelete();enhanceAllPortalsSidebars();enhanceSuperAdmin();renderTopBars();localizeVisibleUi();injectAttendanceModeControl();injectTeacherManageButtons();pollPortalAlerts();subscribePushInBackground(true);},40);}
(()=>{const s=document.createElement('style');s.id='sf-cap-fix';s.textContent=`#saas-landing-page .saas-2040-dock{background:transparent!important;border:none!important;box-shadow:none!important;padding:0!important;}#saas-landing-page .saas-nav-links{display:flex;gap:7px;align-items:center;flex-wrap:wrap;}@media(max-width:1160px){#saas-landing-page .saas-nav-links{display:none!important;}}#saas-landing-page .saas-nav-links a,#saas-landing-page .saas-nav-inner button,#saas-landing-page .saas-nav-inner select{padding:7px 14px!important;border-radius:50px!important;border:1.5px solid #DCD2BC!important;background:#FFFFFF!important;background-color:#FFFFFF!important;background-image:none!important;color:#153324!important;font-size:12px!important;font-weight:700!important;text-decoration:none!important;box-shadow:none!important;text-shadow:none!important;height:auto!important;min-height:0!important;width:auto!important;margin:0!important;line-height:1.25!important;display:inline-flex!important;align-items:center!important;gap:5px!important;cursor:pointer!important;}#saas-landing-page .saas-nav-inner select{padding-right:30px!important;}#saas-landing-page .saas-nav-links a:hover,#saas-landing-page .saas-nav-inner button:hover,#saas-landing-page .saas-nav-inner select:hover{border-color:#C8A24A!important;background:#FAF6EC!important;background-color:#FAF6EC!important;transform:none!important;}`;document.head.appendChild(s);})();
})();