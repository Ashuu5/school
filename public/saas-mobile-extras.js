(function(){
function buildPrintCss(sz){
  const base=`@media print{html,body{background:#FFFFFF!important;background-image:none!important;margin:0!important;}div.sh-auth-row,div.sh-kpi-strip{page-break-inside:avoid!important;break-inside:avoid!important;}div.sh-auth-row{display:flex!important;justify-content:space-between!important;align-items:flex-end!important;gap:8px!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important;padding:0 4px!important;margin-top:8px!important;}div.sh-auth-row>div.sh-auth-box{flex:1 1 0!important;min-width:0!important;max-width:48%!important;text-align:center!important;}div.sh-auth-row img.sh-auth-img{max-width:92%!important;max-height:44px!important;width:auto!important;height:auto!important;object-fit:contain!important;display:block!important;margin:0 auto 3px!important;}div.sh-auth-row div.sh-auth-line{font-size:10px!important;padding-top:2px!important;word-break:break-word!important;}}`;
  if(sz==='A5'){
    return base+`@media print{@page{size:A5 portrait;margin:4mm!important;}html,body{margin:0!important;padding:2px 6px!important;}h2{font-size:14.5px!important;margin:1px 0!important;}h3{font-size:11.5px!important;margin:1px 0!important;}p,div{margin-top:2px!important;margin-bottom:2px!important;}img:not(.sh-auth-img){max-height:36px!important;max-width:36px!important;}.sh-dark-meta{font-size:10.5px!important;line-height:1.2!important;}table{margin:3px 0!important;width:100%!important;}th,td{padding:2.5px 4px!important;font-size:9.5px!important;line-height:1.15!important;}.badge{padding:1.5px 5px!important;font-size:8.5px!important;margin:1px!important;}div.sh-auth-row{margin-top:4px!important;padding:0 4px!important;}div.sh-auth-row img.sh-auth-img{max-height:34px!important;max-width:80px!important;}div.sh-auth-row div.sh-auth-line{font-size:9px!important;padding-top:2px!important;}}`;
  }
  if(sz==='58mm'){
    return base+`@media print{@page{size:58mm auto;margin:1.5mm!important;}html,body{margin:0!important;padding:2px!important;box-sizing:border-box!important;}h2{font-size:11.5px!important;margin:2px 0!important;}h3{font-size:10px!important;margin:2px 0!important;}img:not(.sh-auth-img){max-height:32px!important;max-width:32px!important;}.sh-dark-meta{font-size:9px!important;line-height:1.2!important;}table{width:100%!important;table-layout:fixed!important;margin:3px 0!important;}th,td{font-size:7.5px!important;padding:2px 1px!important;word-break:break-word!important;}.badge{font-size:7.5px!important;padding:1px 4px!important;margin:1px!important;}.receipt-row{font-size:9px!important;padding:3px 0!important;}div.sh-auth-row{gap:4px!important;padding:0 1px!important;margin-top:6px!important;}div.sh-auth-row img.sh-auth-img{max-width:44px!important;max-height:24px!important;}div.sh-auth-row div.sh-auth-line{font-size:7.5px!important;}}`;
  }
  if(sz==='80mm'){
    return base+`@media print{@page{size:80mm auto;margin:2mm!important;}html,body{margin:0!important;padding:3px!important;box-sizing:border-box!important;}h2{font-size:13px!important;margin:2px 0!important;}table{width:100%!important;table-layout:fixed!important;margin:3px 0!important;}th,td{font-size:8.5px!important;padding:2px 2px!important;word-break:break-word!important;}.badge{font-size:8px!important;padding:1.5px 5px!important;margin:1px!important;}.receipt-row{font-size:10px!important;}div.sh-auth-row{gap:6px!important;margin-top:6px!important;}div.sh-auth-row img.sh-auth-img{max-width:62px!important;max-height:32px!important;}div.sh-auth-row div.sh-auth-line{font-size:8.5px!important;}}`;
  }
  return base;
}

const css=document.createElement('style');
css.id='sf-mobile-extras-css';
css.textContent=`
.sf-v-scroll{width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:6px;}
.sf-acc-card{background:#FFFDF9;border:1.5px solid #E2D9C2;border-radius:14px;padding:12px 14px;margin-bottom:10px;box-shadow:0 4px 12px rgba(0,0,0,0.04);}
.sf-acc-item{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 10px;border-radius:10px;background:#FAF6EC;border:1px solid #EAE0C8;margin-top:6px;font-size:12.5px;}
@media(max-width:768px){
  .sf-v-scroll #print-result-area{min-width:700px!important;width:700px!important;box-sizing:border-box!important;zoom:0.48;}
  .sf-v-scroll .receipt-box{min-width:440px!important;width:440px!important;max-width:440px!important;margin:0 auto!important;box-sizing:border-box!important;zoom:0.78;}
  .sf-v-scroll #print-result-area table,#print-result-area table,.sf-v-scroll .receipt-box table{display:table!important;width:100%!important;border-collapse:collapse!important;}
  .sf-v-scroll #print-result-area thead,#print-result-area thead{display:table-header-group!important;}
  .sf-v-scroll #print-result-area tbody,#print-result-area tbody{display:table-row-group!important;}
  .sf-v-scroll #print-result-area tr,#print-result-area tr{display:table-row!important;border:none!important;margin:0!important;padding:0!important;box-shadow:none!important;background:transparent!important;}
  .sf-v-scroll #print-result-area th,.sf-v-scroll #print-result-area td,#print-result-area th,#print-result-area td{display:table-cell!important;width:auto!important;text-align:center!important;padding:6px 8px!important;border:1px solid #E2D9C2!important;}
  .sf-v-scroll #print-result-area th:first-child,.sf-v-scroll #print-result-area td:first-child,#print-result-area th:first-child,#print-result-area td:first-child{text-align:left!important;}
  .sf-v-scroll #print-result-area td::before,#print-result-area td::before{display:none!important;content:none!important;}
  .sf-v-scroll #print-result-area .sh-kpi-strip{grid-template-columns:repeat(4,1fr)!important;}
  .sf-v-scroll #print-result-area .sh-rtpl-grid{grid-template-columns:1fr 1fr!important;}
}
#sf-apk-print-host{display:none;}
@media print{
  html,body,body.sf-apk-printing{background:#FFFFFF!important;background-image:none!important;margin:0!important;padding:0!important;height:auto!important;min-height:0!important;}
  body.sf-apk-printing>*:not(#sf-apk-print-host){display:none!important;}
  body.sf-apk-printing #sf-apk-print-host{display:block!important;background:#FFFFFF!important;box-sizing:border-box!important;}
  body.sf-apk-printing .no-print,body.sf-apk-printing .share-bar,body.sf-apk-printing button{display:none!important;}
}`;
document.head.appendChild(css);

function normalizeSz(raw){
  const s=String(raw||'').toLowerCase().trim();
  if(!s)return '';
  if(s.includes('58'))return '58mm';
  if(s.includes('80'))return '80mm';
  if(/\ba5\b/.test(s)||s==='a5')return 'A5';
  if(/\ba4\b/.test(s)||s==='a4')return 'A4';
  return '';
}

document.addEventListener('change',e=>{
  const el=e.target;
  if(el&&(el.tagName==='SELECT'||el.type==='radio')){
    const txt=(el.value||'')+' '+(el.options?.[el.selectedIndex]?.text||'');
    if(/58|80|thermal|\ba5\b|\ba4\b/i.test(txt)){const n=normalizeSz(txt);if(n)window._sfLatestPrintSize=n;}
  }
},true);

document.addEventListener('click',e=>{
  const btn=e.target?.closest?.('button,.tab,.badge,[data-size],[onclick*="print"],[onclick*="Size"]');
  if(!btn)return;
  const txt=(btn.dataset?.size||'')+' '+(btn.getAttribute('onclick')||'')+' '+(btn.textContent||'');
  if(/58|80|thermal|\ba5\b|\ba4\b/i.test(txt)){const n=normalizeSz(txt);if(n)window._sfLatestPrintSize=n;}
},true);

function detectPrintSize(sizeOverride,srcEl){
  let n=normalizeSz(sizeOverride);
  if(n)return n;
  if(window._sfLatestPrintSize)return window._sfLatestPrintSize;
  const scope=srcEl?.closest('.modal-overlay,.card,#a-body,#p-body,#t-body')||document;
  const scopedSels=Array.from(scope.querySelectorAll('select')).reverse(),allSels=Array.from(document.querySelectorAll('select')).reverse();
  for(const s of [...scopedSels,...allSels]){
    if(s.offsetParent===null)continue;
    const meta=(s.id||'')+' '+(s.name||'')+' '+(s.getAttribute('onchange')||'')+' '+Array.from(s.options).map(o=>o.value+' '+o.text).join(' ');
    if(/58\s*mm|80\s*mm|thermal|paper|printer|\ba5\b/i.test(meta)){n=normalizeSz(s.value+' '+(s.options?.[s.selectedIndex]?.text||''));if(n)return n;}
  }
  const act=document.querySelector('button.active[onclick*="print"],button.active[onclick*="Size"],.active[data-size],input[type="radio"]:checked');
  if(act){n=normalizeSz((act.value||'')+' '+(act.dataset?.size||'')+' '+(act.textContent||''));if(n)return n;}
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i),v=localStorage.getItem(k)||'';if(/print|paper|size|thermal/i.test(k)){n=normalizeSz(v);if(n)return n;}}}catch(e){}
  return 'A4';
}

function applyDynamicPageStyle(sz){
  document.body.classList.remove('sf-sz-58mm','sf-sz-80mm','sf-sz-A5','sf-sz-A4');
  document.body.classList.add('sf-sz-'+sz);
  let ps=document.getElementById('sf-dynamic-page-css');
  if(!ps){ps=document.createElement('style');ps.id='sf-dynamic-page-css';document.head.appendChild(ps);}
  ps.textContent=buildPrintCss(sz);
}

function loadHtml2Canvas(){
  if(window.html2canvas)return Promise.resolve(window.html2canvas);
  return new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';s.onload=()=>res(window.html2canvas);s.onerror=()=>rej(new Error('Image converter failed to load'));document.head.appendChild(s);});
}

window._saasShareElementAsImage=async(elId,caption='SchoolField Voucher')=>{
  const src=document.getElementById(elId);if(!src)return toast('Nothing to capture','error');
  toast('📸 Creating PC-quality voucher image...','info');
  try{
    const h2c=await loadHtml2Canvas();
    const isRes=elId==='print-result-area'||!!src.querySelector('#print-result-area')||src.id.includes('result');
    const targetW=isRes?780:480;
    const wrap=document.createElement('div');
    wrap.style.cssText=`position:fixed;left:-9999px;top:0;background:#fff;padding:16px;z-index:-1;width:${targetW}px;box-sizing:border-box;`;
    const clone=src.cloneNode(true);
    clone.style.zoom='1';clone.style.width='100%';clone.style.maxWidth='100%';clone.style.minWidth='0';
    clone.querySelectorAll('table').forEach(tb=>{tb.style.display='table';tb.style.width='100%';});
    clone.querySelectorAll('tr').forEach(tr=>{tr.style.display='table-row';});
    clone.querySelectorAll('th,td').forEach(td=>{td.style.display='table-cell';});
    clone.querySelectorAll('.receipt-box').forEach(rb=>{rb.style.zoom='1';rb.style.width='100%';rb.style.maxWidth='448px';rb.style.minWidth='0';rb.style.margin='0 auto';});
    clone.querySelectorAll('.no-print,.share-bar,button').forEach(b=>b.remove());
    wrap.appendChild(clone);document.body.appendChild(wrap);
    const canvas=await h2c(wrap,{scale:2,backgroundColor:'#ffffff',useCORS:true,allowTaint:true,windowWidth:900});
    wrap.remove();
    const dataUrl=canvas.toDataURL('image/png');
    if(window.Android?.shareImage){window.Android.shareImage(dataUrl,caption);return;}
    const blob=await(await fetch(dataUrl)).blob();
    const file=new File([blob],`SchoolField_${Date.now()}.png`,{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:caption,text:caption});return;}
    const a=document.createElement('a');a.href=dataUrl;a.download=`SchoolField_${Date.now()}.png`;document.body.appendChild(a);a.click();a.remove();
    toast('📸 Voucher image saved! Share it in WhatsApp.');
  }catch(e){toast(e.message||'Could not share image','error');}
};

function buildYearlySlipModalHtml(title,personRowsHtml,tableRows,grandTotal,yr,cur,printId){
  const sn=window.schoolData?.name||'SchoolField',lg=window.schoolData?.logo||'/icon-192.png';
  const stamp=window._saasState?.schoolMeta?.stamp_image||'',sig=window._saasState?.schoolMeta?.signature_image||'';
  const authF=(stamp||sig)?`<div class="sh-auth-row">${sig?`<div class="sh-auth-box"><img src="${sig}" class="sh-auth-img"><div class="sh-auth-line">Principal</div></div>`:'<div></div>'}${stamp?`<div class="sh-auth-box"><img src="${stamp}" class="sh-auth-img"><div class="sh-auth-line">Official Stamp</div></div>`:'<div></div>'}</div>`:'';
  return `<div id="${printId}" class="vtpl-${window._saasState?.schoolMeta?.voucher_template||'classic-official'}"><div class="receipt-box" style="margin:0 auto!important;max-width:520px;"><div class="receipt-header"><img src="${lg}"><h2>${esc(sn)}</h2><p>${esc(title)} — ${esc(yr)}</p></div><div class="receipt-body">${personRowsHtml}<table style="width:100%;margin:8px 0;font-size:11.5px;"><tr><th>Month</th><th>Paid Dates</th><th>Total</th></tr>${tableRows.map(r=>`<tr><td><b>${r.m}</b></td><td><small>${esc(r.dates||'-')}</small></td><td><b>${r.tot?`${esc(cur)} ${r.tot.toLocaleString()}`:'-'}</b></td></tr>`).join('')}<tr><td colspan="2"><b>GRAND ANNUAL PAID (${esc(yr)})</b></td><td><b>${esc(cur)} ${grandTotal.toLocaleString()}</b></td></tr></table>${authF}</div></div></div><div style="text-align:center;margin-top:12px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;"><button class="green btn-xs" onclick="printElement('${printId}')">🖨️ Print Yearly Slip</button><button class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">Close</button></div>`;
}

window._saasOpenYearlyFeeSlip=async(sid,stName,stCls,year)=>{
  try{
    const d=await call('GET',`/saas/student-fee-summary/${sid||0}?name=${encodeURIComponent(stName||'')}&class=${encodeURIComponent(stCls||'')}`),st=d.student,fees=d.fees||[];
    const yr=String(year||new Date().getFullYear()),cur=window._saasState?.schoolMeta?.currency||window.schoolData?.currency||'Rs.';
    const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
    const rows=MONTHS.map(m=>{const list=fees.filter(f=>f.month===m&&String(f.year)===yr);const tot=list.reduce((a,b)=>a+(Number(b.amount)||0),0);return {m,tot,dates:list.map(x=>`${x.date||'-'} (${cur}${x.amount})`).join(', ')};});
    openModalBox(buildYearlySlipModalHtml('ANNUAL FEE RECEIPT',`<div class="receipt-row"><span>Student</span><span><b>${esc(st.name)}</b> (Class ${esc(st.class)})</span></div><div class="receipt-row"><span>Parent</span><span>${esc(st.parent_name||'-')}</span></div>`,rows,rows.reduce((a,b)=>a+b.tot,0),yr,cur,'print-yr-fee-slip'),'600px');
  }catch(e){}
};

window._saasOpenYearlyCoreSalarySlip=async(tid,tName,year)=>{
  try{
    const d=await call('GET',`/saas/teacher-salary-summary/${tid||0}?name=${encodeURIComponent(tName||'')}`),tc=d.teacher,sals=d.salaries||[];
    const yr=String(year||new Date().getFullYear()),cur=window._saasState?.schoolMeta?.currency||window.schoolData?.currency||'Rs.';
    const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
    const rows=MONTHS.map(m=>{const list=sals.filter(s=>s.month===m&&String(s.year)===yr);const tot=list.reduce((a,b)=>a+(Number(b.amount)||0),0);return {m,tot,dates:list.map(x=>`${x.date||'-'} (${cur}${x.amount})`).join(', ')};});
    openModalBox(buildYearlySlipModalHtml('ANNUAL SALARY STATEMENT',`<div class="receipt-row"><span>Teacher</span><span><b>${esc(tc.name)}</b></span></div>`,rows,rows.reduce((a,b)=>a+b.tot,0),yr,cur,'print-yr-sal-slip'),'600px');
  }catch(e){}
};

async function enhanceCombinedMonthlyVoucher(pa){
  if(!pa||pa.dataset.sfVoucherChecked==='1')return;
  pa.dataset.sfVoucherChecked='1';
  const body=pa.querySelector('.receipt-body');if(!body)return;
  const rows=Array.from(body.querySelectorAll('.receipt-row'));
  const mRow=rows.find(r=>/month|period/i.test(r.firstElementChild?.textContent||''))||rows.find(r=>/(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{4}/i.test(r.textContent||''));
  if(!mRow)return;
  const mParts=(mRow.lastElementChild?.textContent||'').match(/(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})/i);
  if(!mParts)return;
  const cur=window._saasState?.schoolMeta?.currency||window.schoolData?.currency||'Rs.';
  const stRow=rows.find(r=>/student/i.test(r.firstElementChild?.textContent||''));
  const tcRow=rows.find(r=>/teacher|staff/i.test(r.firstElementChild?.textContent||''));
  const isSal=!stRow&&(!!tcRow||/salary/i.test(pa.textContent||''));

  if(isSal&&tcRow){
    const tName=tcRow.lastElementChild?.textContent?.replace(/\(.*?\)/g,'').trim()||'';
    if(!tName)return;
    try{
      const d=await call('GET',`/saas/teacher-salary-summary/0?name=${encodeURIComponent(tName)}`,undefined,true);
      const sameM=(d.salaries||[]).filter(s=>s.month.toLowerCase()===mParts[1].toLowerCase()&&String(s.year)===mParts[2]);
      if(sameM.length>1){
        const tot=sameM.reduce((a,b)=>a+(Number(b.amount)||0),0);
        const amtRow=rows.find(r=>/amount|paid|total|salary/i.test(r.firstElementChild?.textContent||''));
        if(amtRow)amtRow.lastElementChild.innerHTML=`<b>${esc(cur)} ${tot.toLocaleString()}</b>`;
        if(!body.querySelector('.sf-fee-inst')){
          mRow.insertAdjacentHTML('afterend',`<div class="sf-fee-inst" style="margin:6px 0;padding:7px 10px;background:#FAF6EC;border:1px solid #E2D9C2;border-radius:8px;font-size:11.5px;"><b>📅 Salary Installments (${esc(mParts[1])} ${esc(mParts[2])}):</b>${sameM.map(x=>`<div style="display:flex;justify-content:space-between;margin-top:3px;"><span>${esc(x.date||'-')}</span><b>${esc(cur)} ${Number(x.amount).toLocaleString()}</b></div>`).join('')}</div>`);
        }
      }
      const bar=pa.querySelector('.share-bar')||pa.parentElement?.querySelector('.share-bar');
      if(bar&&!bar.querySelector('[data-sf-yr-sal="1"]')){
        const yb=document.createElement('button');yb.type='button';yb.className='btn-xs no-print';yb.dataset.sfYrSal='1';yb.textContent='📅 Yearly Salary Slip';
        yb.onclick=()=>window._saasOpenYearlyCoreSalarySlip(d.teacher?.id||0,tName,mParts[2]);
        bar.appendChild(yb);
      }
    }catch(e){}
  }else if(stRow){
    const rawSt=stRow.lastElementChild?.textContent?.trim()||'',cRow=rows.find(r=>/class/i.test(r.firstElementChild?.textContent||''));
    const stName=rawSt.replace(/\(.*?\)/g,'').trim(),stCls=(cRow?.lastElementChild?.textContent?.trim())||(rawSt.match(/Class\s+([^)]+)/i)?.[1]?.trim())||'';
    const stId=window._currentStudentId||window._lastFeeStudentId||document.querySelector('[data-sid]')?.dataset?.sid||0;
    try{
      const d=await call('GET',`/saas/student-fee-summary/${stId}?name=${encodeURIComponent(stName)}&class=${encodeURIComponent(stCls)}`,undefined,true);
      const sameM=(d.fees||[]).filter(f=>f.month.toLowerCase()===mParts[1].toLowerCase()&&String(f.year)===mParts[2]);
      if(sameM.length>1){
        const tot=sameM.reduce((a,b)=>a+(Number(b.amount)||0),0);
        const amtRow=rows.find(r=>/amount|paid|total|fee/i.test(r.firstElementChild?.textContent||''));
        if(amtRow)amtRow.lastElementChild.innerHTML=`<b>${esc(cur)} ${tot.toLocaleString()}</b>`;
        if(!body.querySelector('.sf-fee-inst')){
          mRow.insertAdjacentHTML('afterend',`<div class="sf-fee-inst" style="margin:6px 0;padding:7px 10px;background:#FAF6EC;border:1px solid #E2D9C2;border-radius:8px;font-size:11.5px;"><b>📅 Payment Installments (${esc(mParts[1])} ${esc(mParts[2])}):</b>${sameM.map(x=>`<div style="display:flex;justify-content:space-between;margin-top:3px;"><span>${esc(x.date||'-')}</span><b>${esc(cur)} ${Number(x.amount).toLocaleString()}</b></div>`).join('')}</div>`);
        }
      }
      const bar=pa.querySelector('.share-bar')||pa.parentElement?.querySelector('.share-bar');
      if(bar&&!bar.querySelector('[data-sf-yr-fee="1"]')){
        const yb=document.createElement('button');yb.type='button';yb.className='btn-xs no-print';yb.dataset.sfYrFee='1';yb.textContent='📅 Yearly Fee Slip';
        yb.onclick=()=>window._saasOpenYearlyFeeSlip(d.student?.id||stId,stName,stCls,mParts[2]);
        bar.appendChild(yb);
      }
    }catch(e){}
  }
}

function enhanceTeacherActivityAccordion(){
  const tb=document.getElementById('t-body');if(!tb)return;
  const h=tb.querySelector('h2,h3');if(!h||!/activity/i.test(h.textContent||''))return;
  const wrap=tb.querySelector('.table-wrap'),tbl=wrap?.querySelector('table');if(!wrap||!tbl||tbl.dataset.sfAccDone==='1')return;
  const trs=Array.from(tbl.querySelectorAll('tr')).filter(r=>!r.querySelector('th')&&r.querySelectorAll('td').length>=5);
  if(trs.length<2)return;
  tbl.dataset.sfAccDone='1';
  const groups=new Map();
  trs.forEach((tr,idx)=>{
    const tds=Array.from(tr.querySelectorAll('td')),dt=tds[0]?.textContent?.trim()||'-',tp=tds[1]?.textContent?.trim()||'-',cl=tds[2]?.textContent?.trim()||'-',sb=tds[3]?.textContent?.trim()||'-',st=tds[4]?.textContent?.trim()||'-';
    const key=`${dt}||${tp}||${cl}||${sb}`;
    if(!groups.has(key))groups.set(key,{dt,tp,cl,sb,items:[]});
    groups.get(key).items.push({tr,st,idx});
  });
  let acc=document.getElementById('sf-tact-acc');if(acc)acc.remove();
  acc=document.createElement('div');acc.id='sf-tact-acc';
  const bar=document.createElement('div');bar.style.cssText='display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;';
  bar.innerHTML=`<span class="badge info">📦 Summary View (${groups.size} Groups / ${trs.length} Records)</span><button type="button" class="gray btn-xs" id="sf-act-toggle">📋 Show All Individual Cards</button>`;
  acc.appendChild(bar);
  groups.forEach(g=>{
    const card=document.createElement('div');card.className='sf-acc-card';
    const isMulti=g.items.length>1;
    card.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;"><div><b>📅 ${esc(g.dt)} • ${esc(g.tp.toUpperCase())} • Class ${esc(g.cl)}</b>${g.sb&&g.sb!=='-'?` <span class="badge info">${esc(g.sb)}</span>`:''}<br><small style="color:#64748b;">${isMulti?`${g.items.length} Students`:`Student: <b>${esc(g.items[0].st)}</b>`}</small></div><div style="display:flex;gap:6px;flex-wrap:wrap;">${isMulti?`<button type="button" class="green btn-xs" onclick="const l=this.closest('.sf-acc-card').querySelector('.sf-acc-list');l.style.display=l.style.display==='none'?'block':'none'">👁️ View / Edit (${g.items.length}) ▾</button>`:''}</div></div><div class="sf-acc-list" style="display:${isMulti?'none':'block'};margin-top:6px;"></div>`;
    const listDiv=card.querySelector('.sf-acc-list');
    g.items.forEach(({tr,st})=>{
      const row=document.createElement('div');row.className='sf-acc-item';
      const nm=document.createElement('span');nm.innerHTML=`<b>🎓 ${esc(st)}</b>`;
      const act=document.createElement('div');act.style.cssText='display:flex;gap:5px;flex-wrap:wrap;';
      Array.from(tr.querySelectorAll('button')).forEach(origBtn=>{
        const pb=document.createElement('button');pb.type='button';pb.className=origBtn.className||'btn-xs';pb.textContent=origBtn.textContent;
        pb.onclick=()=>origBtn.click();
        act.appendChild(pb);
      });
      row.appendChild(nm);row.appendChild(act);listDiv.appendChild(row);
    });
    acc.appendChild(card);
  });
  wrap.parentElement.insertBefore(acc,wrap);
  wrap.style.display='none';
  bar.querySelector('#sf-act-toggle').onclick=function(){const raw=wrap.style.display==='none';wrap.style.display=raw?'block':'none';acc.querySelectorAll('.sf-acc-card').forEach(c=>c.style.display=raw?'none':'block');this.textContent=raw?'📦 Summary View':'📋 Show All Individual Cards';};
}

let vUid=0;
function syncMonthWiseYearHeadings(){
  document.querySelectorAll('h2,h3,h4,b,div').forEach(el=>{
    if(el.children.length>1)return;
    const t=el.textContent||'';
    if(!/Month-wise\s*\(\d{4}\)/i.test(t))return;
    const wrap=el.closest('.card,.modal-box,#p-body,#a-body')||el.parentElement?.parentElement;
    const yrInp=wrap?.querySelector('input[type="number"]');
    if(yrInp&&/^\d{4}$/.test(yrInp.value)){
      const next=t.replace(/Month-wise\s*\(\d{4}\)/i,`Month-wise (${yrInp.value})`);
      if(t!==next)el.textContent=next;
      if(yrInp.dataset.sfYrBind!=='1'){
        yrInp.dataset.sfYrBind='1';
        yrInp.addEventListener('input',()=>setTimeout(syncMonthWiseYearHeadings,40));
        yrInp.addEventListener('change',()=>setTimeout(syncMonthWiseYearHeadings,40));
      }
    }
  });
}

function enhanceStudentFeeHistoryTables(){
  document.querySelectorAll('table').forEach(tbl=>{
    if(tbl.dataset.sfFeeGrp==='1')return;
    const ths=Array.from(tbl.querySelectorAll('th')).map(x=>x.textContent.trim().toUpperCase());
    if(!(ths.includes('MONTH')&&ths.includes('YEAR')&&ths.includes('AMOUNT')&&ths.includes('DATE')))return;
    const trs=Array.from(tbl.querySelectorAll('tr')).filter(r=>!r.querySelector('th')&&r.querySelectorAll('td').length>=5);
    if(trs.length<2)return;
    tbl.dataset.sfFeeGrp='1';
    const mIdx=ths.indexOf('MONTH'),yIdx=ths.indexOf('YEAR'),cIdx=ths.indexOf('CLASS'),aIdx=ths.indexOf('AMOUNT'),dIdx=ths.indexOf('DATE'),bIdx=ths.indexOf('BY');
    const cur=(window._saasState?.schoolMeta?.currency||window.schoolData?.currency||'Rs.');
    const groups=new Map();
    trs.forEach(tr=>{
      const tds=tr.querySelectorAll('td');
      const m=tds[mIdx]?.textContent?.trim()||'',y=tds[yIdx]?.textContent?.trim()||'',cl=cIdx>=0?(tds[cIdx]?.textContent?.trim()||''):'';
      const key=`${m}||${y}||${cl}`;
      if(!groups.has(key))groups.set(key,{m,y,cl,rows:[]});
      const amtTxt=tds[aIdx]?.textContent?.trim()||'0',amt=parseFloat(amtTxt.replace(/^[^\d]+/,'').replace(/,/g,'').replace(/[^0-9.]/g,''))||0;
      const dt=tds[dIdx]?.textContent?.trim()||'-',by=bIdx>=0?(tds[bIdx]?.textContent?.trim()||'-'):'-';
      const rcBtn=tr.querySelector('button[onclick*="Receipt"],button:not(.red)'),delBtn=tr.querySelector('button.red,button[onclick*="Del"],button[onclick*="delete"]');
      groups.get(key).rows.push({tr,amt,amtTxt,dt,by,rcBtn,delBtn});
    });
    const tb=tbl.querySelector('tbody')||tbl;
    groups.forEach(g=>{
      if(g.rows.length<=1)return;
      const total=g.rows.reduce((s,x)=>s+x.amt,0);
      const first=g.rows[0],firstTds=first.tr.querySelectorAll('td');
      firstTds[mIdx].innerHTML=`<b>${esc(g.m)}</b> <span class="badge info">${g.rows.length}x</span>`;
      firstTds[aIdx].innerHTML=`<b>${esc(cur)} ${total.toLocaleString()}</b>`;
      firstTds[dIdx].innerHTML=`<small>${g.rows.map(x=>`${esc(x.dt)} (${esc(cur)} ${x.amt.toLocaleString()})`).join('<br>')}</small>`;
      if(bIdx>=0)firstTds[bIdx].textContent=[...new Set(g.rows.map(x=>x.by))].join(', ');
      if(first.delBtn){
        const newDel=first.delBtn.cloneNode(true);
        newDel.onclick=()=>{
          openModalBox(`<h3 style="margin-top:0;">🗑️ Manage ${esc(g.m)} ${esc(g.y)} Payments</h3><p style="font-size:12.5px;color:#64748b;">Select which installment to delete:</p>${g.rows.map((r,ri)=>`<div class="doc-card" style="justify-content:space-between;"><span><b>${esc(r.dt)}</b> — ${esc(cur)} ${r.amt.toLocaleString()} (${esc(r.by)})</span><button type="button" class="red btn-xs" id="sf-del-inst-${ri}">🗑️ Del</button></div>`).join('')}<button type="button" class="gray w-100" style="margin-top:10px;" onclick="this.closest('.modal-overlay').remove()">Close</button>`,'460px');
          g.rows.forEach((r,ri)=>{const b=document.getElementById('sf-del-inst-'+ri);if(b)b.onclick=()=>{document.querySelector('.modal-overlay')?.remove();r.delBtn?.click();};});
        };
        first.delBtn.replaceWith(newDel);
      }
      g.rows.slice(1).forEach(r=>r.tr.style.display='none');
    });
  });
}
function enhancePrintAndShareUi(){
  const card=document.getElementById('saas-country-card');
  if(card){const row=card.querySelector('#sc-sys-type')?.closest('.row');if(row)row.style.display='none';}
  document.querySelectorAll('input[type="date"]').forEach((inp,idx)=>{
    if(inp.dataset.sfLbl==='1')return;
    inp.dataset.sfLbl='1';
    const prev=inp.previousElementSibling;
    if(!prev||prev.tagName!=='LABEL'){
      const lblTxt=inp.getAttribute('placeholder')||inp.title||(idx%2===0?'From Date':'To Date');
      const l=document.createElement('small');l.style.cssText='display:block;font-size:10.5px;font-weight:700;color:#475569;margin-bottom:2px;';l.textContent='📅 '+lblTxt;
      inp.parentElement?.insertBefore(l,inp);
    }
  });
  enhanceTeacherActivityAccordion();
  syncMonthWiseYearHeadings();
  enhanceStudentFeeHistoryTables();
  const pa=document.getElementById('print-area');if(pa)enhanceCombinedMonthlyVoucher(pa);
  document.querySelectorAll('[id^="print-"], .receipt-box').forEach(el=>{
    if(el.id==='sf-apk-print-host')return;
    if(el.classList.contains('receipt-box')&&el.parentElement?.id?.startsWith('print-'))return;
    if(!el.id)el.id='sf-vcap-'+(++vUid);
    if(el.parentElement&&!el.parentElement.classList.contains('sf-v-scroll')&&!el.classList.contains('sf-v-scroll')){
      if(el.closest('.modal-box')||el.id==='print-result-area'||el.id.startsWith('print-'))el.parentElement.classList.add('sf-v-scroll');
    }
    if(el.dataset.sfImgShare==='1')return;
    el.dataset.sfImgShare='1';
    const bar=el.querySelector('.share-bar')||el.parentElement?.querySelector('.share-bar');
    const btn=document.createElement('button');
    btn.type='button';btn.className='share-btn wa no-print';
    btn.style.cssText='margin:6px 4px;cursor:pointer;';
    btn.textContent='📸 Share Voucher Image (WhatsApp)';
    btn.onclick=()=>window._saasShareElementAsImage(el.id,(window.schoolData?.name||'SchoolField')+' Voucher');
    if(bar)bar.appendChild(btn);else el.insertAdjacentElement('afterend',btn);
  });
}

function patchApkPrint(){
  if(window._sfApkPrintPatched||typeof window.printElement!=='function')return;
  window._sfApkPrintPatched=true;
  const _orig=window.printElement;
  window.printElement=function(elementId,sizeOverride){
    const src=document.getElementById(elementId);
    const sz=detectPrintSize(sizeOverride,src);
    applyDynamicPageStyle(sz);
    let fitSt=null;
    if(src){
      src.classList.remove('sf-sz-58mm','sf-sz-80mm','sf-sz-A5','sf-sz-A4');
      src.classList.add('sf-sz-'+sz);
      fitSt=document.createElement('style');
      fitSt.textContent=buildPrintCss(sz);
      src.prepend(fitSt);
    }
    if(window.Android?.printPage){
      if(!src)return _orig(elementId,sizeOverride);
      let host=document.getElementById('sf-apk-print-host');
      if(!host){host=document.createElement('div');host.id='sf-apk-print-host';document.body.appendChild(host);}
      host.innerHTML='';
      const wMap={'58mm':'54mm','80mm':'74mm','A5':'140mm','A4':'100%'};
      const mMap={'58mm':'0','80mm':'0','A5':'0 auto','A4':'0 auto'};
      const wVal=wMap[sz]||'100%',mVal=mMap[sz]||'0 auto';
      host.style.setProperty('width',wVal,'important');
      host.style.setProperty('max-width',wVal,'important');
      host.style.setProperty('min-width','0','important');
      host.style.setProperty('margin',mVal,'important');
      host.style.setProperty('padding',sz==='58mm'?'2px':'6px','important');
      host.style.setProperty('background','#fff','important');
      host.style.setProperty('box-sizing','border-box','important');
      const clone=src.cloneNode(true);
      clone.classList.add('sf-sz-'+sz);
      clone.style.setProperty('zoom','1','important');
      clone.style.setProperty('width',wVal,'important');
      clone.style.setProperty('max-width',wVal,'important');
      clone.style.setProperty('min-width','0','important');
      clone.style.setProperty('margin',mVal,'important');
      clone.style.setProperty('box-sizing','border-box','important');
      clone.querySelectorAll('.receipt-box').forEach(rb=>{
        rb.style.setProperty('zoom','1','important');
        rb.style.setProperty('width','100%','important');
        rb.style.setProperty('max-width','100%','important');
        rb.style.setProperty('min-width','0','important');
        rb.style.setProperty('margin','0 auto','important');
      });
      clone.querySelectorAll('.no-print,.share-bar,button').forEach(x=>x.remove());
      host.appendChild(clone);
      document.body.classList.add('sf-apk-printing');
      try{
        if(window.Android.printPageWithSize)window.Android.printPageWithSize((window.schoolData?.name||'SchoolField')+' ('+sz+')',sz);
        else window.Android.printPage((window.schoolData?.name||'SchoolField')+' ('+sz+')');
      }catch(e){window.Android.printPage((window.schoolData?.name||'SchoolField'));}
      setTimeout(()=>{document.body.classList.remove('sf-apk-printing');host.innerHTML='';host.style.cssText='';if(fitSt&&fitSt.parentNode)fitSt.remove();},2500);
      return;
    }
    const r=_orig(elementId,sizeOverride);
    setTimeout(()=>{if(src)src.classList.remove('sf-sz-58mm','sf-sz-80mm','sf-sz-A5','sf-sz-A4');if(fitSt&&fitSt.parentNode)fitSt.remove();},800);
    return r;
  };
}

(async function initAutoTopInstallBar(){
  if(window.Android||window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true)return;
  if('serviceWorker'in navigator){
    try{
      const _sl=(new URLSearchParams(location.search).get('school')||(location.pathname.match(/^\/(?:school|api\/saas\/pwa)\/([^/?#]+)/i)||[])[1]||'').trim().toLowerCase();
      const _sc=_sl&&_sl!=='demo'&&/^\/school\//i.test(location.pathname)?`/school/${encodeURIComponent(_sl)}/`:'/';
      const _ur=_sc==='/'?'/api/saas/app-sw.js':`${_sc}sw.js`;
      const existing=await navigator.serviceWorker.getRegistration(_sc);
      if(!existing)await navigator.serviceWorker.register(_ur,{scope:_sc});
    }catch(e){}
  }
  window._sfRenderTopInstallBar=()=>{
    if(window.Android||window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true)return;
    const slug=(new URLSearchParams(location.search).get('school')||(location.pathname.match(/^\/(?:school|api\/saas\/pwa)\/([^/?#]+)/i)||[])[1]||'').trim().toLowerCase();
    if(!slug||slug==='demo')return;
    const ua=navigator.userAgent||'',isInApp=/FBAN|FBAV|Instagram|WhatsApp|Line|MicroMessenger/i.test(ua),isIOS=/iPhone|iPad|iPod/i.test(ua);
    if(!isInApp&&!isIOS&&!window._sfDeferredInstall)return;
    const schoolName=window.schoolData?.name||slug.toUpperCase();
    const iconUrl=slug?`/api/saas/pwa-icon/${encodeURIComponent(slug)}/192.png`:'/icon-192.png';
    let bar=document.getElementById('sf-top-install-bar');
    if(!bar){
      bar=document.createElement('div');bar.id='sf-top-install-bar';bar.className='no-print';
      bar.style.cssText='position:sticky;top:0;z-index:999995;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:linear-gradient(135deg,#19472F,#0F2E1E);color:#FBF7EE;border-bottom:2px solid #C8A24A;font-size:12px;box-shadow:0 6px 18px rgba(0,0,0,0.2);';
      document.body.prepend(bar);
    }
    let actionHtml='';
    if(isInApp){
      actionHtml=`<button type="button" id="sf-inst-copy" style="width:auto!important;margin:0!important;padding:6px 11px!important;border-radius:50px!important;background:#E5C878!important;color:#133423!important;font-weight:800!important;font-size:11.5px!important;">📋 Copy Link</button>`;
    }else if(window._sfDeferredInstall){
      actionHtml=`<button type="button" id="sf-inst-go" style="width:auto!important;margin:0!important;padding:6px 12px!important;border-radius:50px!important;background:#E5C878!important;color:#133423!important;font-weight:800!important;font-size:11.5px!important;">📲 Install App</button>`;
    }
    const subTxt=isInApp?'Open in Chrome / Safari to install':(isIOS?'Tap Share ⬆️ → Add to Home Screen':'Install official school app');
    bar.innerHTML=`<div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;"><img src="${iconUrl}" style="width:32px;height:32px;border-radius:8px;background:#fff;padding:2px;object-fit:contain;flex-shrink:0;"><div style="min-width:0;"><b style="display:block;color:#F5DF98;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(schoolName)}</b><small style="color:#E2ECE6;font-size:11px;">${subTxt}</small></div></div><div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">${actionHtml}<button type="button" onclick="this.closest('#sf-top-install-bar').remove();" style="width:24px!important;height:24px!important;min-width:24px!important;padding:0!important;margin:0!important;border-radius:50%!important;background:rgba(255,255,255,0.15)!important;color:#fff!important;font-size:12px!important;">✕</button></div>`;
    const go=document.getElementById('sf-inst-go');
    if(go)go.onclick=async()=>{
      if(!window._sfDeferredInstall)return;
      try{
        await window._sfDeferredInstall.prompt();
        const c=await window._sfDeferredInstall.userChoice;
        if(c?.outcome==='accepted'){bar.remove();window._sfDeferredInstall=null;}
      }catch(e){}
    };
    const cp=document.getElementById('sf-inst-copy');
    if(cp)cp.onclick=()=>{navigator.clipboard?.writeText(location.href).then(()=>toast('📋 Link copied! Paste in Chrome or Safari to install.')).catch(()=>toast(location.href));};
  };
  setTimeout(window._sfRenderTopInstallBar,900);
})();

if(typeof window.runExportFormat==='function'){
  window.runExportFormat=function(fmt){
    const job=window._exportJob;if(!job)return;
    const unesc=v=>{let s=String(v??''),p;do{p=s;s=s.replace(/&amp;/gi,'&').replace(/&lt;/gi,'<').replace(/&gt;/gi,'>').replace(/&quot;/gi,'"').replace(/&#39;|&#039;/gi,"'");}while(s!==p);return s;};
    const hSafe=v=>unesc(v).replace(/[<>"']/g,c=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const{title,subtitleLines,headers,rows,filenameBase,sections}=job,allS=sections&&sections.length?sections:[{title:'',headers,rows}],sn=unesc((window.schoolData&&window.schoolData.name)||'SchoolHub'),cleanTitle=unesc(title),tMid=getComputedStyle(document.documentElement).getPropertyValue('--theme-mid').trim()||'#19472F';
    let lg=(window.schoolData&&window.schoolData.logo)||(window._saasState&&window._saasState.schoolMeta&&window._saasState.schoolMeta.logo)||'';
    if(!lg)lg=location.origin+'/icon-192.png';
    if(lg.startsWith('/'))lg=location.origin+lg;
    let content='',mime='text/plain;charset=utf-8',ext='txt';
    if(fmt==='excel'){
      mime='application/vnd.ms-excel';ext='xls';
      const maxCols=Math.max(1,...allS.map(s=>(s.headers||[]).length));
      const xlsXml=`<!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>Report</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]-->`;
      const metaRows=subtitleLines.map(l=>`<tr><td colspan="${maxCols}" bgcolor="#FAF5E8" style="background-color:#FAF5E8;font-size:11pt;padding:5px 8px;border:1px solid #EAE0C8;"><b>${hSafe(l[0])}:</b> ${hSafe(l[1])}</td></tr>`).join('');
      const tblRows=allS.map(sec=>{
        const cc=(sec.headers||[]).length||maxCols;
        const secH=sec.title?`<tr><td colspan="${cc}" bgcolor="#F3EAD3" style="background-color:#F3EAD3;color:${tMid};font-weight:bold;font-size:12pt;padding:8px;border:1px solid #C8A24A;">${hSafe(sec.title)} (${sec.rows.length})</td></tr>`:'';
        const th=`<tr>${sec.headers.map(h=>`<th bgcolor="${tMid}" style="background-color:${tMid};color:#FFFFFF;padding:8px 10px;border:1px solid #C8A24A;text-align:left;font-size:11pt;font-weight:bold;"><font color="#FFFFFF"><b>${hSafe(h)}</b></font></th>`).join('')}</tr>`;
        const tr=sec.rows.length?sec.rows.map((r,i)=>{const bg=i%2===0?'#FFFFFF':'#FAF6EC';return `<tr bgcolor="${bg}">${r.map(c=>`<td bgcolor="${bg}" style="background-color:${bg};color:#111111;padding:7px 10px;border:1px solid #DCD2BC;font-size:10.5pt;mso-number-format:'\\@';">${hSafe(c)}</td>`).join('')}</tr>`;}).join(''):`<tr><td colspan="${cc}" style="padding:8px;border:1px solid #DCD2BC;text-align:center;color:#777;">No records</td></tr>`;
        return `${secH}${th}${tr}<tr><td colspan="${cc}"></td></tr>`;
      }).join('');
      content=`\uFEFF<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8">${xlsXml}<style>body{font-family:Calibri,Arial,sans-serif;}table{border-collapse:collapse;}</style></head><body><table border="1" cellspacing="0" cellpadding="6"><tr><td colspan="${maxCols}" align="center" bgcolor="#FFFFFF" style="text-align:center;font-size:15pt;font-weight:bold;color:${tMid};padding:10px;"><font color="${tMid}" size="4"><b>${hSafe(sn)}</b></font></td></tr><tr><td colspan="${maxCols}" align="center" bgcolor="#FFFFFF" style="text-align:center;font-size:12pt;font-weight:bold;color:#333333;padding:6px;"><b>${hSafe(cleanTitle)}</b></td></tr>${metaRows}<tr><td colspan="${maxCols}" bgcolor="#FAF5E8" style="background-color:#FAF5E8;font-size:10pt;color:#666666;padding:4px 8px;border:1px solid #EAE0C8;">Generated on: ${today()}</td></tr>${tblRows}</table></body></html>`;
    }else if(fmt==='word'){
      mime='application/msword';ext='doc';
      const maxCols=Math.max(1,...allS.map(s=>(s.headers||[]).length));
      const isWide=maxCols>=6;
      const meta=subtitleLines.map(l=>`<div style="font-size:11.5px;color:#444;margin:2px 0;"><b>${hSafe(l[0])}:</b> ${hSafe(l[1])}</div>`).join('');
      const tbls=allS.map(sec=>{const th=sec.headers.map(h=>`<th style="background-color:${tMid};color:#fff;padding:${isWide?'6px':'9px 10px'};border:1px solid #C8A24A;text-align:left;font-size:${isWide?'10.5px':'12px'};white-space:nowrap;">${hSafe(h)}</th>`).join(''),tr=sec.rows.length?sec.rows.map((r,i)=>`<tr style="background-color:${i%2===0?'#fff':'#FAF6EC'};">${r.map(c=>`<td style="padding:${isWide?'5px 6px':'8px 10px'};border:1px solid #DCD2BC;font-size:${isWide?'10.5px':'12px'};">${hSafe(c)}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="${sec.headers.length}" style="padding:8px;border:1px solid #DCD2BC;text-align:center;color:#777;">No records</td></tr>`;return `${sec.title?`<h3 style="margin:18px 0 6px;color:${tMid};border-bottom:2px solid #C8A24A;padding-bottom:4px;">${hSafe(sec.title)} (${sec.rows.length})</h3>`:''}<table><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table>`;}).join('');
      const logoHtml=`<div style="text-align:center;margin:0 auto 8px;"><img src="${lg}" width="72" height="72" style="width:72px;height:72px;object-fit:contain;display:inline-block;"></div>`;
      content=`\uFEFF<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>@page{size:${isWide?'A4 landscape':'A4 portrait'};margin:10mm;}body{font-family:Calibri,Arial,sans-serif;padding:12px;}table{border-collapse:collapse;width:100%;margin:8px 0 14px;}th{white-space:nowrap;}</style></head><body>${logoHtml}<h2 style="margin:0 0 4px;color:${tMid};text-align:center;">${hSafe(sn)}</h2><h3 style="margin:0 0 12px;color:#333;text-align:center;">${hSafe(cleanTitle)}</h3><div style="background-color:#FAF5E8;padding:10px 14px;border:1px solid #EAE0C8;border-radius:6px;margin-bottom:10px;">${meta}<div style="font-size:11px;color:#666;margin-top:4px;">Generated on: ${today()}</div></div>${tbls}</body></html>`;
    }else{
      const out=['================================================================================',`  ${sn.toUpperCase()} — ${cleanTitle}`,...subtitleLines.map(l=>`  ${unesc(l[0])}: ${unesc(l[1])}`),`  Generated: ${today()}`,'================================================================================'];
      allS.forEach(sec=>{const cw=sec.headers.map((h,i)=>{let m=String(unesc(h)).length;sec.rows.forEach(r=>{m=Math.max(m,String(unesc(r[i]??'')).length);});return Math.min(Math.max(m+2,10),36);});const pad=(v,w)=>{const s=String(unesc(v??'')).replace(/\s+/g,' ');return s.length>=w?s.slice(0,w-1)+' ':s+' '.repeat(w-s.length);},d='-'.repeat(Math.min(cw.reduce((a,b)=>a+b,0),115));if(sec.title)out.push('',`>>> ${unesc(sec.title).toUpperCase()} (${sec.rows.length}) <<<`);out.push(d,sec.headers.map((h,i)=>pad(h,cw[i])).join(''),d);if(sec.rows.length)sec.rows.forEach(r=>out.push(r.map((c,i)=>pad(c,cw[i])).join('')));else out.push('  (No records)');out.push(d);});
      content='\uFEFF'+out.join('\r\n');
    }
    const blob=new Blob([content],{type:mime}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`${filenameBase}_${today()}.${ext}`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
    const m=$('.modal-overlay');if(m)m.remove();
  };
}
new MutationObserver(()=>{enhancePrintAndShareUi();patchApkPrint();}).observe(document.body,{childList:true,subtree:true});
setTimeout(()=>{enhancePrintAndShareUi();patchApkPrint();},200);
})();