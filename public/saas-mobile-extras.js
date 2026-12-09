(function(){
const css=document.createElement('style');
css.id='sf-mobile-extras-css';
css.textContent=`
@media(max-width:768px){
  #print-result-area{padding:12px!important;overflow-x:auto!important;}
  #print-result-area .sh-kpi-strip{grid-template-columns:repeat(2,1fr)!important;gap:6px!important;}
  #print-result-area table{font-size:12px!important;min-width:100%!important;}
  #print-result-area .sh-rtpl-grid{grid-template-columns:1fr!important;}
  .receipt-box{width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;}
  .receipt-body,.receipt-header{padding:12px!important;}
  .receipt-row{font-size:12.5px!important;gap:8px!important;}
  .sh-auth-row{gap:10px!important;padding:0 4px!important;}
  .sh-auth-box{min-width:95px!important;}
}
#sf-apk-print-host{display:none;}
@media print{
  body.sf-apk-printing>*:not(#sf-apk-print-host){display:none!important;}
  body.sf-apk-printing #sf-apk-print-host{display:block!important;background:#fff!important;padding:10px!important;}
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

window._saasShareElementAsImage=async(elId,caption='SchoolField Document')=>{
  const src=document.getElementById(elId);if(!src)return toast('Nothing to capture','error');
  toast('📸 Creating image...','info');
  try{
    const h2c=await loadHtml2Canvas();
    const wrap=document.createElement('div');
    wrap.style.cssText='position:fixed;left:-9999px;top:0;background:#fff;padding:16px;z-index:-1;width:'+(elId==='print-result-area'?'780px':'480px')+';';
    const clone=src.cloneNode(true);
    clone.querySelectorAll('.no-print,.share-bar,button').forEach(b=>b.remove());
    wrap.appendChild(clone);document.body.appendChild(wrap);
    const canvas=await h2c(wrap,{scale:2,backgroundColor:'#ffffff',useCORS:true,allowTaint:true});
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
    toast('📸 Image saved! Attach it in WhatsApp.');
  }catch(e){toast(e.message||'Could not share image','error');}
};

function enhancePrintAndShareUi(){
  const card=document.getElementById('saas-country-card');
  if(card){
    const sysSel=card.querySelector('#sc-sys-type');
    const row=sysSel?.closest('.row');
    if(row)row.style.display='none';
  }
  ['print-result-area','print-area','print-diary-voucher','print-att-voucher','print-dt-v'].forEach(id=>{
    const el=document.getElementById(id);if(!el||el.dataset.sfImgShare==='1')return;
    el.dataset.sfImgShare='1';
    const bar=el.querySelector('.share-bar')||el.parentElement?.querySelector('.share-bar');
    const btn=document.createElement('button');
    btn.type='button';btn.className='share-btn wa no-print';
    btn.style.cssText='margin:6px 4px;cursor:pointer;';
    btn.textContent='📸 Share Image (WhatsApp)';
    btn.onclick=()=>window._saasShareElementAsImage(id,(window.schoolData?.name||'SchoolField')+' Document');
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