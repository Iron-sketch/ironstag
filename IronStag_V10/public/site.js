(()=>{const cfg=window.IRONSTAG_CONFIG||{};const preview=!!window.IRONSTAG_PREVIEW;const menu=document.querySelector('.menu');menu?.addEventListener('click',()=>{const open=document.querySelector('.links').classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});const socials=document.getElementById('social-links');for(const [key,label] of [['instagram','Instagram'],['facebook','Facebook']]){if(/^https:\/\//.test(cfg[key]||'')&&socials){const a=document.createElement('a');a.href=cfg[key];a.textContent=label;socials.append(a)}}let enabled=false;const consentKey='ironstag-analytics';function pref(){try{return localStorage.getItem(consentKey)}catch{return null}}function track(name,params={}){if(enabled&&pref()==='yes'&&window.gtag)window.gtag('event',name,params)}function loadGA(){if(enabled||preview||!/^G-[A-Z0-9]+$/.test(cfg.ga4||''))return;enabled=true;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());window.gtag('config',cfg.ga4,{send_page_view:true});const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(cfg.ga4);document.head.append(s)}function choice(allow){try{localStorage.setItem(consentKey,allow?'yes':'no')}catch{};if(allow){window['ga-disable-'+cfg.ga4]=false;loadGA()}else{window['ga-disable-'+cfg.ga4]=true}document.querySelector('.cookie-panel')?.remove()}function showPrefs(){document.querySelector('.cookie-panel')?.remove();const el=document.createElement('section');el.className='cookie-panel';el.setAttribute('aria-label','Cookie preferences');el.innerHTML='<strong>Cookie preferences</strong><p>Optional analytics helps us understand how visitors use IronStag. You can accept or decline.</p><button class="button" type="button" data-consent="yes">Accept analytics</button><button class="button dark" type="button" data-consent="no">Decline analytics</button>';document.body.append(el)}if(pref()==='yes')loadGA();else if(!pref()&&cfg.ga4&&!preview)showPrefs();document.addEventListener('click',e=>{const b=e.target.closest('[data-consent]');if(b)choice(b.dataset.consent==='yes');if(e.target.closest('#cookie-settings'))showPrefs();if(e.target.closest('#print-checklist'))window.print();const a=e.target.closest('a');if(a&&a.href.includes('/collection/'))track('select_item',{item_name:a.textContent.trim()})});document.addEventListener('submit',async e=>{const f=e.target.closest('form[data-form]');if(!f)return;e.preventDefault();const type=f.dataset.form;const status=f.querySelector('[data-status]');const endpoint=type==='signup'?cfg.signupEndpoint:cfg.contactEndpoint;const direct=type==='signup'&&endpoint==='/api/subscribe';if(preview||(!direct&&!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint||''))){status.textContent=type==='signup'?'The Field List is not open yet. You can still read the free checklist.':'The contact channel is not open yet.';return}const btn=f.querySelector('button[type=submit]');btn.disabled=true;status.textContent='Sending…';try{const data=new FormData(f);const params=new URLSearchParams(location.search);for(const k of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'])if(params.has(k))data.append(k,params.get(k));data.append('page',location.pathname);const res=await fetch(endpoint,{method:'POST',body:direct?JSON.stringify(Object.fromEntries(data)):data,headers:direct?{'Content-Type':'application/json',Accept:'application/json'}:{Accept:'application/json'}});if(!res.ok)throw Error('Form not accepted');track(type==='signup'?'generate_lead':'contact_submit',{method:'form',source_page:location.pathname});f.reset();status.textContent=type==='signup'?(direct?'Check your inbox and confirm your subscription to receive your checklist.':'Thank you. Your checklist is ready.'):'Thank you. Your message has been received.';if(type==='signup'&&!direct){const a=document.createElement('a');a.href='/thank-you/';a.textContent='Open your checklist';status.append(' ',a)}}catch{status.textContent='We could not submit your request. Please try again.'}finally{btn.disabled=false}})})();
;(()=>{
  const KNIFE = '<span class="brand-knife" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M8 51 26 33l16-16c4-4 9-8 15-10-2 6-6 11-10 15L31 38 13 56"/><path d="M8 51c2 1 4 3 5 5l7-7c-2-2-4-4-5-5"/><path d="M19 44 25 50"/></svg></span>';
  function addKnifeBranding(){
    document.querySelectorAll('.wordmark small').forEach(el=>{
      if(!el.querySelector('.brand-knife')) el.insertAdjacentHTML('afterbegin', KNIFE);
    });
    document.querySelectorAll('.footer-brand strong').forEach(el=>{
      if(!el.querySelector('.knife-inline')) el.insertAdjacentHTML('afterbegin', '<span class="knife-inline" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M8 51 26 33l16-16c4-4 9-8 15-10-2 6-6 11-10 15L31 38 13 56"/><path d="M8 51c2 1 4 3 5 5l7-7c-2-2-4-4-5-5"/><path d="M19 44 25 50"/></svg></span>');
    });
    const hero=document.querySelector('.hero');
    if(hero && !hero.querySelector('.hero-knife')){
      hero.insertAdjacentHTML('beforeend','<div class="hero-knife" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M8 51 26 33l16-16c4-4 9-8 15-10-2 6-6 11-10 15L31 38 13 56"/><path d="M8 51c2 1 4 3 5 5l7-7c-2-2-4-4-5-5"/><path d="M19 44 25 50"/></svg><span>Field forged</span></div>');
    }
  }
  function addScriptAccents(){
    const heroEyebrow=document.querySelector('.hero .eyebrow');
    if(heroEyebrow && !document.querySelector('.hero .script-accent')){
      heroEyebrow.insertAdjacentHTML('afterend','<div class="script-accent">From first light to last track.</div>');
    }
    document.querySelectorAll('.collection-intro').forEach(section=>{
      if(!section.querySelector('.script-accent')){
        const h1=section.querySelector('h1');
        if(h1) h1.insertAdjacentHTML('afterend','<div class="script-accent">Cut with patience. Carried with purpose.</div>');
      }
    });
    document.querySelectorAll('.page>.eyebrow, .product-copy .eyebrow').forEach(el=>{
      if(!el.nextElementSibling || !el.nextElementSibling.classList || !el.nextElementSibling.classList.contains('script-accent')){
        const line = el.closest('.product-copy') ? 'A closer look at the details.' : 'Honest notes from wild country.';
        el.insertAdjacentHTML('afterend','<div class="script-accent">'+line+'</div>');
      }
    });
  }
  function setActiveNav(){
    const path = location.pathname.replace(/index\.html$/,'').replace(/\/$/,'');
    document.querySelectorAll('.links a').forEach(a=>{
      const href=(a.getAttribute('href')||'').replace(/index\.html$/,'').replace(/\/$/,'');
      const full=new URL(a.href, location.href).pathname.replace(/index\.html$/,'').replace(/\/$/,'');
      if(path && full===path) a.classList.add('active');
      else if(!path && (href==='' || href==='/' || full==='')) a.classList.add('active');
    });
  }
  document.addEventListener('DOMContentLoaded',()=>{addKnifeBranding();addScriptAccents();setActiveNav()});
  addKnifeBranding();addScriptAccents();setActiveNav();
})();

;document.addEventListener('click',e=>{const b=e.target.closest('.product-visual');if(!b)return;const d=document.createElement('dialog');d.className='product-zoom';d.setAttribute('aria-label','Product image preview');const i=b.querySelector('img').cloneNode(true);i.removeAttribute('width');i.removeAttribute('height');d.append(i);const close=document.createElement('button');close.className='button';close.textContent='Close image';close.type='button';close.onclick=()=>d.close();d.append(close);document.body.append(d);d.addEventListener('close',()=>{d.remove();b.focus()});d.showModal();});
