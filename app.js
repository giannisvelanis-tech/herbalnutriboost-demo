// Herbalnutriboost — δείγμα e-shop (στατικό, για συζήτηση)
const DISCOUNT = 0.25;
const $ = (s, r = document) => r.querySelector(s);
const eur = n => n.toLocaleString('el-GR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const byId = id => PRODUCTS.find(p => p.id === id) || (typeof OFFERS !== 'undefined' ? OFFERS.find(o => o.id === id) : undefined);
const catName = slug => (CATS.find(c => c.slug === slug) || {}).name || '';
const inCat = slug => PRODUCTS.filter(p => p.cat === slug);

// Πακέτα: η τιμή είναι το άθροισμα των προϊόντων τους (καμία επινοημένη έκπτωση)
const PACKAGES = [
  { key: 'proino', cls: 's1', eyebrow: 'Πακέτο', title: 'Το πρωινό που σε κρατάει',
    text: 'Θρεπτικό πρωτεϊνούχο ρόφημα, ρόφημα βοτάνων και χυμός αλόης: η καθημερινή βάση.', items: ['4468', '166K', '0006'] },
  { key: 'xmas', cls: 's3', eyebrow: 'Χριστουγεννιάτικη προσφορά', title: 'Το χριστουγεννιάτικο πακέτο σας',
    text: 'Εδώ μπαίνει το πακέτο που έχετε ετοιμάσει για τις γιορτές, με τη φωτογραφία και την τιμή του.', items: null },
  { key: 'protein', cls: 's2', eyebrow: 'Πακέτο', title: 'Περισσότερη πρωτεΐνη, κάθε μέρα',
    text: 'Ρόφημα, πρωτεΐνη σε σκόνη και μπάρες για ενδιάμεσα γεύματα.', items: ['4466', '0242', '3968'] },
];
const pkgTotal = p => p.items.reduce((s, id) => s + byId(id).price, 0);
// Προσφορές από την ομάδα (Viber 2/12, 21:5x). Σειρά: πρώτη τα 220 € (όπως ζήτησε η Αδαμαντία).
// Τιμή προσφοράς σταθερή: δεν εφαρμόζεται πάνω της το −25% (δεν έχει ειπωθεί ότι ισχύει).
const OFFERS = [
  { id: 'o220', offer: true, img: 'img/offers/o220u.jpg', price: 220, name: 'Πρόγραμμα 22 ημερών', tag: 'Η πλήρης λύση για εσένα',
    buy: ['2 ροφήματα Formula 1 της επιλογής σας (στη φωτογραφία: σοκολάτα)', '1 ρόφημα βοτάνων (τσάι) της επιλογής σας', '1 αλόη', '1 κούτα πατατάκια (Protein Chips)'],
    gift: ['Practical Blender με 4 ποτήρια διαφορετικού μεγέθους'] },
  { id: 'o350', offer: true, img: 'img/offers/o350u.jpg?3', price: 350, name: 'Μηνιαίο Πρόγραμμα', tag: 'Ένα ολοκληρωμένο πακέτο ευεξίας & γεύσης',
    buy: ['3 ροφήματα Formula 1 της επιλογής σας', '1 τσάι με γεύση της επιλογής σας', '1 αλόη της επιλογής σας', 'Εδώδιμες ίνες της επιλογής σας'],
    gift: ['1 κούτα με 10 πακέτα πατατάκια ή 1 κούτα με 14 μπαράκια', 'Ζυγαριά ή μιξεράκι'] },
  { id: 'o139', offer: true, img: 'img/offers/o139u.jpg', price: 139, name: 'Πρόγραμμα δύο 10 ημερών', tag: 'Δώρο το μιξεράκι',
    buy: ['2 γεύσεις Formula 1 της επιλογής σας', '1 ρόφημα βοτάνων της επιλογής σας'],
    gift: ['Μιξεράκι', '2 Protein Chips', '2 Protein Bars'] },
  { id: 'o86', offer: true, img: 'img/offers/o86u.jpg', price: 86, name: 'Αναγνωριστικό πακέτο', tag: 'Ένα ρόφημα με το τσάι και δώρο · Τιμή σοκ',
    buy: ['1 ρόφημα Formula 1', '1 τσάι (ρόφημα βοτάνων)'],
    gift: ['1 γυάλινο μπουκάλι με θήκη', '2 πατατάκια Herbalife (Protein Chips)', '2 μπαράκια Herbalife (Protein Bars)'] },
];
const offerCard = o => `<article class="card offer-card">
    <a href="#/o/${o.id}" class="offer-pic"><img src="${o.img}" alt="${o.name}" loading="lazy"></a>
    <div class="body"><span class="cat">Προσφορά</span><h3><a href="#/o/${o.id}">${o.name}</a></h3>
      <ul class="offer-mini"><li><b>Αγοράζετε:</b> ${o.buy.join(' · ')}</li><li class="g"><b>Δώρο:</b> ${o.gift.join(' · ')}</li></ul>
      <div class="prices"><span class="now">${eur(o.price)}</span><span class="member">τιμή προσφοράς</span></div>
      <a class="btn btn-primary" href="#/o/${o.id}">Δείτε την προσφορά</a></div></article>`;
const offersSection = () => `<section class="section offers-top"><div class="section-head"><h2>Προσφορές</h2><a href="#/paketa">Όλες οι προσφορές →</a></div>
  <div class="offer-grid">${OFFERS.map(offerCard).join('')}</div></section>`;
function offer(id) {
  const o = OFFERS.find(x => x.id === id); if (!o) return home();
  return `<div class="wrap"><div class="crumbs"><a href="#/">Αρχική</a> › <a href="#/paketa">Προσφορές</a> › ${o.name}</div>
    <div class="product offer-page">
      <div class="gallery offer-gallery"><img src="${o.img}" alt="${o.name}"></div>
      <div>
        <span class="about-eyebrow" style="text-align:left">Προσφορά · ${o.tag}</span>
        <h1>${o.name}</h1>
        <div class="price-box"><div class="row"><span>Τιμή προσφοράς</span><b>${eur(o.price)}</b></div></div>
        <div class="offer-detail">
          <h3>Τι αγοράζετε</h3><ul>${o.buy.map(x => `<li>${x}</li>`).join('')}</ul>
          <h3 class="g">🎁 Τι παίρνετε δώρο</h3><ul class="g">${o.gift.map(x => `<li>${x}</li>`).join('')}</ul>
        </div>
        <button class="btn btn-primary btn-block" data-add="${o.id}">Στο καλάθι</button>
        <p class="fine" style="margin-top:8px">Τις γεύσεις «της επιλογής σας» τις διαλέγετε στην παραγγελία ή μαζί μας στο τηλέφωνο.</p>
      </div>
    </div>${band}</div>`;
}

// ---------- καλάθι ----------
const store = {
  get() { try { return JSON.parse(localStorage.getItem('hnb_cart2') || '[]'); } catch { return []; } },
  set(v) { try { localStorage.setItem('hnb_cart2', JSON.stringify(v)); } catch {} },
};
let cart = store.get();
function addToCart(id, q = 1) {
  if (!byId(id) || byId(id).price == null) { toast('Η τιμή του προϊόντος μπαίνει σύντομα'); return; }
  const it = cart.find(x => x.id === id);
  it ? it.q += q : cart.push({ id, q });
  store.set(cart); renderCart(); toast('Μπήκε στο καλάθι ✓');
}
function renderCart() {
  const n = cart.reduce((s, x) => s + x.q, 0);
  $('#cartCount').textContent = n;
  const body = $('#cartBody');
  if (!n) { body.innerHTML = '<div class="cart-empty">Το καλάθι σου είναι άδειο.</div>'; return; }
  const total = cart.reduce((s, x) => s + byId(x.id).price * x.q, 0);
  const discBase = cart.reduce((s, x) => s + (byId(x.id).offer ? 0 : byId(x.id).price * x.q), 0);
  body.innerHTML = cart.map(x => { const p = byId(x.id); return `
    <div class="cart-item"><img src="${p.img}" alt="">
      <div><h4>${p.name}</h4><small>${x.q} × ${eur(p.price)}</small></div>
      <button data-rm="${p.id}">Αφαίρεση</button></div>`; }).join('') + `
    <div class="cart-foot">
      <div class="row"><span>Σύνολο</span><b>${eur(total)}</b></div>
      ${discBase > 0 ? `<div class="row save"><span>Με εγγραφή (−25%)</span><span>${eur(total - discBase * DISCOUNT)}</span></div>
      <button class="btn btn-ghost" data-open-signup>Κάνε εγγραφή και κέρδισε ${eur(discBase * DISCOUNT)}</button>` : `<div class="row" style="font-size:13px;color:var(--muted)"><span>Οι προσφορές έχουν ήδη την τιμή τους· το −25% ισχύει στα μεμονωμένα προϊόντα.</span></div>`}
      <button class="btn btn-primary" onclick="toast('Δείγμα: εδώ ανοίγει η πληρωμή')">Ολοκλήρωση παραγγελίας</button>
    </div>`;
}
document.addEventListener('click', e => {
  const rm = e.target.closest('[data-rm]');
  if (rm) { cart = cart.filter(x => x.id !== rm.dataset.rm); store.set(cart); renderCart(); }
  const add = e.target.closest('[data-add]');
  if (add) { e.preventDefault(); addToCart(add.dataset.add); }
  const addPkg = e.target.closest('[data-addpkg]');
  if (addPkg) { e.preventDefault(); PACKAGES.find(p => p.key === addPkg.dataset.addpkg).items.forEach(id => addToCart(id)); }
});

// ---------- συρτάρια / modal ----------
function openPanel(el) { closeAll(); el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); $('#scrim').classList.add('on'); }
function closeAll() {
  if ($('#signupModal').classList.contains('open')) setTimeout(scheduleAgain, 0);
  document.querySelectorAll('.drawer.open,.modal.open').forEach(d => { d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); });
  $('#scrim').classList.remove('on');
}
document.addEventListener('click', e => {
  if (e.target.closest('[data-menu-open]')) openPanel($('#menuDrawer'));
  if (e.target.closest('[data-cart-open]')) openPanel($('#cartDrawer'));
  if (e.target.closest('[data-open-signup]')) { e.preventDefault(); if (LIGHT) { $('#lightForm').hidden = true; $('#lightChoice').hidden = false; } openPanel(signupPanel()); }
  if (e.target.closest('[data-light-help]')) { $('#lightChoice').hidden = true; $('#lightForm').hidden = false; $('#lightForm input').focus(); }
  if (e.target.closest('[data-light-self]')) { openPanel($('#signupModal')); }
  if (e.target.closest('[data-open-about]')) { e.preventDefault(); ss.set('hnb_about', 1); openPanel($('#aboutModal')); }
  // Αν κλείσει τα βήματα εγγραφής χωρίς να γραφτεί → παράθυρο για τα στοιχεία του (μία φορά ανά επίσκεψη)
  if ($('#signupModal').classList.contains('open') && (e.target.closest('#signupModal [data-close]') || e.target.id === 'signupModal' || e.target.id === 'scrim') && !ss.get('hnb_lead') && !ss.get('hnb_leadshown')) {
    closeAll(); ss.set('hnb_leadshown', 1); setTimeout(() => { if (!anyOpen()) openPanel($('#leadModal')); }, 300); return;
  }
  if (e.target.closest('[data-close]') || e.target.id === 'scrim' || e.target.id === 'signupModal' || e.target.id === 'aboutModal' || e.target.id === 'leadModal' || e.target.id === 'lightModal' || e.target.id === 'newsModal') closeAll();
  if (e.target.closest('#menuList a')) closeAll();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
$('#goForm').addEventListener('submit', e => { e.preventDefault(); ss.set('hnb_lead', 1); ss.set('hnb_joined', 1); clearTimeout(againTimer); window.open('https://www.myherbalife.gr', '_blank', 'noopener'); closeAll(); toast('Τέλεια! Συνέχισε στο myherbalife.gr (δείγμα: τα στοιχεία δεν στάλθηκαν)'); });
document.addEventListener('click', e => { if (e.target.closest('.go-skip')) { ss.set('hnb_leadshown', 1); } }, true);
$('#lightForm').addEventListener('submit', e => { e.preventDefault(); ss.set('hnb_lead', 1); ss.set('hnb_joined', 1); clearTimeout(againTimer); closeAll(); toast('Ευχαριστούμε! Θα σε πάρουμε σύντομα τηλέφωνο (δείγμα)'); });
$('#leadForm').addEventListener('submit', e => { e.preventDefault(); ss.set('hnb_lead', 1); ss.set('hnb_joined', 1); clearTimeout(againTimer); closeAll(); toast('Ευχαριστούμε! Θα σε πάρουμε σύντομα τηλέφωνο (δείγμα)'); });
$('#signupForm') && $('#signupForm').addEventListener('submit', e => { e.preventDefault(); closeAll(); ss.set('hnb_joined', 1); clearTimeout(againTimer); toast('Καλώς ήρθες! Το −25% ενεργοποιήθηκε (δείγμα)'); });
// Το παράθυρο εγγραφής εμφανίζεται μόνο του, μία φορά ανά επίσκεψη
// Παράθυρο εγγραφής: στην αρχή, και ξανά κατά την περιήγηση (έως 2 φορές ακόμα, 60″ μετά το κλείσιμο), εκτός αν έγινε εγγραφή
const ss = { get: k => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };
const anyOpen = () => document.querySelector('.modal.open,.drawer.open');
// Εκδοχή εγγραφής: ?eggrafi=2 → ελαφριά (δύο επιλογές), αλλιώς πλήρης με τα βήματα
const LIGHT = new URLSearchParams(location.search).get('eggrafi') === '2';
const signupPanel = () => LIGHT ? $('#lightModal') : $('#signupModal');
function showSignup() { if (ss.get('hnb_joined') || anyOpen()) return false; openPanel(signupPanel()); return true; }
let againTimer;
function scheduleAgain() {
  clearTimeout(againTimer);
  const n = +(ss.get('hnb_pop_n') || 0);
  if (ss.get('hnb_joined') || n >= 3) return;
  againTimer = setTimeout(() => { if (showSignup()) ss.set('hnb_pop_n', n + 1); else scheduleAgain(); }, 60000);
}
setTimeout(() => { if (!ss.get('hnb_pop_n')) { if (showSignup()) ss.set('hnb_pop_n', 1); } else scheduleAgain(); }, 2500);
// «Ποιοι είμαστε»: βγαίνει μία φορά όταν ο επισκέπτης ανοίξει άλλη σελίδα, και πάντα από το κουμπί κάτω αριστερά
let pagesSeen = 0;
// Ποτέ πάνω σε προϊόν ή προσφορά: εκεί ο επισκέπτης θέλει να δει το προϊόν
const onProduct = () => /^#\/?(p|o)\//.test(location.hash);
function maybeAbout() { pagesSeen++; if (pagesSeen >= 2 && !onProduct() && !ss.get('hnb_about')) setTimeout(() => { if (!anyOpen() && !onProduct() && !ss.get('hnb_about')) { ss.set('hnb_about', 1); openPanel($('#aboutModal')); } }, 1500); }

let tt;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); }

// ---------- κομμάτια ----------
const card = p => `
  <article class="card">
    <a href="#/p/${p.id}" class="pic"><img src="${p.img}" alt="${p.name}" loading="lazy"></a>
    <div class="body">
      <span class="cat">${catName(p.cat)}</span>
      ${p.cat === 'hlskin' ? '<span class="kbadge">Κορεατική σειρά</span>' : ''}
      <h3><a href="#/p/${p.id}">${p.name}</a></h3>${p.oos ? '<span class="oos">Εξαντλήθηκε</span>' : ''}
      ${p.price == null ? '<div class="prices"><span class="member">Η τιμή μπαίνει σύντομα</span></div>' : `<div class="prices"><span class="now">${eur(p.price)}</span><span class="member">${eur(p.price * (1 - DISCOUNT))} με εγγραφή</span></div>`}
      <button class="btn btn-primary" data-add="${p.id}"${p.price == null ? ' disabled style="opacity:.5"' : ''}>Στο καλάθι</button>
    </div>
  </article>`;

function nav() {
  const links = CATS.map(c => `<a href="#/c/${c.slug}" data-slug="${c.slug}">${c.name}</a>`).join('');
  $('#catnavRow').innerHTML = `<a href="#/paketa" class="offers" data-slug="paketa">Προσφορές</a><a href="#/apotelesmata" class="offers2" data-slug="apotelesmata">Αποτελέσματα</a>` + links;
  $('#menuList').innerHTML = `<a href="#/paketa" style="color:var(--orange)">Προσφορές <span>›</span></a>` +
    `<a href="#/apotelesmata">Αποτελέσματα <span>›</span></a>` + CATS.map(c => `<a href="#/c/${c.slug}">${c.name} <span>›</span></a>`).join('');
}
// ---------- αποτελέσματα (φωτογραφίες πριν/μετά από την ομάδα, 2/12) ----------
// r10: η φωτογραφία της Βίκυς (21/12), πρώτη και σε διπλό πλάτος γιατί είναι τετράγωνη
const RESULTS = [10, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `img/results/r${i}.jpg`);
const resultsGrid = n => `<div class="results-grid">${RESULTS.slice(0, n).map(src => `<figure class="result${src.endsWith('r10.jpg') ? ' wide' : ''}"><img src="${src}" alt="Πριν και μετά" loading="lazy"></figure>`).join('')}</div>
  <p class="results-note">Πραγματικές φωτογραφίες ανθρώπων που ακολούθησαν πρόγραμμα με προϊόντα Herbalife. Τα αποτελέσματα διαφέρουν από άτομο σε άτομο και συνδυάζονται με ισορροπημένη διατροφή και άσκηση.</p>`;
function results() {
  return `<div class="wrap">
    <div class="crumbs"><a href="#/">Αρχική</a> › Αποτελέσματα</div>
    <h1 class="page-title">Αποτελέσματα</h1><p style="color:var(--muted)">Ιστορίες ανθρώπων που ξεκίνησαν μαζί μας.</p>
    <div class="section">${resultsGrid(RESULTS.length)}</div>${band}</div>`;
}

function hero() {
  const slides = PACKAGES.map(p => {
    const right = p.items
      ? `<div class="imgs">${p.items.map(id => `<img src="${byId(id).img}" alt="">`).join('')}</div>`
      : `<div class="placeholder">Φωτογραφία χριστουγεννιάτικου πακέτου</div>`;
    const action = p.items
      ? `<div class="price-line">Σύνολο <b>${eur(pkgTotal(p))}</b> · με εγγραφή ${eur(pkgTotal(p) * (1 - DISCOUNT))}</div>
         <button class="btn btn-light" data-addpkg="${p.key}">Βάλ' το στο καλάθι</button>`
      : `<div class="price-line">Τιμή πακέτου: <b>—</b></div><a class="btn btn-light" href="#/paketa">Δείτε τα πακέτα</a>`;
    return `<div class="slide ${p.cls}"><div><div class="eyebrow">${p.eyebrow}</div><h2>${p.title}</h2><p>${p.text}</p>${action}</div>${right}</div>`;
  }).join('');
  return `<section class="hero" id="hero"><div class="slides">${slides}</div>
    <div class="dots">${PACKAGES.map((_, i) => `<button aria-label="Διαφάνεια ${i + 1}" data-dot="${i}"></button>`).join('')}</div>
    <div class="arrows"><button data-prev aria-label="Προηγούμενο">‹</button><button data-next aria-label="Επόμενο">›</button></div></section>`;
}
let heroTimer;
function startHero() {
  const h = $('#hero'); if (!h) return;
  let i = 0; const n = PACKAGES.length, track = $('.slides', h);
  const go = k => { i = (k + n) % n; track.style.transform = `translateX(-${i * 100}%)`; h.querySelectorAll('[data-dot]').forEach((d, j) => d.classList.toggle('on', j === i)); };
  const auto = () => { clearInterval(heroTimer); heroTimer = setInterval(() => go(i + 1), 6000); };
  h.addEventListener('click', e => {
    if (e.target.closest('[data-next]')) { go(i + 1); auto(); }
    if (e.target.closest('[data-prev]')) { go(i - 1); auto(); }
    const d = e.target.closest('[data-dot]'); if (d) { go(+d.dataset.dot); auto(); }
  });
  let x0 = null;
  h.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
  h.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { go(i + (dx < 0 ? 1 : -1)); auto(); } x0 = null; });
  go(0); auto();
}

const trust = `<div class="trust">
  <div><svg viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg><span><b>Γρήγορη αποστολή</b>BOX NOW & courier</span></div>
  <div><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/></svg><span><b>Ασφαλής πληρωμή</b>Κάρτα ή αντικαταβολή</span></div>
  <div><svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg><span><b>Γνήσια προϊόντα</b>Herbalife Nutrition</span></div>
  <div><svg viewBox="0 0 24 24"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg><span><b>Προσωπική καθοδήγηση</b>Είμαστε δίπλα σου</span></div>
</div>`;

const band = `<section class="section signup-band">
  <div><h2>Γίνε μέλος, κέρδισε σε κάθε αγορά</h2><p>Εγγραφή με το πακέτο εγγραφής Herbalife · 25% έκπτωση σε όλα τα προϊόντα · πρώτος/η στις προσφορές</p></div>
  <div class="band-pack"><img src="img/paketo-eggrafis.jpg" alt="Πακέτο εγγραφής Herbalife"><div class="big">−25%</div></div>
  <button class="btn btn-primary" data-open-signup>Κάνε την εγγραφή σου</button></section>`;

// ---------- σελίδες ----------
function home() {
  const tiles = CATS.map(c => { const first = inCat(c.slug)[0]; return `
    <a class="cat-tile" href="#/c/${c.slug}"><img src="${first.img}" alt=""><div><b>${c.name}</b><span>${inCat(c.slug).length} προϊόντα</span></div></a>`; }).join('');
  const featured = ['4468', '4466', '166K', '0006', '0242', '3968', '486K', '508K'].map(byId).filter(Boolean);
  return `<div class="wrap">${offersSection()}
    <section class="section"><div class="section-head"><h2>Κατηγορίες</h2></div><div class="cat-grid">${tiles}</div></section>
    <section class="section"><div class="section-head"><h2>Τα πιο αγαπημένα</h2><a href="#/c/rofimata">Όλα τα ροφήματα →</a></div><div class="grid">${featured.map(card).join('')}</div></section>
    <section class="section"><div class="section-head"><h2>Αποτελέσματα</h2><a href="#/apotelesmata">Δείτε όλα →</a></div>${resultsGrid(4)}</section>
    ${band}
    <section class="section">${trust}</section></div>`;
}
function category(slug) {
  const list = inCat(slug);
  return `<div class="wrap">
    <div class="crumbs"><a href="#/">Αρχική</a> › ${catName(slug)}</div>
    <h1 class="page-title">${catName(slug)}</h1><p style="color:var(--muted)">${(CATS.find(c => c.slug === slug) || {}).note ? CATS.find(c => c.slug === slug).note + " · " : ""}${list.length} προϊόντα</p>
    <div class="subcats">${CATS.map(c => `<a class="chip ${c.slug === slug ? 'on' : ''}" href="#/c/${c.slug}">${c.name}</a>`).join('')}</div>
    <div class="grid">${list.map(card).join('')}</div></div>`;
}
function packages() {
  return `<div class="wrap"><div class="crumbs"><a href="#/">Αρχική</a> › Προσφορές</div>
    <h1 class="page-title">Προσφορές</h1><p style="color:var(--muted)">Έτοιμα προγράμματα με δώρο.</p>
    <div class="offer-grid" style="margin-top:22px">${OFFERS.map(offerCard).join('')}</div></div>`;
}
let qty = 1;
function product(id) {
  const p = byId(id); if (!p) return home();
  qty = 1;
  // «Μαζί με αυτό»: προτάσεις από άλλες κατηγορίες, κάτω από το προϊόν
  const pairs = { rofimata: ['166K', '0006', '3968', '0242'], snacks: ['4468', '166K', '0006', '012K'], votana: ['0006', '4468', '2554', '1800'],
    aloi: ['166K', '4468', '0267', '173K'], athlitiki: ['403K', '1433', '486K', '3968'], ines: ['4468', '0006', '173K', '166K'],
    simpliromata: ['4468', '0006', '0242', '1819'], hlskin: ['076K', '513K', '511K', '514K'], skin: ['076K', '508K', '0773', '2561'],
    herbalaloe: ['0006', '514K', '2561', '2562'], dokimastiko: ['4468', '166K', '0006', '0M28'] };
  const rec = (pairs[p.cat] || []).filter(x => x !== p.id).map(byId).filter(Boolean).slice(0, 4);
  return `<div class="wrap">
    <div class="crumbs"><a href="#/">Αρχική</a> › <a href="#/c/${p.cat}">${catName(p.cat)}</a> › ${p.name}</div>
    <div class="product">
      <div class="gallery"><img src="${p.img}" alt="${p.name}"></div>
      <div>
        <span class="card" style="display:inline;border:0;background:none;color:var(--leaf);font-weight:700;font-size:13px;text-transform:uppercase">${catName(p.cat)}</span>
        <h1>${p.name}</h1>
        <div class="price-box">
          ${p.price == null ? '<div class="row"><span>Τιμή</span><b>σύντομα</b></div>' : `<div class="row"><span>Τιμή</span><b>${eur(p.price)}</b></div>
          <div class="row member-row"><span>Με εγγραφή (−25%)</span><b>${eur(p.price * (1 - DISCOUNT))}</b></div>`}
          <a href="#" data-open-signup>Δεν είσαι μέλος; Κάνε την εγγραφή σου</a>
        </div>
        <div class="qty-row">
          <div class="qty"><button data-q="-1" aria-label="Λιγότερο">−</button><span id="qtyN">1</span><button data-q="1" aria-label="Περισσότερο">+</button></div>
          <button class="btn btn-primary" id="addQty">Στο καλάθι</button>
        </div>
        <p class="desc">${p.desc || 'Η περιγραφή του προϊόντος θα μπει από τον επίσημο κατάλογο της Herbalife.'}</p>
        <div class="perks">
          <div><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>Αποστολή με BOX NOW ή courier</div>
          <div><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>Πληρωμή με κάρτα ή αντικαταβολή</div>
          <div><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>Γνήσιο προϊόν Herbalife Nutrition</div>
        </div>
      </div>
    </div>
    <section class="section"><div class="section-head"><h2>Μαζί με αυτό ταιριάζει</h2></div><div class="grid">${rec.map(card).join('')}</div></section>
    ${band}</div>`;
}
function search(q) {
  const s = q.toLowerCase();
  const list = PRODUCTS.filter(p => p.name.toLowerCase().includes(s));
  return `<div class="wrap"><div class="crumbs"><a href="#/">Αρχική</a> › Αναζήτηση</div>
    <h1 class="page-title">«${q}»</h1><p style="color:var(--muted)">${list.length} αποτελέσματα</p>
    <div class="grid" style="margin-top:20px">${list.map(card).join('') || ''}</div></div>`;
}

// ---------- router ----------
function route() {
  const h = location.hash.replace(/^#\/?/, '');
  const [a, b] = h.split('/');
  let html;
  if (a === 'c' && b) html = category(b);
  else if (a === 'p' && b) html = product(b);
  else if (a === 'paketa') html = packages();
  else if (a === 'o' && b) html = offer(b);
  else if (a === 'apotelesmata') html = results();
  else if (a === 's' && b) html = search(decodeURIComponent(b));
  else html = home();
  $('#app').innerHTML = html;
  document.querySelectorAll('.catnav a').forEach(l => l.classList.toggle('active', l.dataset.slug === b || l.dataset.slug === a));
  window.scrollTo(0, 0);
  startHero();
  maybeAbout();
  const add = $('#addQty');
  if (add) {
    document.querySelectorAll('[data-q]').forEach(btn => btn.onclick = () => { qty = Math.max(1, qty + +btn.dataset.q); $('#qtyN').textContent = qty; });
    add.onclick = () => addToCart(b, qty);
  }
}
$('#searchInput').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.value.trim()) location.hash = '#/s/' + encodeURIComponent(e.target.value.trim()); });
window.addEventListener('hashchange', route);
nav(); renderCart(); route();

// ---------- Newsletter −10% (κλήση 21/12): ζητάμε email με συγκατάθεση, δίνουμε 10% στην 1η παραγγελία ----------
// Βγαίνει μία φορά ανά επίσκεψη, ~25″ μετά το άνοιγμα (αν είναι ανοιχτό άλλο παράθυρο, περιμένει να κλείσει)
// και στον υπολογιστή όταν ο κέρσορας φεύγει προς τα πάνω (πάει να κλείσει την καρτέλα). Όχι ξανά αν έδωσε email.
const ls = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
function showNews() {
  if (ls.get('hnb_news_done') || ss.get('hnb_news_shown')) return true;
  if (anyOpen()) return false;
  ss.set('hnb_news_shown', 1); openPanel($('#newsModal')); return true;
}
(function newsLoop(delay) { setTimeout(() => { if (!showNews()) newsLoop(5000); }, delay); })(25000);
document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY <= 0) showNews(); });
$('#newsForm').addEventListener('submit', e => { e.preventDefault(); ls.set('hnb_news_done', 1); closeAll(); toast('Ευχαριστούμε! Ο κωδικός −10% έρχεται στο email σου (δείγμα)'); });
document.addEventListener('click', e => { if (e.target.closest('[data-open-news]')) { e.preventDefault(); openPanel($('#newsModal')); } });
