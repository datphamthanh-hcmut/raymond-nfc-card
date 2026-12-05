// Shared by the Next.js page and the offline preview, so both use the same layout.
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths = {
 phone:'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z',
 save:'M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10l6 6v10a2 2 0 0 1-2 2z M17 21v-8H7v8 M7 3v5h7',
 arrow:'M7 17 17 7 M7 7h10v10',
 mail:'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M22 6l-10 7L2 6',
 copy:'M9 9h12v12H9z M5 15H3V3h12v2',
 share:'M12 16V3 M7 8l5-5 5 5 M5 13v8h14v-8',
 bank:'m3 10 9-7 9 7H3z M5 10v8 M10 10v8 M14 10v8 M19 10v8 M2 21h20',
 close:'m6 6 12 12 M6 18 18 6',
 web:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M3 12h18 M12 3a17 17 0 0 1 0 18 17 17 0 0 1 0-18',
 chat:'M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z',
};
const icon = (name, cls='') => `<svg class="nc-icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name] || paths.arrow}"/></svg>`;
const link = (href, body, cls='', label='') => `<a class="${cls}" href="${escape(href)}"${href.startsWith('https:') ? ' target="_blank" rel="noopener noreferrer"' : ''}${label ? ` aria-label="${escape(label)}"` : ''}>${body}</a>`;
export function renderContact(data) {
 const {name,nickname,title,company,phone,phoneHref,zalo,whatsapp,linkedin,facebook,portfolio,avatar,avatarPosition,emails,payments,vcf} = data;
 const networks=[{name:'Portfolio',hint:'Explore selected work',url:portfolio,mark:icon('web'),color:'ink'}, {name:'LinkedIn',hint:'Professional profile',url:linkedin,mark:'<b aria-hidden="true">in</b>',color:'blue'}, {name:'WhatsApp',hint:'Start a conversation',url:whatsapp,mark:icon('chat'),color:'green'}, {name:'Facebook',hint:'Connect with me',url:facebook,mark:'<b aria-hidden="true">f</b>',color:'blue'}].filter(x=>x.url);
 return `<div class="nc-shell">
 <header class="nc-hero"><div class="nc-hero-top"><span class="nc-wordmark"><span class="nc-signal" aria-hidden="true">)))</span> RAYMOND / CONNECT</span><button class="nc-share" data-share aria-label="Share contact">${icon('share')}</button></div><div class="nc-hero-note">Own the challenge.<br><span>Lead the change.</span></div><div class="nc-aurora" aria-hidden="true"></div><div class="nc-data-orbit" aria-hidden="true"><i></i><i></i><i></i></div></header>
 <main class="nc-main"><section class="nc-profile" aria-label="About Raymond"><img class="nc-avatar" src="${escape(avatar)}" alt="${escape(name)}" style="object-position:${escape(avatarPosition || 'center')}"><p class="nc-overline">DATA & BUSINESS IMPACT</p><h1>${escape(nickname)}<span class="nc-name-dot">.</span></h1><p class="nc-local-name">${escape(name)}</p><p class="nc-role">${escape(title)}</p><p class="nc-company">${escape(company)}</p><p class="nc-greeting">I take ownership of complex challenges, bring teams together and turn data into digital solutions that move the business forward.</p>
 ${link(vcf,icon('save')+'<span>Save contact</span>','nc-save')}
 <div class="nc-quick">${phoneHref ? link(phoneHref,icon('phone')+'<span>Call me</span>','nc-quick-item') : ''}${zalo ? link(zalo,'<b class="nc-zalo" aria-hidden="true">Zalo</b><span>Message on Zalo</span>','nc-quick-item') : ''}</div></section>
 <section class="nc-positioning" aria-label="Areas of focus"><span>Ownership</span><span>Collaborative leadership</span><span>Digital transformation</span></section>
 <section class="nc-section" aria-labelledby="nc-connect"><div class="nc-section-heading"><h2 id="nc-connect">Explore & connect</h2><span>LET’S TALK</span></div><div class="nc-networks">${networks.map(n=>link(n.url,`<span class="nc-brand ${n.color}">${n.mark}</span><span class="nc-network-name">${n.name}</span><small>${n.hint}</small>${icon('arrow','nc-corner')}`,'nc-network')).join('')}</div></section>
 <section class="nc-section" aria-labelledby="nc-contact"><div class="nc-section-heading"><h2 id="nc-contact">Get in touch</h2></div><div class="nc-list">
 ${phoneHref ? `<div class="nc-row">${link(phoneHref,`<span class="nc-row-icon">${icon('phone')}</span><span class="nc-row-text"><small>Phone</small><strong>${escape(phone)}</strong></span>`,'nc-row-link')}<button class="nc-copy" data-copy="${escape(phoneHref.replace('tel:',''))}" aria-label="Copy phone number">${icon('copy')}</button></div>` : ''}
 ${emails.map(e=>`<div class="nc-row">${link('mailto:'+e.address,`<span class="nc-row-icon">${icon('mail')}</span><span class="nc-row-text"><small>${escape(e.label)}</small><strong>${escape(e.address)}</strong></span>`,'nc-row-link')}<button class="nc-copy" data-copy="${escape(e.address)}" aria-label="Copy ${escape(e.label)}">${icon('copy')}</button></div>`).join('')}
 </div></section>
 ${payments.length ? `<details class="nc-section nc-payment-details" open><summary><span>Payment details</span><span class="nc-details-plus" aria-hidden="true">+</span></summary><div class="nc-list">${payments.map((a,i)=>`<div class="nc-row"><button class="nc-row-link nc-pay-open" data-payment="${i}" aria-haspopup="dialog"><span class="nc-bank-mark ${a.key==='momo'?'momo':'tcb'}">${a.key==='momo'?'mo<br>mo':'◆◆'}</span><span class="nc-row-text"><strong>${escape(a.name)}</strong><small class="nc-number">${escape(a.number)}</small></span><span class="nc-view">View QR ${icon('arrow')}</span></button></div>`).join('')}</div></details>` : ''}
 <footer class="nc-footer"><span class="nc-footer-dot"></span> A tap to connect. A conversation to begin.</footer></main>
 ${payments.map((a,i)=>`<dialog class="nc-dialog" id="nc-payment-${i}" aria-labelledby="nc-pay-title-${i}"><div class="nc-dialog-header"><h2 id="nc-pay-title-${i}">${escape(a.name)}</h2><button class="nc-copy" data-close aria-label="Close">${icon('close')}</button></div><p class="nc-holder">PHAM THANH DAT</p>${a.qrImage ? `<img class="nc-payment-qr" src="${escape(a.qrImage)}" alt="${escape(a.name)} payment QR for Pham Thanh Dat">` : ''}<div class="nc-account"><small>${a.key==='momo'?'Payment ID':'Account number'}</small><strong>${escape(a.number)}</strong></div><button class="nc-save" data-copy="${escape(a.number)}">${icon('copy')} Copy ${a.key==='momo'?'payment ID':'account number'}</button>${a.qrImage ? `<a href="${escape(a.qrImage)}" download="${escape(a.key)}-raymond-qr.png" class="nc-qr-download">Download QR image</a>` : ''}</dialog>`).join('')}
 <div class="nc-toast" role="status" aria-live="polite"></div></div>`;
}
export function bindContact(root) {
 let timer;
 const toast = message => { const el=root.querySelector('.nc-toast');el.textContent=message;el.classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('visible'),2500); };
 const copy = async value => {
  try {
   if(navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
   else {const text=document.createElement('textarea');text.value=value;text.style.cssText='position:fixed;opacity:0';root.append(text);text.select();const ok=document.execCommand('copy');text.remove();if(!ok)throw Error('copy');}
   toast('Copied to clipboard');
  } catch {toast('Could not copy. Press and hold the text to select it.');}
 };
 const onClick=async event => {
  const target=event.target.closest('button');if(!target || !root.contains(target))return;
  if(target.hasAttribute('data-copy')) await copy(target.dataset.copy);
  if(target.hasAttribute('data-payment'))root.querySelector('#nc-payment-'+target.dataset.payment).showModal();
  if(target.hasAttribute('data-close'))target.closest('dialog').close();
  if(target.hasAttribute('data-share')) {
   try {if(navigator.share)await navigator.share({title:'Raymond Pham · Data Analytics Engineer',url:location.href});else await copy(location.href);}catch(e){if(e.name!=='AbortError')toast('Could not share. Copy the URL from your address bar.');}
  }
 };
 const onBackdrop=event=>{if(event.target.tagName==='DIALOG'){const r=event.target.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)event.target.close();}};
 root.addEventListener('click',onClick);root.addEventListener('click',onBackdrop);
 return ()=>{clearTimeout(timer);root.removeEventListener('click',onClick);root.removeEventListener('click',onBackdrop);};
}
