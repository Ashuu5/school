(function () {
  const EXPENSE_PRESETS = ['Stationery Expense', 'Rent', 'Electricity Bill', 'Gas Bill', 'Internet / Phone Bill', 'Maintenance', 'Other (Custom)'];
  const COLLECTION_PRESETS = ['Admission Fee', 'Books / Uniform Sale', 'Exam / Paper Fund', 'Transport / Van Fee', 'Donation / Other (Custom)'];

  // 1) Login page par School Code box sirf 'default' school par dikhe, baaki sab schools/APKs mein hide ho
  function syncSchoolCodeVisibility() {
    const inp = document.getElementById('school-code');
    if (!inp) return;
    const row = inp.parentElement;
    if (!row) return;
    const urlSlug = new URLSearchParams(location.search).get('school');
    const curSlug = (window.schoolData && window.schoolData.slug) || urlSlug || '';
    const isDefault = !curSlug || curSlug.toLowerCase() === 'default';
    row.style.display = isDefault ? 'flex' : 'none';
  }
  new MutationObserver(syncSchoolCodeVisibility).observe(document.body, { childList: true, subtree: true });

  // 2) Admin Sidebar mein "Accounts & Profit" Tab Inject Karein
  function injectFinanceSidebarTab() {
    if (!sess || sess.role !== 'Admin') return;
    const menu = document.querySelector('.sidebar-menu');
    if (!menu) return;
    if (Array.from(menu.querySelectorAll('.sidebar-item')).some(x => x.dataset.finTab === '1')) return;
    const item = document.createElement('div');
    item.className = 'sidebar-item';
    item.dataset.finTab = '1';
    item.innerHTML = '💰 Accounts & Profit';
    item.onclick = function () { aTab('Finance', item); };
    const feeItem = Array.from(menu.querySelectorAll('.sidebar-item')).find(x => x.textContent.includes('Fee Paid'));
    if (feeItem && feeItem.nextSibling) menu.insertBefore(item, feeItem.nextSibling);
    else menu.appendChild(item);
  }
  new MutationObserver(injectFinanceSidebarTab).observe(document.body, { childList: true, subtree: true });

  const _origATab = window.aTab;
  window.aTab = async function (name, el) {
    if (name === 'Finance') {
      $$('.sidebar-item').forEach(t => t.classList.remove('active'));
      if (el) el.classList.add('active');
      return renderFinanceDashboard();
    }
    return _origATab(name, el);
  };

  let curMonth = MONTHS[new Date().getMonth()];
  let curYear = String(new Date().getFullYear());
  let curView = 'monthly';

  async function renderFinanceDashboard() {
    const b = $('#a-body');
    b.innerHTML = `<div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <h2 class="m0">💰 School Accounts, Expenses & Profit</h2>
        <div class="tabs m0" id="fin-subtabs">
          <div class="tab ${curView === 'monthly' ? 'active' : ''}" onclick="window._finSwitchView('monthly',this)">📅 Monthly Accounts</div>
          <div class="tab ${curView === 'yearly' ? 'active' : ''}" onclick="window._finSwitchView('yearly',this)">📊 Yearly Profit</div>
        </div>
      </div>
      <div class="row theme-filter-bar" id="fin-filters">
        <div id="fin-month-wrap" style="display:${curView === 'monthly' ? 'block' : 'none'};">
          <label>Month</label>
          <select id="fin-month" class="custom-select" onchange="window._finReload()">
            ${MONTHS.map(m => `<option ${m === curMonth ? 'selected' : ''}>${m}</option>`).join('')}
          </select>
        </div>
        <div>
          <label>Year</label>
          <input type="number" id="fin-year" class="custom-input" value="${esc(curYear)}" oninput="window._finReload()">
        </div>
      </div>
      <div id="fin-body">Loading...</div>
    </div>`;
    window._finReload();
  }

  window._finSwitchView = (v, el) => {
    curView = v;
    $$('#fin-subtabs .tab').forEach(t => t.classList.remove('active'));
    if (el) el.classList.add('active');
    if ($('#fin-month-wrap')) $('#fin-month-wrap').style.display = v === 'monthly' ? 'block' : 'none';
    window._finReload();
  };

  window._finReload = () => {
    if ($('#fin-month')) curMonth = $('#fin-month').value;
    if ($('#fin-year') && $('#fin-year').value.trim()) curYear = $('#fin-year').value.trim();
    if (curView === 'monthly') loadMonthlyFinance();
    else loadYearlyFinance();
  };

  async function loadMonthlyFinance() {
    const box = $('#fin-body');
    if (!box) return;
    box.innerHTML = 'Loading...';
    try {
      const d = await call('GET', `/finance/summary?month=${encodeURIComponent(curMonth)}&year=${encodeURIComponent(curYear)}`);
      window._finMonthlyData = d;
      const isProfit = d.netProfit >= 0;

      box.innerHTML = `
        <div class="stat-summary-bar">
          <div class="stat-chip"><small>🎓 Student Fees (${d.studentFeeCount})</small><b style="color:#16a34a;">Rs. ${d.studentFeeTotal.toLocaleString()}</b></div>
          <div class="stat-chip"><small>➕ Extra Collection</small><b style="color:#0284c7;">Rs. ${d.extraCollectionTotal.toLocaleString()}</b></div>
          <div class="stat-chip"><small>💵 Total Collection</small><b style="color:#15803d;">Rs. ${d.totalCollection.toLocaleString()}</b></div>
          <div class="stat-chip"><small>👨‍🏫 Teacher Salaries (${d.teacherSalaryCount})</small><b style="color:#d97706;">Rs. ${d.teacherSalaryTotal.toLocaleString()}</b></div>
          <div class="stat-chip"><small>🧾 Other Expenses</small><b style="color:#dc2626;">Rs. ${d.manualExpenseTotal.toLocaleString()}</b></div>
          <div class="stat-chip"><small>💸 Total Expenses</small><b style="color:#b91c1c;">Rs. ${d.totalExpense.toLocaleString()}</b></div>
          <div class="stat-chip" style="border:2px solid ${isProfit ? '#16a34a' : '#dc2626'};">
            <small>${isProfit ? '📈 Net Profit' : '📉 Net Loss'} (${esc(d.month)} ${esc(d.year)})</small>
            <b style="color:${isProfit ? '#16a34a' : '#dc2626'};font-size:18px;">Rs. ${d.netProfit.toLocaleString()}</b>
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <button class="green btn-xs" onclick="window._finOpenAddModal('expense')">➕ Add Expense</button>
          <button class="blue btn-xs" onclick="window._finOpenAddModal('collection')">➕ Add Extra Collection</button>
          <button class="btn-export" onclick="window._finExportMonthly()">📥 Export Monthly Report</button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;">
          <div class="card m0" style="padding:16px;">
            <h3 style="margin-top:0;color:#b91c1c;">💸 School Expenses (${d.expenses.length})</h3>
            <div class="msg info" style="font-size:12.5px;margin-bottom:10px;">
              👨‍🏫 <b>Teacher Salaries (Auto from Salaries tab):</b> Rs. ${d.teacherSalaryTotal.toLocaleString()} (${d.teacherSalaryCount} payments)
            </div>
            <div class="table-wrap">
              <table>
                <tr><th>Category / Title</th><th>Amount</th><th>Date</th><th>Action</th></tr>
                ${d.expenses.map(e => `<tr>
                  <td><b>${esc(e.title)}</b><br><small style="color:#64748b;">${esc(e.category)}${e.note ? ` • ${esc(e.note)}` : ''}</small></td>
                  <td><b>Rs. ${Number(e.amount).toLocaleString()}</b></td>
                  <td><small>${esc(e.date)}</small></td>
                  <td style="white-space:nowrap;">
                    <button class="btn-xs" onclick="window._finOpenEditModal('expense',${e.id})">✏️</button>
                    <button class="red btn-xs" onclick="window._finDeleteItem('expense',${e.id})">🗑️</button>
                  </td>
                </tr>`).join('') || '<tr><td colspan="4">No manual expenses added for this month</td></tr>'}
              </table>
            </div>
          </div>

          <div class="card m0" style="padding:16px;">
            <h3 style="margin-top:0;color:#15803d;">💵 Collections (${d.extraCollections.length})</h3>
            <div class="msg info" style="font-size:12.5px;margin-bottom:10px;">
              🎓 <b>Student Fees (Auto from Fee tab):</b> Rs. ${d.studentFeeTotal.toLocaleString()} (${d.studentFeeCount} receipts)
            </div>
            <div class="table-wrap">
              <table>
                <tr><th>Category / Title</th><th>Amount</th><th>Date</th><th>Action</th></tr>
                ${d.extraCollections.map(c => `<tr>
                  <td><b>${esc(c.title)}</b><br><small style="color:#64748b;">${esc(c.category)}${c.note ? ` • ${esc(c.note)}` : ''}</small></td>
                  <td><b>Rs. ${Number(c.amount).toLocaleString()}</b></td>
                  <td><small>${esc(c.date)}</small></td>
                  <td style="white-space:nowrap;">
                    <button class="btn-xs" onclick="window._finOpenEditModal('collection',${c.id})">✏️</button>
                    <button class="red btn-xs" onclick="window._finDeleteItem('collection',${c.id})">🗑️</button>
                  </td>
                </tr>`).join('') || '<tr><td colspan="4">No extra collections added for this month</td></tr>'}
              </table>
            </div>
          </div>
        </div>
      `;
    } catch (e) {
      box.innerHTML = '<div class="msg error">Failed to load accounts.</div>';
    }
  }

  async function loadYearlyFinance() {
    const box = $('#fin-body');
    if (!box) return;
    box.innerHTML = 'Loading...';
    try {
      const d = await call('GET', `/finance/yearly?year=${encodeURIComponent(curYear)}`);
      window._finYearlyData = d;
      const t = d.totals;
      const isProfit = t.netProfit >= 0;

      box.innerHTML = `
        <div class="stat-summary-bar">
          <div class="stat-chip"><small>🎓 Student Fees (${esc(d.year)})</small><b>Rs. ${t.studentFees.toLocaleString()}</b></div>
          <div class="stat-chip"><small>➕ Extra Collection</small><b>Rs. ${t.extraCollection.toLocaleString()}</b></div>
          <div class="stat-chip"><small>💵 Total Yearly Income</small><b style="color:#16a34a;">Rs. ${t.totalCollection.toLocaleString()}</b></div>
          <div class="stat-chip"><small>👨‍🏫 Teacher Salaries</small><b>Rs. ${t.teacherSalaries.toLocaleString()}</b></div>
          <div class="stat-chip"><small>🧾 Other Expenses</small><b>Rs. ${t.otherExpenses.toLocaleString()}</b></div>
          <div class="stat-chip"><small>💸 Total Yearly Expenses</small><b style="color:#dc2626;">Rs. ${t.totalExpense.toLocaleString()}</b></div>
          <div class="stat-chip" style="border:2px solid ${isProfit ? '#16a34a' : '#dc2626'};">
            <small>${isProfit ? '📈 Yearly Net Profit' : '📉 Yearly Net Loss'} (${esc(d.year)})</small>
            <b style="color:${isProfit ? '#16a34a' : '#dc2626'};font-size:18px;">Rs. ${t.netProfit.toLocaleString()}</b>
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;margin-bottom:12px;">
          <button class="btn-export" onclick="window._finExportYearly()">📥 Export Yearly Report</button>
        </div>

        <div class="table-wrap">
          <table>
            <tr>
              <th>Month</th>
              <th>Student Fees</th>
              <th>Extra Income</th>
              <th>Total Income</th>
              <th>Teacher Salaries</th>
              <th>Other Expenses</th>
              <th>Total Expenses</th>
              <th>Profit / Loss</th>
            </tr>
            ${d.months.map(m => `<tr>
              <td><b style="cursor:pointer;color:var(--theme-mid);text-decoration:underline;" onclick="window._finJumpMonth('${m.month}')">${esc(m.month)}</b></td>
              <td>Rs. ${m.studentFees.toLocaleString()}</td>
              <td>Rs. ${m.extraCollection.toLocaleString()}</td>
              <td><b>Rs. ${m.totalCollection.toLocaleString()}</b></td>
              <td>Rs. ${m.teacherSalaries.toLocaleString()}</td>
              <td>Rs. ${m.otherExpenses.toLocaleString()}</td>
              <td><b>Rs. ${m.totalExpense.toLocaleString()}</b></td>
              <td><span class="badge ${m.netProfit >= 0 ? 'ok' : 'lock'}">Rs. ${m.netProfit.toLocaleString()}</span></td>
            </tr>`).join('')}
            <tr style="background:#FAF5E8;font-weight:800;">
              <td>TOTAL (${esc(d.year)})</td>
              <td>Rs. ${t.studentFees.toLocaleString()}</td>
              <td>Rs. ${t.extraCollection.toLocaleString()}</td>
              <td>Rs. ${t.totalCollection.toLocaleString()}</td>
              <td>Rs. ${t.teacherSalaries.toLocaleString()}</td>
              <td>Rs. ${t.otherExpenses.toLocaleString()}</td>
              <td>Rs. ${t.totalExpense.toLocaleString()}</td>
              <td style="color:${isProfit ? '#16a34a' : '#dc2626'};">Rs. ${t.netProfit.toLocaleString()}</td>
            </tr>
          </table>
        </div>
      `;
    } catch (e) {
      box.innerHTML = '<div class="msg error">Failed to load yearly report.</div>';
    }
  }

  window._finJumpMonth = m => {
    curMonth = m;
    if ($('#fin-month')) $('#fin-month').value = m;
    window._finSwitchView('monthly', document.querySelector('#fin-subtabs .tab'));
  };

  window._finOpenAddModal = (kind) => {
    const isExp = kind === 'expense';
    const presets = isExp ? EXPENSE_PRESETS : COLLECTION_PRESETS;
    openModalBox(`
      <h3 style="margin-top:0;">${isExp ? '💸 Add School Expense' : '💵 Add Extra Collection'} (${esc(curMonth)} ${esc(curYear)})</h3>
      <label>Category</label>
      <select id="fin-cat" class="custom-select" onchange="if(!this.value.includes('Custom'))$('#fin-title').value=this.value;else $('#fin-title').value='';">
        ${presets.map(p => `<option value="${esc(p)}">${esc(p)}</option>`).join('')}
      </select>
      <label>Title / Name</label>
      <input id="fin-title" class="custom-input" value="${esc(presets[0])}" placeholder="e.g. Electricity Bill / Custom item" ${NA}>
      <label>Amount (Rs.)</label>
      <input id="fin-amt" type="number" step="any" class="custom-input" placeholder="e.g. 5000">
      <label>Date</label>
      <input id="fin-date" type="date" class="custom-input" value="${today()}">
      <label>Note (Optional)</label>
      <input id="fin-note" class="custom-input" placeholder="Optional details..." ${NA}>
      <button class="green w-100" onclick="window._finSaveItem('${kind}')">💾 Save</button>
      <button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:6px;">Cancel</button>
    `, '440px');
  };

  window._finSaveItem = async (kind) => {
    const category = $('#fin-cat').value;
    const title = $('#fin-title').value.trim() || category;
    const amount = $('#fin-amt').value;
    const date = $('#fin-date').value || today();
    const note = $('#fin-note').value.trim();
    if (!amount || Number(amount) <= 0) return toast('Enter valid amount', 'error');
    await call('POST', `/finance/${kind}`, { month: curMonth, year: curYear, category, title, amount, date, note });
    await logNotif(`Admin ${getActorName()} added ${kind === 'expense' ? 'Expense' : 'Extra Collection'}: ${title} (${curMonth} ${curYear}, Rs. ${amount})`);
    $('.modal-overlay').remove();
    toast('Saved!');
    loadMonthlyFinance();
  };

  window._finOpenEditModal = (kind, id) => {
    const d = window._finMonthlyData;
    const list = kind === 'expense' ? (d?.expenses || []) : (d?.extraCollections || []);
    const item = list.find(x => x.id === id);
    if (!item) return;
    const presets = kind === 'expense' ? EXPENSE_PRESETS : COLLECTION_PRESETS;
    openModalBox(`
      <h3 style="margin-top:0;">✏️ Edit ${kind === 'expense' ? 'Expense' : 'Collection'}</h3>
      <label>Category</label>
      <select id="fin-ed-cat" class="custom-select">
        ${[...new Set([item.category, ...presets])].map(p => `<option ${p === item.category ? 'selected' : ''}>${esc(p)}</option>`).join('')}
      </select>
      <label>Title</label>
      <input id="fin-ed-title" class="custom-input" value="${esc(item.title)}" ${NA}>
      <label>Amount (Rs.)</label>
      <input id="fin-ed-amt" type="number" step="any" class="custom-input" value="${item.amount}">
      <label>Date</label>
      <input id="fin-ed-date" type="date" class="custom-input" value="${esc(item.date)}">
      <label>Note</label>
      <input id="fin-ed-note" class="custom-input" value="${esc(item.note || '')}" ${NA}>
      <button class="green w-100" onclick="window._finSaveEdit('${kind}',${id})">💾 Update</button>
      <button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:6px;">Cancel</button>
    `, '440px');
  };

  window._finSaveEdit = async (kind, id) => {
    const category = $('#fin-ed-cat').value;
    const title = $('#fin-ed-title').value.trim();
    const amount = $('#fin-ed-amt').value;
    const date = $('#fin-ed-date').value;
    const note = $('#fin-ed-note').value.trim();
    if (!title || !amount || Number(amount) <= 0) return toast('Valid title and amount required', 'error');
    await call('PUT', `/finance/${kind}/${id}`, { category, title, amount, date, note });
    await logNotif(`Admin ${getActorName()} edited ${kind}: ${title} (Rs. ${amount})`);
    $('.modal-overlay').remove();
    toast('Updated!');
    loadMonthlyFinance();
  };

  window._finDeleteItem = (kind, id) => {
    confirmModal('Delete Record', 'Delete this record?', async () => {
      await call('DELETE', `/finance/${kind}/${id}`);
      await logNotif(`Admin ${getActorName()} deleted ${kind} #${id} (${curMonth} ${curYear})`);
      toast('Deleted!');
      loadMonthlyFinance();
    });
  };

  window._finExportMonthly = () => {
    const d = window._finMonthlyData;
    if (!d) return;
    const sections = [
      {
        title: 'Monthly Summary',
        headers: ['Item', 'Amount'],
        rows: [
          ['Student Fees (Auto)', `Rs. ${d.studentFeeTotal}`],
          ['Extra Collection (Manual)', `Rs. ${d.extraCollectionTotal}`],
          ['TOTAL COLLECTION', `Rs. ${d.totalCollection}`],
          ['Teacher Salaries (Auto)', `Rs. ${d.teacherSalaryTotal}`],
          ['Other Expenses (Manual)', `Rs. ${d.manualExpenseTotal}`],
          ['TOTAL EXPENSES', `Rs. ${d.totalExpense}`],
          ['NET PROFIT / LOSS', `Rs. ${d.netProfit}`]
        ]
      },
      {
        title: 'Teacher Salaries Paid',
        headers: ['Teacher', 'Amount', 'Date', 'Paid By'],
        rows: (d.salaries || []).map(s => [s.teacher_name, `Rs. ${s.amount}`, s.date, s.admin_name || 'Admin'])
      },
      {
        title: 'School Expenses (Manual)',
        headers: ['Category', 'Title', 'Amount', 'Date', 'Note', 'By'],
        rows: (d.expenses || []).map(e => [e.category, e.title, `Rs. ${e.amount}`, e.date, e.note || '-', e.added_by || 'Admin'])
      },
      {
        title: 'Extra Collections (Manual)',
        headers: ['Category', 'Title', 'Amount', 'Date', 'Note', 'By'],
        rows: (d.extraCollections || []).map(c => [c.category, c.title, `Rs. ${c.amount}`, c.date, c.note || '-', c.added_by || 'Admin'])
      }
    ];
    openExportModal(`Accounts Report (${d.month} ${d.year})`, [['Month', `${d.month} ${d.year}`], ['Net Profit/Loss', `Rs. ${d.netProfit}`]], [], [], `Accounts_${d.month}_${d.year}`, sections);
  };

  window._finExportYearly = () => {
    const d = window._finYearlyData;
    if (!d) return;
    const rows = d.months.map(m => [
      m.month, `Rs. ${m.studentFees}`, `Rs. ${m.extraCollection}`, `Rs. ${m.totalCollection}`,
      `Rs. ${m.teacherSalaries}`, `Rs. ${m.otherExpenses}`, `Rs. ${m.totalExpense}`, `Rs. ${m.netProfit}`
    ]);
    rows.push([
      `TOTAL (${d.year})`, `Rs. ${d.totals.studentFees}`, `Rs. ${d.totals.extraCollection}`, `Rs. ${d.totals.totalCollection}`,
      `Rs. ${d.totals.teacherSalaries}`, `Rs. ${d.totals.otherExpenses}`, `Rs. ${d.totals.totalExpense}`, `Rs. ${d.totals.netProfit}`
    ]);
    openExportModal(`Yearly Profit Report (${d.year})`, [['Year', d.year], ['Yearly Net Profit', `Rs. ${d.totals.netProfit}`]], ['Month', 'Student Fees', 'Extra Income', 'Total Income', 'Teacher Salaries', 'Other Expenses', 'Total Expenses', 'Profit / Loss'], rows, `Yearly_Profit_${d.year}`);
  };
})();