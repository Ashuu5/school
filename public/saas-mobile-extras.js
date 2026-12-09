(function(){
const css=document.createElement('style');
css.id='sf-mobile-extras-css';
css.textContent=`
.sf-v-scroll{width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:6px;}
@media(max-width:768px){
  .sf-v-scroll #print-result-area{min-width:720px!important;width:720px!important;box-sizing:border-box!important;zoom:0.46;}
  .sf-v-scroll .receipt-box{min-width:440px!important;width:440px!important;max-width:440px!important;margin:0 auto!important;box-sizing:border-box!important;zoom:0.78;}
  .sf-v-scroll #print-result-area .sh-kpi-strip{grid-template-columns:repeat(4,1fr)!important;}
  .sf-v-scroll #print-result-area .sh-rtpl-grid{grid-template-columns:1fr 1fr!important;}
}
#sf-apk-print-host{display:none;}
@media print{
  body.sf-apk-printing>*:not(#sf-apk-print-host){display:none!important;}
  body.sf-apk-printing #sf-apk-print-host{display:block!important;background:#fff!important;padding:10px!important;}
  body.sf-apk-printing #sf-apk-print-host #print-result-area,body.sf-apk-printing #sf-apk-print-host .receipt-box{zoom:1!important;min-width:0!important;width:100%!important;max-width:100%!important;}
  body.sf-apk-printing .no-print,body.sf-apk-printing .share-bar,body.sf-apk-printing button{display:none!important;}
}`;
document.head.appendChild(css);

function loadHtml2Canvas(){
  if(window.html2canvas)return Promise.resolve(window.html2canvas);
  return new Promise((res,rej)=>{
    const s=document.createElement('script');
    s.src='https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';
    s.onload=()=>res(window.html2canvas);
    s.onerror=()=>rej(new Error('Image converter failed to load'));
    document.head.appendChild(s);
  });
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
    clone.style.zoom='1';
    clone.style.width='100%';
    clone.style.maxWidth='100%';
    clone.querySelectorAll('.receipt-box').forEach(rb=>{rb.style.zoom='1';rb.style.width='100%';rb.style.maxWidth='448px';rb.style.margin='0 auto';});
    clone.querySelectorAll('.no-print,.share-bar,button').forEach(b=>b.remove());
    wrap.appendChild(clone);document.body.appendChild(wrap);
    const canvas=await h2c(wrap,{scale:2,backgroundColor:'#ffffff',useCORS:true,allowTaint:true,windowWidth:targetW+40});
    wrap.remove();
    const dataUrl=canvas.toDataURL('image/png');
    if(window.Android?.shareImage){window.Android.shareImage(dataUrl,caption);return;}
    const blob=await(await fetch(dataUrl)).blob();
    const file=new File([blob],`SchoolField_${Date.now()}.png`,{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      await navigator.share({files:[file],title:caption,text:caption});
      return;
    }
    const a=document.createElement('a');a.href=dataUrl;a.download=`SchoolField_${Date.now()}.png`;document.body.appendChild(a);a.click();a.remove();
    toast('📸 Voucher image saved! Share it in WhatsApp.');
  }catch(e){toast(e.message||'Could not share image','error');}
};

let vUid=0;
function enhancePrintAndShareUi(){
  const card=document.getElementById('saas-country-card');
  if(card){
    const row=card.querySelector('#sc-sys-type')?.closest('.row');
    if(row)row.style.display='none';
  }
  const candidates=[];
  document.querySelectorAll('[id^="print-"], .receipt-box').forEach(el=>{
    if(el.id==='sf-apk-print-host')return;
    if(el.classList.contains('receipt-box')&&el.parentElement?.id?.startsWith('print-'))return;
    candidates.push(el);
  });
  candidates.forEach(el=>{
    if(!el.id)el.id='sf-vcap-'+(++vUid);
    if(el.parentElement&&!el.parentElement.classList.contains('sf-v-scroll')&&!el.classList.contains('sf-v-scroll')){
      if(el.closest('.modal-box')||el.id==='print-result-area'||el.id.startsWith('print-')){
        el.parentElement.classList.add('sf-v-scroll');
      }
    }
    if(el.dataset.sfImgShare==='1')return;
    el.dataset.sfImgShare='1';
    const bar=el.querySelector('.share-bar')||el.parentElement?.querySelector('.share-bar');
    const btn=document.createElement('button');
    btn.type='button';btn.className='share-btn wa no-print';
    btn.style.cssText='margin:6px 4px;cursor:pointer;';
    btn.textContent='📸 Share Voucher Image (WhatsApp)';
    btn.onclick=()=>window._saasShareElementAsImage(el.id,(window.schoolData?.name||'SchoolField')+' Voucher');
    if(bar){bar.appendChild(btn);}else{el.insertAdjacentElement('afterend',btn);}
  });
}

function patchApkPrint(){
  if(window._sfApkPrintPatched||typeof window.printElement!=='function')return;
  window._sfApkPrintPatched=true;
  const _orig=window.printElement;
  window.printElement=function(elementId,sizeOverride){
    if(window.Android?.printPage){
      const src=document.getElementById(elementId);
      if(!src)return _orig(elementId,sizeOverride);
      let host=document.getElementById('sf-apk-print-host');
      if(!host){host=document.createElement('div');host.id='sf-apk-print-host';document.body.appendChild(host);}
      host.innerHTML='';
      const clone=src.cloneNode(true);
      clone.querySelectorAll('.no-print,.share-bar,button').forEach(x=>x.remove());
      host.appendChild(clone);
      document.body.classList.add('sf-apk-printing');
      window.Android.printPage((window.schoolData?.name||'SchoolField')+' Print');
      setTimeout(()=>{document.body.classList.remove('sf-apk-printing');host.innerHTML='';},2500);
      return;
    }
    return _orig(elementId,sizeOverride);
  };
}

new MutationObserver(()=>{enhancePrintAndShareUi();patchApkPrint();}).observe(document.body,{childList:true,subtree:true});
setTimeout(()=>{enhancePrintAndShareUi();patchApkPrint();},200);
})();