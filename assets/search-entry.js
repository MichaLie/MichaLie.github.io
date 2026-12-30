/* Read small public release metadata only. The search text stays in Explorer. */
'use strict';
(()=>{
 const section=document.getElementById('find'),status=document.getElementById('finder-status');
 const button=document.getElementById('open-finder');
 const {asset,lock,release,page}=section.dataset;
 const pageURL=new URL(page,document.baseURI);
 function show(label){
   section.dataset.ready='yes';button.href=pageURL.href;
   button.removeAttribute('aria-disabled');status.textContent=label;
 }
 function hide(label,state){
   button.removeAttribute('href');button.setAttribute('aria-disabled','true');
   section.dataset.ready=state;status.textContent=label;
 }
 const fail=()=>hide('Search is unavailable. Please use the three indexes below.','no');
 let generation=0;
 async function check(){
   const ticket=++generation;
   hide('Checking the catalogue versions…','pending');
   if(location.protocol==='file:'){
     if(pageURL.protocol==='file:')show('Local preview · No agent needed');
     else fail();
     return;
   }
   const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),7000);
   async function load(url,method='GET'){
     const u=new URL(url,document.baseURI);
     if(u.origin!==location.origin)throw Error('Use local assets');
     const r=await fetch(u,{method,signal:ctrl.signal,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'});
     if(!r.ok)throw Error('Unavailable');
     return r;
   }
   try{
     const [reference,info,head]=await Promise.all([
       load('child_catalogs.lock.json').then(r=>r.arrayBuffer()),
       load(release).then(r=>r.json()),load(pageURL,'HEAD')
     ]);
     const bytes=await crypto.subtle.digest('SHA-256',reference);
     const hash=Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
     if(hash!==lock||info.portal_lock!==hash||info.explorer_sha256!==asset||
       !/^[a-f0-9]{64}$/.test(asset)||!pageURL.pathname.endsWith('/'+asset+'/Explore.html')||
       !/^text\/html\b/i.test(head.headers.get('Content-Type')||''))throw Error('Stale');
     if(ticket===generation)show('No agent needed · Search runs here');
   }catch(_err){if(ticket===generation)fail();}finally{clearTimeout(timer);}
 }
 window.addEventListener('pageshow',e=>{if(e.persisted)check();});
 check();
})();
