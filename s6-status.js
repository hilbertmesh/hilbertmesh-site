// Load on S5 before </body>. No change to authentication or payment processing.
(()=>{
 const message="Forge API offline. Sigma packs are available for supported services only. Orbit cosmetic purchases use Sigma. Buying Sigma will not enable Forge generation.";
 function install(){
  if(window.__orbitNoticeInstalled)return;window.__orbitNoticeInstalled=true;
  const charge=document.querySelector('#tab-charge') || document.querySelector('[data-pack],[data-sigma]')?.parentElement;
  const banner=document.createElement('aside');
  banner.style.cssText='padding:12px;background:#281e06;color:#ffdf96;font:15px/1.5 system-ui;border-left:3px solid #ffbf43;position:relative;z-index:1';
  banner.textContent=message+' The Forge restart target is $20 in total Sigma sales. No restart date is guaranteed. ';
  const help=document.createElement('a');
  help.href='https://www.tiktok.com/@hilbertmesh';
  help.textContent='For help, DM @hilbertmesh on TikTok.';
  help.style.cssText='color:inherit;text-decoration:underline';
  banner.append(help);
  (charge||document.body).prepend(banner);
  const source=new URLSearchParams(location.search).get('from');
  if(source==='orbit'||source==='hold'){
   const back=document.createElement('a');
   back.href=source==='hold'?'hold-realms.html?v=21':'orbit.html?online=1&s5return=1&v=21';
   back.style.cssText='display:block;padding:14px;background:#06271c;color:#8affb7;font:bold 15px system-ui;text-align:center';
   back.textContent='After S5 sign-in, continue to Hilbert '+(source==='hold'?'Hold':'Orbit')+' →';
   document.body.prepend(back);
   const term=document.getElementById('termPanel');
   function ready(){
    if(!term||term.hidden||term.classList.contains('hidden')||!term.getClientRects().length)return;
    let saved='';
    lookup: for(const name of ['hmf_s5_session','s5_session','HILBERT_S5_SESSION'])for(const k of ['sessionStorage','localStorage']){
     try{saved=window[k].getItem(name)?.trim();if(saved&&saved.length>=12)break lookup;saved=''}catch{}
    }
    if(!saved)return;
    if(typeof state!=='undefined'&&state.sessionId!==saved)return;
    observer.disconnect();
    location.replace(back.href);
   }
   const observer=new MutationObserver(ready);
   if(term){observer.observe(term,{attributes:true,attributeFilter:['hidden','class','style']});ready()}

  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();
 window.addEventListener('click',e=>{
  if(e.target.closest?.('[data-pack],[data-sigma]')&&!window.confirm(message+' Continue to checkout?')){
   e.preventDefault();e.stopImmediatePropagation();
  }
 },true);
})();
