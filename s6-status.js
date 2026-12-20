// Load on S5 before </body>. No change to authentication or payment processing.
(()=>{
 const message="Forge API offline. Sigma packs are available for supported services only. Forge generation and Orbit purchases are paused. Buying Sigma does not unlock either feature.";
 function install(){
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
  if(new URLSearchParams(location.search).get('from')==='orbit'){
   const back=document.createElement('a');
   back.href='orbit.html?online=1';
   back.style.cssText='display:block;padding:14px;background:#06271c;color:#8affb7;font:bold 15px system-ui;text-align:center';
   back.textContent='After S5 sign-in, continue to Hilbert Orbit →';
   document.body.prepend(back);
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();
 window.addEventListener('click',e=>{
  if(e.target.closest?.('[data-pack],[data-sigma]')&&!window.confirm(message+' Continue to checkout?')){
   e.preventDefault();e.stopImmediatePropagation();
  }
 },true);
})();
