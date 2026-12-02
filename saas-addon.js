const { createClient } = require('@libsql/client');
const crypto = require('crypto');

module.exports = function registerSaasAddon(app, deps) {
  const {
    auth, masterDb, masterReady, resolveSchool, getSchoolClient,
    provisionTursoDatabase, deleteTursoDatabase, initSchool, createSession,
    bcrypt, checkRateLimit, recordFailedLogin, getClientIp, schoolClientCache, sendOwnerEmail
  } = deps;

  const DEFAULT_CONFIG = {
    platform_url: process.env.APP_BASE_URL || '',
    trial_hours: 48,
    demo_minutes: 60,
    auto_lock_expired: true,
    trial_delete_after_days: 3,
    log_retention_days: 30,
    polar_webhook_secret: process.env.POLAR_WEBHOOK_SECRET || '',
    payments: {
      pk: {
        easypaisa_name: 'EasyPaisa',
        easypaisa_number: '03165090716',
        jazzcash_number: '',
        bank_name: 'Bank Al-Habib',
        bank_title: 'SchoolHub',
        bank_account: '04610095000746011',
        instructions: 'EasyPaisa ya Bank Al-Habib mein payment bhej kar Transaction ID submit karein. Approval par aapki Android APK auto build ho jayegi.'
      },
      global: {
        polar_checkout_url: '',
        binance_pay_id: '',
        binance_usdt_address: '',
        binance_network: 'USDT (TRC20 / BEP20)',
        payoneer_email: '',
        intl_bank_name: 'Bank Al-Habib (SWIFT / IBAN)',
        intl_iban: '',
        intl_swift: '',
        instructions: 'Pay instantly by Card (Polar.sh), or send via Binance Pay / Payoneer / International Bank Transfer and enter your Transaction ID.'
      }
    },
    pricing: {
      PK_BOARDS: { label: 'Pakistan (Matric / FSc Boards)', currency: 'Rs.', price: 4000, period: 'month', polar_url: '' },
      PK_OLEVELS: { label: 'Cambridge O / A Levels', currency: 'Rs.', price: 6000, period: 'month', polar_url: '' },
      US_K12: { label: 'USA (K-12 System)', currency: '$', price: 39, period: 'month', polar_url: '' },
      ME_INTL: { label: 'Middle East (UAE / KSA / Qatar)', currency: 'AED', price: 149, period: 'month', polar_url: '' },
      UK_GCSE: { label: 'United Kingdom (GCSE)', currency: '£', price: 35, period: 'month', polar_url: '' },
      IN_CBSE: { label: 'India (CBSE / ICSE)', currency: '₹', price: 1999, period: 'month', polar_url: '' },
      CUSTOM: { label: 'Custom / Global Academy', currency: '$', price: 29, period: 'month', polar_url: '' }
    }
  };

  const SYSTEM_TEMPLATES = {
    PK_BOARDS: {
      country: 'PK', currency: 'Rs.', id_label: 'Parent CNIC', weekend_days: 'Sunday',
      classes: ['Playgroup', 'Nursery', 'Prep', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
      exams: ['1st Term', '2nd Term', '3rd Term', 'January Test', 'February Test', 'March Test', 'April Test', 'May Test', 'June Test', 'July Test', 'August Test', 'September Test', 'October Test', 'November Test', 'December Test'],
      grading: [
        { min: 90, max: 100, grade: 'A+', color: '#16a34a' }, { min: 80, max: 89, grade: 'A', color: '#10b981' },
        { min: 70, max: 79, grade: 'B', color: '#3b82f6' }, { min: 60, max: 69, grade: 'C', color: '#f59e0b' },
        { min: 50, max: 59, grade: 'D', color: '#f97316' }, { min: 40, max: 49, grade: 'E', color: '#dc2626' },
        { min: 0, max: 39, grade: 'F', color: '#991b1b' }
      ],
      subjectsByClass: null
    },
    PK_OLEVELS: {
      country: 'PK', currency: 'Rs.', id_label: 'Parent CNIC / ID', weekend_days: 'Saturday,Sunday',
      classes: ['Pre-O', 'O-Level I', 'O-Level II', 'O-Level III', 'AS Level', 'A2 Level'],
      exams: ['Mid-Term', 'Term 1', 'Term 2', 'Send-Up Exam', 'Mock Exam', 'CAIE Prep Test', 'Monthly Assessment'],
      grading: [
        { min: 90, max: 100, grade: 'A*', color: '#16a34a' }, { min: 80, max: 89, grade: 'A', color: '#10b981' },
        { min: 70, max: 79, grade: 'B', color: '#3b82f6' }, { min: 60, max: 69, grade: 'C', color: '#f59e0b' },
        { min: 50, max: 59, grade: 'D', color: '#f97316' }, { min: 40, max: 49, grade: 'E', color: '#dc2626' },
        { min: 0, max: 39, grade: 'U', color: '#991b1b' }
      ],
      subjectsByClass: {
        'Pre-O': ['English', 'Mathematics', 'Urdu', 'Science', 'History', 'Geography', 'Islamiat', 'Computer'],
        'O-Level I': ['English (1123)', 'Mathematics D (4024)', 'Urdu (3248)', 'Islamiat (2058)', 'Pak Studies (2059)', 'Physics (5054)', 'Chemistry (5070)', 'Biology (5090)', 'Computer Science (2210)', 'Accounting (7707)', 'Business Studies (7115)'],
        'O-Level II': ['English (1123)', 'Mathematics D (4024)', 'Urdu (3248)', 'Islamiat (2058)', 'Pak Studies (2059)', 'Physics (5054)', 'Chemistry (5070)', 'Biology (5090)', 'Computer Science (2210)', 'Accounting (7707)', 'Business Studies (7115)', 'Economics (2281)'],
        'O-Level III': ['English (1123)', 'Mathematics D (4024)', 'Physics (5054)', 'Chemistry (5070)', 'Biology (5090)', 'Computer Science (2210)', 'Accounting (7707)', 'Business Studies (7115)', 'Economics (2281)'],
        'AS Level': ['General Paper', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Accounting', 'Business', 'Economics'],
        'A2 Level': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Accounting', 'Business', 'Economics']
      }
    },
    US_K12: {
      country: 'US', currency: '$', id_label: 'Parent Email / ID', weekend_days: 'Saturday,Sunday',
      classes: ['Pre-K', 'Kindergarten', ...Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`)],
      exams: ['Quarter 1', 'Quarter 2', 'Mid-Term Exam', 'Quarter 3', 'Quarter 4', 'Final Exam', 'Weekly Quiz'],
      grading: [
        { min: 93, max: 100, grade: 'A', color: '#16a34a' }, { min: 90, max: 92, grade: 'A-', color: '#10b981' },
        { min: 87, max: 89, grade: 'B+', color: '#22c55e' }, { min: 83, max: 86, grade: 'B', color: '#3b82f6' },
        { min: 80, max: 82, grade: 'B-', color: '#6366f1' }, { min: 70, max: 79, grade: 'C', color: '#f59e0b' },
        { min: 60, max: 69, grade: 'D', color: '#f97316' }, { min: 0, max: 59, grade: 'F', color: '#dc2626' }
      ],
      subjectsByClass: c => {
        if (['Pre-K', 'Kindergarten'].includes(c)) return ['English Language Arts', 'Basic Math', 'Science Exploration', 'Art & Music', 'Physical Education'];
        const g = parseInt(String(c).replace(/\D/g, ''), 10) || 1;
        if (g <= 5) return ['English Language Arts', 'Mathematics', 'Science', 'Social Studies', 'Computer Science', 'Art', 'Physical Education'];
        if (g <= 8) return ['English Language Arts', 'Pre-Algebra / Math', 'Earth & Life Science', 'US History', 'World Geography', 'Computer Science', 'Physical Education'];
        return ['English', 'Algebra I / II', 'Geometry', 'Calculus', 'Biology', 'Chemistry', 'Physics', 'US History', 'World History', 'Computer Science', 'Spanish / Elective'];
      }
    },
    ME_INTL: {
      country: 'ME', currency: 'AED', id_label: 'Emirates ID / Iqama', weekend_days: 'Friday,Saturday',
      classes: ['KG 1', 'KG 2', ...Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`)],
      exams: ['Term 1', 'Term 2', 'Term 3', 'Mid-Term', 'Final Assessment', 'Monthly Quiz'],
      grading: [
        { min: 90, max: 100, grade: 'A+', color: '#16a34a' }, { min: 80, max: 89, grade: 'A', color: '#10b981' },
        { min: 70, max: 79, grade: 'B', color: '#3b82f6' }, { min: 60, max: 69, grade: 'C', color: '#f59e0b' },
        { min: 50, max: 59, grade: 'D', color: '#f97316' }, { min: 0, max: 49, grade: 'F', color: '#dc2626' }
      ],
      subjectsByClass: c => {
        if (['KG 1', 'KG 2'].includes(c)) return ['English', 'Arabic', 'Mathematics', 'Science', 'Islamic Studies', 'Art & Play'];
        const g = parseInt(String(c).replace(/\D/g, ''), 10) || 1;
        if (g <= 8) return ['English', 'Arabic', 'Islamic Education', 'Mathematics', 'Science', 'Social Studies', 'Moral Education', 'ICT'];
        return ['English', 'Arabic', 'Islamic Education', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Business Studies', 'Economics'];
      }
    },
    UK_GCSE: {
      country: 'UK', currency: '£', id_label: 'Parent Phone / UPN', weekend_days: 'Saturday,Sunday',
      classes: ['Reception', ...Array.from({ length: 13 }, (_, i) => `Year ${i + 1}`)],
      exams: ['Autumn Term', 'Spring Term', 'Summer Term', 'Mock Exam', 'GCSE Assessment'],
      grading: [
        { min: 90, max: 100, grade: '9 (A*)', color: '#16a34a' }, { min: 80, max: 89, grade: '8 (A*)', color: '#10b981' },
        { min: 70, max: 79, grade: '7 (A)', color: '#3b82f6' }, { min: 60, max: 69, grade: '6 (B)', color: '#6366f1' },
        { min: 50, max: 59, grade: '5 (C+)', color: '#f59e0b' }, { min: 40, max: 49, grade: '4 (C)', color: '#f97316' },
        { min: 0, max: 39, grade: 'U', color: '#dc2626' }
      ],
      subjectsByClass: c => {
        const y = parseInt(String(c).replace(/\D/g, ''), 10) || 0;
        if (y <= 6) return ['English', 'Mathematics', 'Science', 'Computing', 'History', 'Geography', 'Art & Design', 'PE'];
        return ['English Literature', 'English Language', 'Mathematics', 'Biology', 'Chemistry', 'Physics', 'Computer Science', 'History', 'Geography', 'French / Spanish', 'Business'];
      }
    },
    IN_CBSE: {
      country: 'IN', currency: '₹', id_label: 'Parent Phone / Aadhaar', weekend_days: 'Sunday',
      classes: ['Nursery', 'LKG', 'UKG', ...Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`)],
      exams: ['Unit Test 1', 'Half-Yearly Exam', 'Unit Test 2', 'Annual Exam', 'Pre-Board'],
      grading: [
        { min: 91, max: 100, grade: 'A1', color: '#16a34a' }, { min: 81, max: 90, grade: 'A2', color: '#10b981' },
        { min: 71, max: 80, grade: 'B1', color: '#3b82f6' }, { min: 61, max: 70, grade: 'B2', color: '#6366f1' },
        { min: 51, max: 60, grade: 'C1', color: '#f59e0b' }, { min: 41, max: 50, grade: 'C2', color: '#f97316' },
        { min: 33, max: 40, grade: 'D', color: '#dc2626' }, { min: 0, max: 32, grade: 'E', color: '#991b1b' }
      ],
      subjectsByClass: c => {
        if (['Nursery', 'LKG', 'UKG'].includes(c)) return ['English', 'Hindi', 'Maths', 'Rhymes & Drawing'];
        const g = parseInt(String(c).replace(/\D/g, ''), 10) || 1;
        if (g <= 5) return ['English', 'Hindi', 'Mathematics', 'EVS', 'Computer', 'GK'];
        if (g <= 10) return ['English', 'Hindi', 'Mathematics', 'Science', 'Social Science', 'Computer Applications', 'Sanskrit'];
        return ['English', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Accountancy', 'Business Studies', 'Economics'];
      }
    },
    CUSTOM: {
      country: 'INTL', currency: '$', id_label: 'Guardian ID / Phone', weekend_days: 'Saturday,Sunday',
      classes: ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'],
      exams: ['Term 1', 'Mid-Term', 'Final Exam', 'Monthly Test'],
      grading: [
        { min: 90, max: 100, grade: 'A+', color: '#16a34a' }, { min: 80, max: 89, grade: 'A', color: '#10b981' },
        { min: 70, max: 79, grade: 'B', color: '#3b82f6' }, { min: 60, max: 69, grade: 'C', color: '#f59e0b' },
        { min: 50, max: 59, grade: 'D', color: '#f97316' }, { min: 0, max: 49, grade: 'F', color: '#dc2626' }
      ],
      subjectsByClass: () => ['English', 'Mathematics', 'Science', 'Social Studies', 'Computer']
    }
  };

  let saasInitDone = false;
  async function ensureSaasMaster() {
    await masterReady;
    if (saasInitDone) return;
    await masterDb.batch([
      `CREATE TABLE IF NOT EXISTS saas_config(key TEXT PRIMARY KEY, value TEXT)`,
      `CREATE TABLE IF NOT EXISTS payment_requests(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        school_id INTEGER, school_name TEXT, school_slug TEXT,
        country TEXT, system_type TEXT, amount REAL, currency TEXT,
        method TEXT, trx_id TEXT, proof_image TEXT, note TEXT,
        status TEXT DEFAULT 'pending', created_at TEXT, reviewed_at TEXT
      )`
    ], 'write');
    for (const sql of [
      `ALTER TABLE super_schools ADD COLUMN country TEXT DEFAULT 'PK'`,
      `ALTER TABLE super_schools ADD COLUMN system_type TEXT DEFAULT 'PK_BOARDS'`,
      `ALTER TABLE super_schools ADD COLUMN currency TEXT DEFAULT 'Rs.'`,
      `ALTER TABLE super_schools ADD COLUMN plan_status TEXT DEFAULT 'active'`,
      `ALTER TABLE super_schools ADD COLUMN trial_ends_at TEXT`,
      `ALTER TABLE super_schools ADD COLUMN apk_status TEXT DEFAULT 'none'`,
      `ALTER TABLE super_schools ADD COLUMN last_apk_build_at TEXT`
    ]) { try { await masterDb.execute(sql); } catch (e) {} }
    saasInitDone = true;
  }

  async function ensureSchoolSaasMeta(db) {
    for (const sql of [
      `ALTER TABLE school ADD COLUMN country TEXT DEFAULT 'PK'`,
      `ALTER TABLE school ADD COLUMN system_type TEXT DEFAULT 'PK_BOARDS'`,
      `ALTER TABLE school ADD COLUMN currency TEXT DEFAULT 'Rs.'`,
      `ALTER TABLE school ADD COLUMN id_label TEXT DEFAULT 'Parent CNIC'`,
      `ALTER TABLE school ADD COLUMN theme_id TEXT DEFAULT 'emerald'`,
      `ALTER TABLE school ADD COLUMN look_style TEXT DEFAULT 'mirror-crystal'`,
      `ALTER TABLE school ADD COLUMN exams TEXT`,
      `ALTER TABLE school ADD COLUMN weekend_days TEXT DEFAULT 'Sunday'`
    ]) { try { await db.execute(sql); } catch (e) {} }
  }

  async function getConfig() {
    await ensureSaasMaster();
    const r = await masterDb.execute({ sql: "SELECT value FROM saas_config WHERE key='main'" });
    if (!r.rows.length) return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    try {
      const saved = JSON.parse(r.rows[0].value || '{}');
      return {
        ...DEFAULT_CONFIG,
        ...saved,
        payments: {
          pk: { ...DEFAULT_CONFIG.payments.pk, ...(saved.payments?.pk || {}) },
          global: { ...DEFAULT_CONFIG.payments.global, ...(saved.payments?.global || {}) }
        },
        pricing: { ...DEFAULT_CONFIG.pricing, ...(saved.pricing || {}) }
      };
    } catch (e) { return JSON.parse(JSON.stringify(DEFAULT_CONFIG)); }
  }

  async function saveConfig(cfg) {
    await ensureSaasMaster();
    await masterDb.execute({ sql: "INSERT OR REPLACE INTO saas_config(key,value) VALUES('main',?)", args: [JSON.stringify(cfg)] });
  }

  async function getKv(key, fallback = '') {
    await ensureSaasMaster();
    const r = await masterDb.execute({ sql: 'SELECT value FROM saas_config WHERE key=?', args: [key] });
    return r.rows.length ? r.rows[0].value : fallback;
  }

  async function setKv(key, value) {
    await ensureSaasMaster();
    await masterDb.execute({ sql: 'INSERT OR REPLACE INTO saas_config(key,value) VALUES(?,?)', args: [key, String(value)] });
  }

  async function applyTemplateToSchoolDb(db, systemKey, schoolName, overrides = {}) {
    await ensureSchoolSaasMeta(db);
    const tpl = SYSTEM_TEMPLATES[systemKey] || SYSTEM_TEMPLATES.PK_BOARDS;
    const currency = overrides.currency || tpl.currency;
    const idLabel = overrides.id_label || tpl.id_label;
    const country = overrides.country || tpl.country;
    const themeId = overrides.theme_id || 'emerald';
    const lookStyle = overrides.look_style || 'mirror-crystal';

    await db.execute({
      sql: `UPDATE school SET name=COALESCE(NULLIF(?,''),name), grading=?, country=?, system_type=?, currency=?, id_label=?, theme_id=?, look_style=?, exams=?, weekend_days=? WHERE id=1`,
      args: [schoolName || '', JSON.stringify(tpl.grading), country, systemKey, currency, idLabel, themeId, lookStyle, JSON.stringify(tpl.exams), tpl.weekend_days]
    });

    if (systemKey !== 'PK_BOARDS') {
      await db.execute("DELETE FROM custom_subjects WHERE class IN ('__CLASS__','__DEL_CLASS__')").catch(() => {});
      const PK_DEFAULTS = ['Playgroup', 'Nursery', 'Prep', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
      for (const dc of PK_DEFAULTS) {
        if (!tpl.classes.includes(dc)) {
          await db.execute({ sql: "INSERT INTO custom_subjects(class,subject) VALUES('__DEL_CLASS__',?)", args: [dc] });
        }
      }
      for (const nc of tpl.classes) {
        if (!PK_DEFAULTS.includes(nc)) {
          await db.execute({ sql: "INSERT INTO custom_subjects(class,subject) VALUES('__CLASS__',?)", args: [nc] });
        }
        const subs = typeof tpl.subjectsByClass === 'function' ? tpl.subjectsByClass(nc) : (tpl.subjectsByClass?.[nc] || ['English', 'Mathematics', 'Science']);
        await db.execute({ sql: 'DELETE FROM custom_subjects WHERE class=?', args: [nc] });
        for (const sub of subs) {
          await db.execute({ sql: 'INSERT INTO custom_subjects(class,subject) VALUES(?,?)', args: [nc, sub] });
        }
      }
    }
  }

  function resolvePlatformUrl(req, cfg) {
    if (cfg?.platform_url && cfg.platform_url.trim()) return cfg.platform_url.trim().replace(/\/+$/, '');
    if (process.env.APP_BASE_URL) return process.env.APP_BASE_URL.trim().replace(/\/+$/, '');
    const proto = (req && req.headers['x-forwarded-proto']) || (req && req.protocol) || 'https';
    const host = (req && req.get('host')) || '';
    return host ? `${proto}://${host}` : '';
  }

  async function triggerGithubApkBuild(schoolRow, req) {
    const ghToken = process.env.GITHUB_TOKEN;
    const repo = process.env.GITHUB_APK_REPO || 'Ashuu5/schoolhub-apk-builder';
    const workflow = process.env.GITHUB_APK_WORKFLOW || 'build-apk.yml';
    if (!ghToken) throw new Error('Set GITHUB_TOKEN in Vercel Environment Variables to auto-build APKs.');
    const cfg = await getConfig();
    const portalUrl = resolvePlatformUrl(req, cfg);
    if (!portalUrl) throw new Error('Set Platform URL in SuperAdmin SaaS Control first.');

    const res = await fetch(`https://api.github.com/repos/${repo}/actions/workflows/${workflow}/dispatches`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${ghToken}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        ref: 'main',
        inputs: {
          portal_url: portalUrl,
          school_slug: String(schoolRow.slug),
          school_name: String(schoolRow.name || '').slice(0, 40)
        }
      })
    });
    if (!res.ok) {
      const msg = await res.text().catch(() => '');
      throw new Error(`GitHub APK Trigger Failed (${res.status}): ${msg}`);
    }
    await masterDb.execute({
      sql: "UPDATE super_schools SET apk_status='building', last_apk_build_at=? WHERE id=?",
      args: [new Date().toISOString(), schoolRow.id]
    });
    return { portalUrl };
  }

  async function checkApkReleaseReady(slug) {
    const repo = process.env.GITHUB_APK_REPO || 'Ashuu5/schoolhub-apk-builder';
    const url = `https://api.github.com/repos/${repo}/releases/tags/school-${encodeURIComponent(slug)}`;
    const headers = { 'User-Agent': 'SchoolHub-Server' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    try {
      const r = await fetch(url, { headers });
      if (!r.ok) return null;
      const d = await r.json();
      const apkAsset = (d.assets || []).find(a => String(a.name).endsWith('.apk'));
      const qrAsset = (d.assets || []).find(a => String(a.name).endsWith('-qr.png'));
      if (apkAsset) return { ready: true, apkUrl: apkAsset.browser_download_url, qrUrl: qrAsset?.browser_download_url || '' };
    } catch (e) {}
    return null;
  }

  async function resetDemoData(demoDb) {
    await ensureSchoolSaasMeta(demoDb);
    const todayStr = new Date().toISOString().slice(0, 10);
    await demoDb.batch([
      'DELETE FROM students', 'DELETE FROM teachers', 'DELETE FROM records', 'DELETE FROM fees',
      'DELETE FROM salaries', 'DELETE FROM teacher_attendance', 'DELETE FROM notifications',
      'DELETE FROM school_messages', 'DELETE FROM school_documents',
      'DELETE FROM custom_subjects', 'DELETE FROM deleted_default_subjects', 'DELETE FROM renamed_default_subjects'
    ], 'write');
    await demoDb.execute({
      sql: 'UPDATE admins SET user=?, name=?, pass=? WHERE id=(SELECT id FROM admins ORDER BY id ASC LIMIT 1)',
      args: ['admin', 'Demo Principal', bcrypt.hashSync('demo123', 10)]
    });
    await applyTemplateToSchoolDb(demoDb, 'PK_BOARDS', 'SchoolHub Live Demo Academy', { theme_id: 'emerald', look_style: 'mirror-crystal' });
    await demoDb.execute({ sql: 'INSERT INTO teachers(id,name,email,phone,joining_date,pass,active) VALUES(1,?,?,?,?,?,1)', args: ['Ayesha Khan (Demo)', 'teacher', '03001234567', todayStr, bcrypt.hashSync('demo123', 10)] });
    await demoDb.execute({ sql: 'INSERT INTO students(id,name,class,roll,cnic,parent_name,phone,joining_date,feePaid,portalLocked) VALUES(1,?,?,?,?,?,?,?,1,0)', args: ['Zain Ali (Demo)', '5', '101', '3520112345671', 'Tariq Ali', '03009876543', todayStr] });
    await demoDb.execute({ sql: 'INSERT INTO students(id,name,class,roll,cnic,parent_name,phone,joining_date,feePaid,portalLocked) VALUES(2,?,?,?,?,?,?,?,0,0)', args: ['Hira Fatima (Demo)', '5', '102', '3520112345672', 'Salman Raza', '03011122334', todayStr] });
    const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const cm = MONTHS[new Date().getMonth()], cy = String(new Date().getFullYear());
    await demoDb.execute({ sql: 'INSERT INTO fees(student_id,month,year,amount,date,received_by,class) VALUES(1,?,?,?,?,?,?)', args: [cm, cy, '4500', todayStr, 'Demo Principal', '5'] });
    await demoDb.execute({ sql: 'INSERT INTO records(type,date,class,subject,student_id,student_name,teacher_id,data,updated_at) VALUES(?,?,?,?,1,?,1,?,?)', args: ['attendance', todayStr, '5', null, 'Zain Ali (Demo)', JSON.stringify({ status: 'Present' }), new Date().toISOString()] });
    await demoDb.execute({ sql: 'INSERT INTO records(type,date,class,subject,student_id,student_name,teacher_id,data,updated_at) VALUES(?,?,?,?,null,?,1,?,?)', args: ['diary', todayStr, '5', 'English', 'All', JSON.stringify({ text: 'Read Chapter 3 & complete exercise A.' }), new Date().toISOString()] });
    await demoDb.execute({ sql: 'INSERT INTO records(type,date,class,subject,student_id,student_name,teacher_id,data,updated_at) VALUES(?,?,?,?,1,?,1,?,?)', args: ['test', todayStr, '5', '1st Term', 'Zain Ali (Demo)', JSON.stringify({ testType: '1st Term', year: cy, remarks: 'Excellent!', marks: { English: { gained: 92, total: 100 }, Urdu: { gained: 85, total: 100 }, Maths: { gained: 96, total: 100 }, Science: { gained: 88, total: 100 } } }), new Date().toISOString()] });
    await demoDb.execute({ sql: "INSERT INTO school_messages(title,message,target,posted_by,created_at) VALUES('Welcome to Live Demo!','Try creating students, teachers, fees & switching portals!','All','Demo Principal',?)", args: [new Date().toISOString()] });
    await setKv('last_demo_reset_ts', String(Date.now()));
  }

  async function getOrCreateDemoSchool(forceResetCheck = true) {
    await ensureSaasMaster();
    let r = await masterDb.execute({ sql: "SELECT * FROM super_schools WHERE slug='demo' LIMIT 1" });
    let created = false;
    if (!r.rows.length) {
      const dbInfo = await provisionTursoDatabase('demo');
      const ddb = createClient({ url: dbInfo.db_url, authToken: dbInfo.db_token || undefined });
      await initSchool(ddb, 'SchoolHub Live Demo Academy');
      await masterDb.execute({
        sql: "INSERT INTO super_schools(name,slug,admin_user,admin_pass,db_name,db_url,db_token,status,country,system_type,currency,plan_status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)",
        args: ['SchoolHub Live Demo Academy', 'demo', `demo_sys_${Date.now()}`, 'n/a', dbInfo.db_name, dbInfo.db_url, dbInfo.db_token, 'active', 'PK', 'PK_BOARDS', 'Rs.', 'demo', new Date().toISOString()]
      });
      r = await masterDb.execute({ sql: "SELECT * FROM super_schools WHERE slug='demo' LIMIT 1" });
      created = true;
    }
    const demoRow = r.rows[0];
    const demoDb = await getSchoolClient(demoRow);
    if (created) await resetDemoData(demoDb);
    else if (forceResetCheck) {
      const lastReset = Number(await getKv('last_demo_reset_ts', '0'));
      const [stC, tcC, rcC] = await Promise.all([
        demoDb.execute('SELECT COUNT(*) c FROM students').catch(() => ({ rows: [{ c: 0 }] })),
        demoDb.execute('SELECT COUNT(*) c FROM teachers').catch(() => ({ rows: [{ c: 0 }] })),
        demoDb.execute('SELECT COUNT(*) c FROM records').catch(() => ({ rows: [{ c: 0 }] }))
      ]);
      if (Date.now() - lastReset > 60 * 60 * 1000 || Number(stC.rows[0]?.c || 0) > 60 || Number(tcC.rows[0]?.c || 0) > 25 || Number(rcC.rows[0]?.c || 0) > 300) {
        await resetDemoData(demoDb);
      }
    }
    return { demoRow, demoDb };
  }

  async function runSaasMaintenance(force = false) {
    await ensureSaasMaster();
    const lastRun = Number(await getKv('last_maintenance_ts', '0'));
    if (!force && Date.now() - lastRun < 60 * 60 * 1000) return { skipped: true };
    await setKv('last_maintenance_ts', String(Date.now()));

    const cfg = await getConfig();
    const todayStr = new Date().toISOString().slice(0, 10);
    const schools = await masterDb.execute('SELECT * FROM super_schools ORDER BY id ASC');
    const summary = [];

    await masterDb.execute({ sql: 'DELETE FROM sessions WHERE created_at < ?', args: [Date.now() - 12 * 60 * 60 * 1000] }).catch(() => {});

    for (const s of schools.rows) {
      if (s.slug === 'default' || s.admin_user === 'superadmin') continue;
      if (s.slug === 'demo' || s.plan_status === 'demo') {
        try {
          const lastDemo = Number(await getKv('last_demo_reset_ts', '0'));
          if (Date.now() - lastDemo > 60 * 60 * 1000) {
            await resetDemoData(await getSchoolClient(s));
            summary.push('Demo DB reset');
          }
        } catch (e) {}
        continue;
      }

      if (s.plan_status === 'trial' && s.trial_ends_at) {
        const expMs = new Date(s.trial_ends_at).getTime();
        if (!isNaN(expMs) && Date.now() > expMs) {
          const deleteAfterMs = (Number(cfg.trial_delete_after_days) || 3) * 86400000;
          if (Date.now() > expMs + deleteAfterMs) {
            try {
              if (s.db_url && s.db_url.startsWith('libsql://') && s.db_name && !s.db_name.startsWith('manual-')) {
                await deleteTursoDatabase(s.db_name);
              }
              schoolClientCache.delete(`${s.db_url || ''}::${s.db_token || ''}`);
              await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role!='SuperAdmin'", args: [s.id] });
              await masterDb.execute({ sql: 'DELETE FROM super_schools WHERE id=?', args: [s.id] });
              summary.push(`Deleted expired trial: ${s.slug}`);
              continue;
            } catch (e) {}
          } else if (cfg.auto_lock_expired && s.status !== 'locked') {
            await masterDb.execute({ sql: "UPDATE super_schools SET status='locked' WHERE id=?", args: [s.id] });
            await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role!='SuperAdmin'", args: [s.id] });
            summary.push(`Locked expired trial: ${s.slug}`);
          }
        }
      }

      if (s.plan_status === 'paid' && cfg.auto_lock_expired && s.next_due_date && s.next_due_date < todayStr && s.status !== 'locked') {
        await masterDb.execute({ sql: "UPDATE super_schools SET status='locked' WHERE id=?", args: [s.id] });
        await masterDb.execute({ sql: "DELETE FROM sessions WHERE school_id=? AND role!='SuperAdmin'", args: [s.id] });
        summary.push(`Locked overdue school: ${s.slug}`);
      }

      try {
        const days = Math.max(7, Number(cfg.log_retention_days) || 30);
        const cutoff = new Date(Date.now() - days * 86400000).toISOString();
        const sdb = await getSchoolClient(s);
        await sdb.execute({ sql: 'DELETE FROM notifications WHERE date < ?', args: [cutoff] });
      } catch (e) {}
    }

    return { ok: 1, summary };
  }

  app.use('/api/ping', async (req, res, next) => {
    try { await runSaasMaintenance(false); } catch (e) {}
    next();
  });

  app.get('/api/saas/cron', async (req, res) => {
    const sec = process.env.CRON_SECRET;
    if (sec && req.headers.authorization !== `Bearer ${sec}` && req.query.secret !== sec) return res.status(401).json({ error: 'Unauthorized' });
    try { res.json(await runSaasMaintenance(true)); }
    catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/manifest.json', async (req, res) => {
    try {
      const slug = req.query.school ? String(req.query.school).trim().toLowerCase() : '';
      const schoolRow = slug ? await resolveSchool({ query: { school: slug }, headers: req.headers }) : await resolveSchool(req);
      const appName = schoolRow ? schoolRow.name : 'SchoolHub Portal';
      const startUrl = schoolRow && schoolRow.slug && schoolRow.slug !== 'default' ? `/?school=${encodeURIComponent(schoolRow.slug)}` : '/';
      res.setHeader('Content-Type', 'application/manifest+json');
      res.json({
        name: appName, short_name: String(appName).slice(0, 14), start_url: startUrl, scope: '/',
        display: 'standalone', orientation: 'portrait', background_color: '#F7F1E3', theme_color: '#19472F',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
        ]
      });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  // PUBLIC BOOTSTRAP: NEVER leaks personal payment account numbers unless requested inside authenticated/checkout flow
  app.get('/api/saas/bootstrap', async (req, res) => {
    try {
      const cfg = await getConfig();
      const requestedSlug = String(req.query.school || req.headers['x-school'] || '').trim().toLowerCase();
      const schoolRow = requestedSlug ? await resolveSchool({ query: { school: requestedSlug }, headers: req.headers }) : await resolveSchool(req);

      let schoolMeta = null;
      if (schoolRow) {
        const sdb = await getSchoolClient(schoolRow);
        await ensureSchoolSaasMeta(sdb);
        const r = await sdb.execute('SELECT country, system_type, currency, id_label, theme_id, look_style, exams, weekend_days FROM school WHERE id=1');
        const row = r.rows[0] || {};
        let exams = []; try { exams = JSON.parse(row.exams || '[]'); } catch (e) {}
        schoolMeta = {
          slug: schoolRow.slug, name: schoolRow.name, status: schoolRow.status,
          plan_status: schoolRow.plan_status || 'active', trial_ends_at: schoolRow.trial_ends_at || '',
          apk_status: schoolRow.apk_status || 'none',
          country: row.country || schoolRow.country || 'PK',
          system_type: row.system_type || schoolRow.system_type || 'PK_BOARDS',
          currency: row.currency || schoolRow.currency || 'Rs.',
          id_label: row.id_label || 'Parent CNIC',
          theme_id: row.theme_id || 'emerald',
          look_style: row.look_style || 'mirror-crystal',
          exams: exams.length ? exams : (SYSTEM_TEMPLATES[row.system_type || 'PK_BOARDS']?.exams || []),
          weekend_days: row.weekend_days || 'Sunday'
        };
      }

      // Only send payment method availability flags on public landing (accounts stay private until Checkout)
      res.json({
        platform_url: resolvePlatformUrl(req, cfg),
        trial_hours: cfg.trial_hours,
        demo_minutes: cfg.demo_minutes,
        pricing: cfg.pricing,
        paymentCapabilities: {
          polar: !!(cfg.payments.global.polar_checkout_url || Object.values(cfg.pricing).some(p => p.polar_url)),
          binance: !!(cfg.payments.global.binance_pay_id || cfg.payments.global.binance_usdt_address),
          payoneer: !!cfg.payments.global.payoneer_email,
          intlBank: !!cfg.payments.global.intl_iban,
          easypaisa: !!cfg.payments.pk.easypaisa_number,
          jazzcash: !!cfg.payments.pk.jazzcash_number,
          pkBank: !!cfg.payments.pk.bank_account
        },
        templates: Object.fromEntries(Object.entries(SYSTEM_TEMPLATES).map(([k, v]) => [k, {
          country: v.country, currency: v.currency, id_label: v.id_label, classes: v.classes, exams: v.exams, grading: v.grading
        }])),
        schoolMeta
      });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  // Checkout payment instructions endpoint (used when user clicks Buy / Subscribe)
  app.get('/api/saas/checkout-methods', async (req, res) => {
    try {
      const cfg = await getConfig();
      const sysKey = String(req.query.system_type || 'PK_BOARDS');
      const priceInfo = cfg.pricing[sysKey] || cfg.pricing.CUSTOM;
      const isPk = sysKey.startsWith('PK');
      res.json({
        pricing: priceInfo,
        isPk,
        pk: isPk ? cfg.payments.pk : null,
        global: cfg.payments.global
      });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/demo-login', async (req, res) => {
    try {
      const cfg = await getConfig();
      const role = ['Admin', 'Teacher', 'Parent'].includes(req.body?.role) ? req.body.role : 'Admin';
      const { demoRow, demoDb } = await getOrCreateDemoSchool(true);
      const demoExpiresAt = Date.now() + (Number(cfg.demo_minutes) || 60) * 60 * 1000;

      if (role === 'Admin') {
        const a = await demoDb.execute('SELECT * FROM admins ORDER BY id ASC LIMIT 1');
        const t = await createSession({ role: 'Admin', school_id: demoRow.id, school_slug: 'demo', user_id: a.rows[0].id, user_key: a.rows[0].user, name: a.rows[0].name || 'Demo Principal' });
        return res.json({ token: t, role: 'Admin', name: a.rows[0].name || 'Demo Principal', id: a.rows[0].id, school: 'demo', demoExpiresAt });
      }
      if (role === 'Teacher') {
        const tc = await demoDb.execute('SELECT * FROM teachers ORDER BY id ASC LIMIT 1');
        const t = await createSession({ role: 'Teacher', school_id: demoRow.id, school_slug: 'demo', user_id: tc.rows[0].id, user_key: tc.rows[0].email, name: tc.rows[0].name });
        return res.json({ token: t, role: 'Teacher', name: tc.rows[0].name, id: tc.rows[0].id, school: 'demo', demoExpiresAt });
      }
      const st = await demoDb.execute('SELECT * FROM students WHERE portalLocked=0 ORDER BY id ASC LIMIT 1');
      const t = await createSession({ role: 'Parent', school_id: demoRow.id, school_slug: 'demo', user_key: st.rows[0].cnic, name: st.rows[0].parent_name || st.rows[0].name });
      return res.json({ token: t, role: 'Parent', name: st.rows[0].parent_name || st.rows[0].name, school: 'demo', demoExpiresAt });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  // Self-registration: supports BOTH Free Trial AND Direct Subscription Purchase
  app.post('/api/saas/register-school', async (req, res) => {
    const ip = getClientIp(req);
    if (!(await checkRateLimit(ip))) return res.status(429).json({ error: 'Too many requests. Please wait 15 minutes.' });

    try {
      await ensureSaasMaster();
      const cfg = await getConfig();
      const {
        name, slug: rawSlug, system_type = 'PK_BOARDS', currency, phone, email,
        admin_name, admin_user, admin_pass, theme_id = 'emerald', look_style = 'mirror-crystal',
        mode = 'trial', pay_method = '', trx_id = '', pay_note = ''
      } = req.body;

      const slug = String(rawSlug || name || '').trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
      if (!name || !slug || !admin_user || !admin_pass || String(admin_pass).length < 6) {
        return res.status(400).json({ error: 'School Name, Code, Username & 6+ char Password required!' });
      }
      if (['default', 'demo', 'admin', 'api', 'superadmin'].includes(slug)) {
        return res.status(400).json({ error: `Code "${slug}" is reserved!` });
      }
      const dup = await masterDb.execute({ sql: 'SELECT id FROM super_schools WHERE LOWER(slug)=LOWER(?)', args: [slug] });
      if (dup.rows.length) return res.status(400).json({ error: `Code "${slug}" is already taken!` });

      const tpl = SYSTEM_TEMPLATES[system_type] || SYSTEM_TEMPLATES.PK_BOARDS;
      const dbInfo = await provisionTursoDatabase(slug);
      const schoolDb = createClient({ url: dbInfo.db_url, authToken: dbInfo.db_token || undefined });
      await initSchool(schoolDb, name.trim());

      await schoolDb.execute({
        sql: 'UPDATE admins SET user=?, name=?, pass=? WHERE user=?',
        args: [admin_user.trim(), (admin_name || 'Head Admin').trim(), bcrypt.hashSync(admin_pass, 10), 'admin']
      });
      await schoolDb.execute({ sql: 'UPDATE school SET phone=?, email=? WHERE id=1', args: [(phone || '').trim(), (email || '').trim()] });
      await applyTemplateToSchoolDb(schoolDb, system_type, name.trim(), { currency: currency || tpl.currency, theme_id, look_style });

      const trialHours = Math.max(1, Number(cfg.trial_hours) || 48);
      const trialEndsAt = new Date(Date.now() + trialHours * 3600 * 1000).toISOString();
      const priceInfo = cfg.pricing[system_type] || cfg.pricing.CUSTOM;
      const regPrice = priceInfo?.price || 4000;

      await masterDb.execute({
        sql: `INSERT INTO super_schools(name,slug,admin_user,admin_pass,db_name,db_url,db_token,status,phone,email,country,system_type,currency,monthly_fee,plan_status,trial_ends_at,next_due_date,apk_status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
        args: [name.trim(), slug, `reg_${slug}_${Date.now()}`, 'n/a', dbInfo.db_name, dbInfo.db_url, dbInfo.db_token, 'active', (phone || '').trim(), (email || '').trim(), tpl.country, system_type, currency || tpl.currency, regPrice, 'trial', trialEndsAt, trialEndsAt.slice(0, 10), 'none', new Date().toISOString()]
      });

      const scRow = (await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE slug=?', args: [slug] })).rows[0];
      const admRow = (await schoolDb.execute('SELECT id FROM admins LIMIT 1')).rows[0];

      if (mode === 'direct_buy' && trx_id && String(trx_id).trim()) {
        await masterDb.execute({
          sql: 'INSERT INTO payment_requests(school_id,school_name,school_slug,country,system_type,amount,currency,method,trx_id,proof_image,note,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)',
          args: [scRow.id, scRow.name, scRow.slug, tpl.country, system_type, regPrice, priceInfo?.currency || tpl.currency, pay_method || 'Direct Payment', String(trx_id).trim(), '', String(pay_note || 'Direct Subscribe').trim(), 'pending', new Date().toISOString()]
        });
      }

      const token = await createSession({ role: 'Admin', school_id: scRow.id, school_slug: slug, user_id: admRow.id, user_key: admin_user.trim(), name: (admin_name || 'Head Admin').trim() });

      if (sendOwnerEmail) {
        sendOwnerEmail(
          `🆕 ${mode === 'direct_buy' ? 'Direct Subscription' : 'Trial'} Registered: ${name.trim()} (${slug})`,
          `<p>School: <b>${name.trim()}</b> (${slug})<br>System: ${system_type}<br>Phone: ${phone || '-'}<br>Email: ${email || '-'}${trx_id ? `<br>Method: ${pay_method}<br>Trx ID: <b>${trx_id}</b>` : ''}</p>`
        ).catch(() => {});
      }

      res.json({ ok: 1, token, role: 'Admin', name: (admin_name || 'Head Admin').trim(), id: admRow.id, school: slug, trial_ends_at: trialEndsAt });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.put('/api/saas/school-appearance', auth(['Admin']), async (req, res) => {
    try {
      await ensureSchoolSaasMeta(req.db);
      const { theme_id, look_style, system_type, currency, id_label, apply_curriculum } = req.body;
      if (apply_curriculum && system_type && SYSTEM_TEMPLATES[system_type]) {
        await applyTemplateToSchoolDb(req.db, system_type, '', { currency, id_label, theme_id, look_style });
      } else {
        await req.db.execute({
          sql: 'UPDATE school SET theme_id=COALESCE(?,theme_id), look_style=COALESCE(?,look_style), currency=COALESCE(?,currency), id_label=COALESCE(?,id_label) WHERE id=1',
          args: [theme_id || null, look_style || null, currency || null, id_label || null]
        });
      }
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/school-billing-apk', auth(['Admin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const cfg = await getConfig();
      const sc = req.school;
      let apkStatus = sc.apk_status || 'none', apkUrl = '', qrUrl = '';
      if (sc.plan_status === 'paid' || sc.slug === 'default' || apkStatus === 'building' || apkStatus === 'ready') {
        const rel = await checkApkReleaseReady(sc.slug);
        if (rel) {
          apkStatus = 'ready'; apkUrl = `/api/apk/${sc.slug}`; qrUrl = rel.qrUrl;
          if (sc.apk_status !== 'ready') await masterDb.execute({ sql: "UPDATE super_schools SET apk_status='ready' WHERE id=?", args: [sc.id] });
        }
      }
      const reqs = await masterDb.execute({ sql: 'SELECT id, amount, currency, method, trx_id, status, created_at FROM payment_requests WHERE school_id=? ORDER BY id DESC LIMIT 10', args: [sc.id] });
      const sysKey = sc.system_type || 'PK_BOARDS';
      const priceInfo = cfg.pricing[sysKey] || cfg.pricing.CUSTOM;
      res.json({
        school: { id: sc.id, name: sc.name, slug: sc.slug, plan_status: sc.plan_status || 'active', trial_ends_at: sc.trial_ends_at || '', next_due_date: sc.next_due_date || '', monthly_fee: sc.monthly_fee || priceInfo.price, currency: sc.currency || priceInfo.currency, country: sc.country || 'PK', system_type: sysKey },
        apk: { status: apkStatus, downloadUrl: apkUrl, qrUrl },
        pricing: priceInfo,
        payments: cfg.payments,
        requests: reqs.rows
      });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.post('/api/saas/payment-submit', auth(['Admin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const { method, trx_id, amount, currency, note, proof_image } = req.body;
      if (!trx_id || !String(trx_id).trim()) return res.status(400).json({ error: 'Transaction ID / Reference is required!' });
      if (proof_image && String(proof_image).length > 3 * 1024 * 1024) return res.status(400).json({ error: 'Image max 2MB allowed' });
      const sc = req.school;
      await masterDb.execute({
        sql: 'INSERT INTO payment_requests(school_id,school_name,school_slug,country,system_type,amount,currency,method,trx_id,proof_image,note,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)',
        args: [sc.id, sc.name, sc.slug, sc.country || 'PK', sc.system_type || 'PK_BOARDS', Number(amount) || sc.monthly_fee || 0, currency || sc.currency || 'Rs.', method || 'Payment', String(trx_id).trim(), proof_image || '', String(note || '').trim(), 'pending', new Date().toISOString()]
      });
      if (sendOwnerEmail) sendOwnerEmail(`💳 Payment Submitted: ${sc.name} (${sc.slug})`, `<p>School: <b>${sc.name}</b><br>Method: ${method}<br>Trx ID: <b>${trx_id}</b><br>Amount: ${currency} ${amount}</p>`).catch(() => {});
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/notifications-paged', auth(['Admin']), async (req, res) => {
    try {
      const cfg = await getConfig();
      const offset = Math.max(0, parseInt(req.query.offset, 10) || 0);
      const date = String(req.query.date || '').trim();
      let sql = 'SELECT * FROM notifications WHERE 1=1', args = [];
      if (date) { sql += ' AND date LIKE ?'; args.push(`%${date}%`); }
      sql += ' ORDER BY id DESC LIMIT 40 OFFSET ?';
      args.push(offset);
      const r = await req.db.execute({ sql, args });
      res.json({ rows: r.rows, retentionDays: cfg.log_retention_days || 30 });
    } catch (e) { res.json({ rows: [], retentionDays: 30 }); }
  });

  app.post('/api/saas/webhook/polar', async (req, res) => {
    try {
      await ensureSaasMaster();
      const cfg = await getConfig();
      const secret = cfg.polar_webhook_secret || process.env.POLAR_WEBHOOK_SECRET;
      if (secret) {
        const sig = req.headers['webhook-signature'] || '', id = req.headers['webhook-id'] || '', ts = req.headers['webhook-timestamp'] || '';
        if (!sig) return res.status(401).json({ error: 'Missing signature' });
        const payloadStr = `${id}.${ts}.${JSON.stringify(req.body)}`;
        const keyBytes = secret.startsWith('whsec_') ? Buffer.from(secret.slice(6), 'base64') : Buffer.from(secret);
        const expected = crypto.createHmac('sha256', keyBytes).update(payloadStr).digest('base64');
        if (!sig.includes(expected)) return res.status(401).json({ error: 'Invalid signature' });
      }
      const evt = req.body || {};
      if (['order.paid', 'subscription.active', 'subscription.created'].includes(evt.type || '')) {
        const slug = String(evt.data?.metadata?.school_slug || evt.data?.customer?.metadata?.school_slug || '').trim().toLowerCase();
        if (slug) {
          const r = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE LOWER(slug)=LOWER(?)', args: [slug] });
          if (r.rows.length) {
            const sc = r.rows[0], todayStr = new Date().toISOString().slice(0, 10), nextDue = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
            const amt = evt.data?.amount ? (Number(evt.data.amount) / 100) : (sc.monthly_fee || 0);
            await masterDb.execute({ sql: "UPDATE super_schools SET status='active', plan_status='paid', last_paid_date=?, next_due_date=? WHERE id=?", args: [todayStr, nextDue, sc.id] });
            await masterDb.execute({ sql: 'INSERT INTO school_payments(school_id,school_name,month,year,amount,paid_date,method,note,next_due_after,created_at) VALUES(?,?,?,?,?,?,?,?,?,?)', args: [sc.id, sc.name, 'Auto', String(new Date().getFullYear()), amt, todayStr, 'Polar.sh Card', `Order ${evt.data?.id || ''}`, nextDue, new Date().toISOString()] });
            await triggerGithubApkBuild(sc, req).catch(() => {});
          }
        }
      }
      res.json({ ok: 1 });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/saas/superadmin/config', auth(['SuperAdmin']), async (req, res) => {
    try { res.json(await getConfig()); } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.put('/api/saas/superadmin/config', auth(['SuperAdmin']), async (req, res) => {
    try { const cur = await getConfig(); const updated = { ...cur, ...req.body }; await saveConfig(updated); res.json({ ok: 1, config: updated }); }
    catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.get('/api/saas/superadmin/payments', auth(['SuperAdmin']), async (req, res) => {
    try { await ensureSaasMaster(); const r = await masterDb.execute('SELECT * FROM payment_requests ORDER BY id DESC LIMIT 100'); res.json(r.rows); }
    catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.post('/api/saas/superadmin/payments/:id/approve', auth(['SuperAdmin']), async (req, res) => {
    try {
      await ensureSaasMaster();
      const r = await masterDb.execute({ sql: 'SELECT * FROM payment_requests WHERE id=?', args: [req.params.id] });
      if (!r.rows.length) return res.status(404).json({ error: 'Request not found' });
      const pr = r.rows[0];
      const scRes = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [pr.school_id] });
      if (!scRes.rows.length) return res.status(404).json({ error: 'School not found' });
      const sc = scRes.rows[0], todayStr = new Date().toISOString().slice(0, 10), nextDue = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
      const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      await masterDb.execute({ sql: "UPDATE payment_requests SET status='approved', reviewed_at=? WHERE id=?", args: [new Date().toISOString(), pr.id] });
      await masterDb.execute({ sql: "UPDATE super_schools SET status='active', plan_status='paid', last_paid_date=?, next_due_date=? WHERE id=?", args: [todayStr, nextDue, sc.id] });
      await masterDb.execute({ sql: 'INSERT INTO school_payments(school_id,school_name,month,year,amount,paid_date,method,note,next_due_after,created_at) VALUES(?,?,?,?,?,?,?,?,?,?)', args: [sc.id, sc.name, MONTHS[new Date().getMonth()], String(new Date().getFullYear()), pr.amount || sc.monthly_fee || 0, todayStr, pr.method, `Trx: ${pr.trx_id}`, nextDue, new Date().toISOString()] });
      let apkMsg = '';
      try { await triggerGithubApkBuild(sc, req); apkMsg = ' & APK Build started on GitHub!'; }
      catch (err) { apkMsg = ` (APK note: ${err.message})`; }
      res.json({ ok: 1, message: `Approved & Activated${apkMsg}` });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.post('/api/saas/superadmin/payments/:id/reject', auth(['SuperAdmin']), async (req, res) => {
    try { await masterDb.execute({ sql: "UPDATE payment_requests SET status='rejected', reviewed_at=? WHERE id=?", args: [new Date().toISOString(), req.params.id] }); res.json({ ok: 1 }); }
    catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.post('/api/saas/superadmin/school/:id/build-apk', auth(['SuperAdmin']), async (req, res) => {
    try {
      const r = await masterDb.execute({ sql: 'SELECT * FROM super_schools WHERE id=?', args: [req.params.id] });
      if (!r.rows.length) return res.status(404).json({ error: 'School not found' });
      const info = await triggerGithubApkBuild(r.rows[0], req);
      res.json({ ok: 1, message: `GitHub APK Build started for "${r.rows[0].slug}" (${info.portalUrl}). Ready in 2-4 mins!` });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.post('/api/saas/superadmin/run-cleanup', auth(['SuperAdmin']), async (req, res) => {
    try { res.json(await runSaasMaintenance(true)); } catch (e) { res.status(500).json({ error: e.message }); }
  });
};