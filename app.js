/* =========================================================
   Medindia redesign — interactions
   Vanilla JS, no dependencies. Every feature degrades
   gracefully and respects reduced-motion / easy-reading.
   ========================================================= */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const icon = (id, cls = 'ico') => `<svg class="${cls}"><use href="#${id}"/></svg>`;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const motionOK = () => root.dataset.motion !== 'off' && !(matchMedia('(prefers-reduced-motion: reduce)').matches && root.dataset.motion !== 'on');

  /* ---------------- Toast ---------------- */
  let toastT;
  window.toast = (msg) => {
    const t = $('#toast'); t.innerHTML = icon('i-check-c') + msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600);
  };

  /* ---------------- Content data (from the live homepage) ---------------- */
  /* Real Medindia images (hot-linked for the prototype) */
  const MI = 'https://www.medindia.net/', IMG = 'https://images.medindia.net/';
  const WN = MI + 'includes-rwd/images/whats-new/300_150/';
  const pic = (src) => src ? `<img src="${src}" alt="" loading="lazy" decoding="async" onload="this.classList.add('ok')" onerror="this.remove()">` : '';
  const featured = [
    { t: 'Green Therapy for Mental Health: How Time in Nature May Improve Mood', d: 'Even 20 minutes among trees can lower stress hormones. Here is what the research says — and how to start.', tag: 'Mental Health', art: 'art-1', min: 6, img: WN + 'green-therapy-mental-health-nature-depression-anxiety-mood.jpg' },
    { t: 'Full-Fat Dairy and Weight: 3 Servings Daily, No Gain', d: 'A large study challenges the low-fat rule. What it means for your breakfast table.', tag: 'Nutrition', art: 'art-5', min: 4, img: WN + 'full-fat-dairy-weight-gain-study-3-servings-daily.jpg' },
    { t: 'How to Feel Weekend-happy Every Day', d: 'Psychologists explain why Saturdays feel lighter and how to bring that feeling into your week.', tag: 'Wellbeing', art: 'art-2', min: 5, img: WN + 'feel-happy-every-day-weekend-happiness-tips.jpg' },
    { t: 'Diabetes and Cancer: Diabetes Linked to 21 of 24 Common Cancers', d: 'New data strengthens the link between blood sugar and cancer risk. Screening tips inside.', tag: 'Diabetes', art: 'art-4', min: 7, img: WN + 'diabetes-linked-to-21-of-24-common-cancers-diabetes-cancer-risk.jpg' },
    { t: 'The Acne Vaccine Race: Scientists Target the Bacteria Behind Breakouts', d: 'Could a jab replace creams and antibiotics? Inside the trials.', tag: 'Skin Care', art: 'art-3', min: 5, img: WN + 'acne-vaccine-research-cutibacterium-acnes-bacteria-breakouts.jpg' }
  ];
  const HI = MI + 'health-images/', PI = MI + 'images/patientinfo/300x250/';
  const feeds = {
    news: [
      { c: 'Lifestyle and Wellness News', t: 'Maharashtra FDA Tightens Rules on Health Supplements', d: 'New labelling and licensing norms aim to curb misleading claims on supplements sold online and in stores.', pts: ['Clearer labels on ingredients and dosage', 'Licences checked for online sellers', 'What it means when you buy supplements'], art: 'art-6', ago: '32 min ago', img: HI + 'fda-1.jpg' },
      { c: 'Drug News', t: 'Medicare Drug Price Cuts: 13 Medicines Get Lower Rates', art: 'art-4', ago: '1 hr ago', img: HI + 'us-medicare-drug-price-cuts-13-more-drugs-reduce-spending-45-percent.jpg' },
      { c: 'News on IT in Healthcare', t: 'AI in Healthcare: Could Doctors Lose Critical Skills?', art: 'art-5', ago: '2 hrs ago', img: HI + 'ai-can-spot-tough-to-find-brain.jpg' },
      { c: 'Diabetes News', t: 'Diabetes Alert Dogs: How They Detect Blood Sugar Changes', art: 'art-2', ago: '3 hrs ago', img: HI + 'alert-dogs-detect-dangerous-blood-sugar-changes-type-1-diabetes.jpg' }
    ],
    reports: [
      { c: 'Health Report', t: "India's Robotic Surgery Boom: Why Surgical Robots Are Taking Off", d: 'From scalpel to robot: what robotic surgery means for recovery time, cost and access in Indian hospitals.', pts: ['Smaller cuts and faster recovery', 'Which surgeries use robots today', 'Questions to ask your surgeon'], art: 'art-1', ago: 'Today', img: HI + 'surgical-technology-evolution-india-scalpel-to-robot.jpg' },
      { c: 'Myth vs Fact', t: 'Does Turmeric Capsules Really Help in Relieving Knee Arthritis Pain?', art: 'art-2', ago: 'Yesterday', img: HI + 'turmeric-capsules-knee-arthritis-pain-relief-myth-vs-fact.jpg' },
      { c: 'Health Report', t: 'Is Your Bottled Water Safe? The Hidden Bromate Risk Explained', art: 'art-6', ago: '2 days ago', img: HI + 'high-bromate-bottled-water-health-risks.jpg' },
      { c: 'Health Report', t: 'Eye Twitching: Causes, Caffeine, Stress And Screen Time', art: 'art-4', ago: '3 days ago', img: HI + 'eye-twitching-causes-caffeine-stress-screen-time.jpg' }
    ],
    articles: [
      { c: 'Kidney Health', t: "CKD Stage 3? Don't Panic - Here's What You Must Do Next", d: 'Stage 3 is the point where the right diet, medicines and monitoring can slow kidney disease for years. A clear, step-by-step plan.', pts: ['Tests to track every 3–6 months', 'Diet changes that protect kidneys', 'Medicines to avoid'], art: 'art-5', ago: '8 min read', img: PI + 'ckd-stage-3.jpg' },
      { c: "Women's Health", t: 'Vaginitis', art: 'art-3', ago: '6 min read', img: PI + 'Vaginitis.jpg' },
      { c: 'Neurology', t: 'Spinocerebellar Ataxia', art: 'art-4', ago: '7 min read', img: PI + 'spinocerebellar-ataxia.jpg' },
      { c: 'Rare Disease', t: 'Aicardi-Goutieres Syndrome', art: 'art-1', ago: '5 min read', img: PI + 'aicardi-goutieres-syndrome.jpg' }
    ]
  };
  const moreQuiz = [
    ['Exercise Addiction', MI + 'images/quiz/300_250/quiz-on-excessive-exercise.jpg'],
    ['Detergents', MI + 'images/quiz/300_250/test-knowledge-on-detergents.jpg'],
    ['Statins', MI + 'images/quiz/300_250/qiuz-on-statins.jpg'],
    ['Diabetes and Oral Health', MI + 'images/common/quiz/300_250/quiz-on-diabetes-and-oral-health.jpg']
  ];
  const TP = MI + 'images/common/health-tips/450_237/';
  const tipCards = [
    ['Gut Health Foods for 2026 That Truly Support Digestion and Immunity', TP + 'better-digestion-begins-with-better-food.jpg', 'Curd, buttermilk, fermented idli and dosa batter, and fibre from whole grains feed the good bacteria in your gut.'],
    ['Flaxseeds: Small Seeds With Big Health Benefits', TP + 'small-seeds-with-big-health-benefits.jpg', 'Grind them first — whole seeds pass through undigested. One tablespoon a day adds omega-3 fats and fibre.'],
    ['Mace and Nutmeg: Are They Safe to Use Every Day?', TP + 'mace-to-nutmeg.jpg', 'A pinch in cooking is safe. Large amounts can cause dizziness and nausea, so keep it to a culinary sprinkle.'],
    ['Should Bamboo Be a Part of Your Wellness Diet?', TP + 'bamboo-be-a-part-of-your-wellness-diet.jpg', 'Bamboo shoots are low in calories and high in fibre — but must be boiled well before eating to remove natural toxins.']
  ];
  const tickerItems = ['Maharashtra FDA tightens rules on health supplements', 'Diabetes linked to 21 of 24 common cancers', 'Medicare drug price cuts: 13 medicines get lower rates', 'Dengue cases rise — know the warning signs', 'Full-fat dairy: 3 servings daily, no weight gain', 'AI in healthcare: could doctors lose critical skills?'];
  const specialties = [
    { t: 'Weight Loss / Obesity', i: 'i-scale', c: 'var(--sun-soft)', k: 'var(--sun)' },
    { t: 'Depression & Anxiety', i: 'i-brain', c: 'var(--plum-soft)', k: 'var(--plum)' },
    { t: 'Cold & Fever', i: 'i-thermo', c: 'var(--accent-soft)', k: 'var(--accent)' },
    { t: 'Pregnancy', i: 'i-baby', c: 'var(--brand-soft)', k: 'var(--brand)' },
    { t: 'Skin Problem', i: 'i-smile', c: 'var(--leaf-soft)', k: 'var(--leaf)' },
    { t: 'Sexual Problem', i: 'i-gender', c: 'var(--plum-soft)', k: 'var(--plum)' },
    { t: 'Pediatrics', i: 'i-baby', c: 'var(--sun-soft)', k: 'var(--sun)' }
  ];
  // [title, date, fallback art, YouTube Short id]
  const reels = [
    ['Ear Pain After a Cold? Why It Happens and How to Treat It', 'Nov 24, 2026', 'art-3', 'pb9PlFcE-l4'],
    ['Morning Coffee: How It Affects Your Body', 'Nov 20, 2026', 'art-2', '1LPxOni6KZU'],
    ['World Toilet Day: Why Accessible Toilets Matter to Everyone', 'Nov 18, 2026', 'art-6', 'aaAJCDOFntQ'],
    ['Sugar-Free & Low-Fat Foods: Are They Really Healthy?', 'Nov 13, 2026', 'art-1', 'PgTQhk8Ve3o'],
    ['Why Do Mosquitoes Bite Some People More? Dengue Warning Signs You Should Know', 'Nov 12, 2026', 'art-4', '6n2SX90ufQs'],
    ['Why Do Diwali Fireworks Make Us Happy? The Psychology of Joy', 'Nov 10, 2026', 'art-5', '_uL9RsiuILs'],
    ['Why Celebrating Diwali With Family Matters', 'Nov 06, 2026', 'art-3', 'RTD0SCM-rmg'],
    ['Before You Wear Makeup Every Day, Watch This!', 'Nov 05, 2026', 'art-5', 'mGnsFdDqVAk'],
    ['Egg vs Soya: Which Protein Is Better?', 'Nov 02, 2026', 'art-2', 'ol6WXjWg8qw'],
    ['Noticing Hair Loss, Bloating & Low Ferritin? Could They Be Connected?', 'Oct 21, 2026', 'art-1', 'njr9kWD2y6s']
  ];
  const WS = IMG + 'web-stories/image/720_1280/';
  const stories = [
    ['Your Favourite Street Food Could Have a Hidden Risk!', 'art-3', 'h-l', 'newspaper-wrapped-food-safety-fssai-warning.jpg'],
    ['The Real Magic of Diwali? Family, Love & Togetherness', 'art-2', 'h-m', 'diwali-family-love-togetherness-festival.jpg'],
    ['How Old Is Your Body?', 'art-4', 'h-s', 'how-old-is-your-body-age-fitness-tests.jpg'],
    ['Go Green, Eat Better?', 'art-1', 'h-m', 'go-green-eat-better-nature-healthy-eating.jpg'],
    ['Chai and Biscuits Every Morning?', 'art-2', 'h-s', 'chai-biscuits-breakfast-daily-health-effects.jpg'],
    ['Lemon vs Blueberries vs Oranges: Which Fruit Is the Real Nutrition Star?', 'art-5', 'h-l', 'lemon-blueberries-oranges-fruit-nutrition-comparison.jpg'],
    ['Working 12 Hours a Day? Your Brain Could Be Paying the Price!', 'art-4', 'h-m', 'working-12-hours-a-day-brain-health-effects.jpg'],
    ['The Power of a 20-Minute Nap: When and How Long Should You Sleep?', 'art-6', 'h-l', 'daytime-nap-brain-health-benefits.jpg'],
    ['Cheese Lovers, Take Note! How Much Cheese Is Too Much?', 'art-3', 'h-s', 'how-much-cheese-is-safe-to-eat.jpg'],
    ["Why Pumpkins Became Halloween's Spookiest Symbol!", 'art-2', 'h-m', 'why-pumpkins-rule-halloween-jack-o-lantern.jpg']
  ];
  const explore = [
    ['Diseases & Conditions', 'Causes, symptoms & treatment', 'i-steth', 'brand'],
    ['Drugs & Medicines', 'Prices & interactions', 'i-pill', 'accent'],
    ['Symptoms', 'Check what it could be', 'i-thermo', 'sun'],
    ['Lab Tests', 'What results mean', 'i-test', 'leaf'],
    ['Surgery & Procedures', 'What to expect', 'i-scalpel', 'plum'],
    ['Diet & Nutrition', 'Food facts & plans', 'i-apple', 'leaf'],
    ['Fitness', 'Simple routines', 'i-run', 'brand'],
    ['Know Your Body', 'Anatomy made simple', 'i-bone', 'sun']
  ];
  const azTopics = {
    A: ['Acne', 'Allergy', 'Alzheimer\'s Disease', 'Anaemia', 'Anxiety', 'Arthritis', 'Asthma'], B: ['Back Pain', 'Bell\'s Palsy', 'Bronchitis', 'Breast Cancer', 'Burns'], C: ['Cataract', 'Chikungunya', 'Cholesterol', 'Cold', 'Constipation', 'COPD'], D: ['Dandruff', 'Dengue', 'Depression', 'Diabetes', 'Diarrhoea'], E: ['Eczema', 'Epilepsy', 'Erectile Dysfunction'], F: ['Fatty Liver', 'Fever', 'Fibromyalgia', 'Food Poisoning'], G: ['Gallstones', 'Gastritis', 'Glaucoma', 'Gout'], H: ['Hair Loss', 'Headache', 'Heart Attack', 'Hepatitis', 'Hypertension', 'Hypothyroidism'], I: ['IBS', 'Infertility', 'Insomnia'], J: ['Jaundice', 'Joint Pain'], K: ['Kidney Stones', 'Knee Pain'], L: ['Leukaemia', 'Lupus', 'Lyme Disease'], M: ['Malaria', 'Menopause', 'Migraine', 'Mumps'], N: ['Neck Pain', 'Nosebleed'], O: ['Obesity', 'Osteoporosis', 'Ovarian Cancer'], P: ['PCOS', 'Piles', 'Pneumonia', 'Psoriasis'], Q: ['Q Fever'], R: ['Rheumatoid Arthritis', 'Ringworm'], S: ['Sinusitis', 'Sleep Apnoea', 'Stroke'], T: ['Thyroid', 'Tonsillitis', 'Tuberculosis', 'Typhoid'], U: ['Ulcer', 'Urinary Tract Infection'], V: ['Varicose Veins', 'Vertigo', 'Vitiligo'], W: ['Warts', 'Whooping Cough'], X: ['Xerostomia'], Y: ['Yellow Fever'], Z: ['Zika Virus']
  };
  const DI = MI + 'mob-light/home/images/';
  const dirs = [['Doctors', 'doctor'], ['Hospitals', 'hospital'], ['Pharmacy or Chemist', 'chemist'], ['Pharma', 'pharma'], ['Lab', 'lab'], ['Medical Equipment Suppliers', 'surgical-supplier'], ['Emergency Services', 'emergency-services', 'emerg']];
  const healthTips = [
    'Drink a glass of water before each meal — it aids digestion and helps you notice when you are full.',
    'Stand up and move for 2–3 minutes every 30 minutes of sitting. Your blood sugar and back will thank you.',
    'Sleep and wake at the same time every day, even on weekends. A steady rhythm improves sleep quality.',
    'Fill half your plate with vegetables at lunch and dinner — the simplest diet rule that actually works.',
    'Check your blood pressure once a year after 30. High BP often has no symptoms at all.',
    'Get 15 minutes of morning sunlight. It helps your body clock, mood and vitamin D levels.',
    'Brush for two full minutes and floss once a day — gum health is linked to heart health.',
    'Breathe in for 4, hold for 4, out for 6. Three rounds can calm a racing heart.',
    'Swap one sugary drink a day for buttermilk, lemon water or plain water.',
    'Do 10 sit-to-stands from a chair daily — a simple way for older adults to keep leg strength and prevent falls.'
  ];

  /* ---------------- Favourites ---------------- */
  let saved = store.get('mi-saved', []);
  const isSaved = (id) => saved.some(s => s.id === id);
  function updateSavedUI() {
    const n = saved.length, b = $('#savedCount');
    b.hidden = !n; b.textContent = n;
    $$('.fav').forEach(btn => {
      const card = btn.closest('[data-id]'); if (!card) return;
      const on = isSaved(card.dataset.id);
      btn.setAttribute('aria-pressed', on); btn.setAttribute('aria-label', on ? 'Remove from favourites' : 'Save to favourites');
    });
    const list = $('#savedList');
    list.innerHTML = n ? saved.map(s => `<div class="saved-item"><span class="thumb art ${s.art || 'art-1'}">${s.img ? `<img src="${s.img}" alt="" class="ok">` : ''}</span><b>${s.t}</b><button class="icon-btn" data-unsave="${s.id}" aria-label="Remove">${icon('i-x')}</button></div>`).join('')
      : `<div class="empty">${icon('i-heart')}<b>No favourites yet</b><p>Tap the heart on any article, reel or story to save it here for later.</p></div>`;
  }
  document.addEventListener('click', (e) => {
    const fav = e.target.closest('.fav');
    if (fav) {
      e.preventDefault(); e.stopPropagation();
      const card = fav.closest('[data-id]'); const id = card.dataset.id;
      if (isSaved(id)) { saved = saved.filter(s => s.id !== id); toast('Removed from favourites'); }
      else {
        const t = (card.querySelector('h3') || card.querySelector('h2'))?.textContent.trim() || 'Saved item';
        const art = (card.querySelector('.art') || {}).className?.match(/art-\d/)?.[0];
        const img = card.querySelector('.art img, .photo img, .thumb img')?.getAttribute('src');
        saved.unshift({ id, t, art, img }); toast('Saved to favourites');
      }
      store.set('mi-saved', saved); updateSavedUI(); return;
    }
    const un = e.target.closest('[data-unsave]');
    if (un) { saved = saved.filter(s => s.id !== un.dataset.unsave); store.set('mi-saved', saved); updateSavedUI(); }
    const sh = e.target.closest('.share-one');
    if (sh) { e.preventDefault(); e.stopPropagation(); const card = sh.closest('[data-id]'); shareNative(card.querySelector('h3')?.textContent.trim()); }
  });
  const favBtn = () => `<button class="fav" aria-pressed="false" aria-label="Save to favourites">${icon('i-heart')}</button>`;
  const shareBtn = () => `<button class="share-one" aria-label="Share">${icon('i-share')}</button>`;

  /* ---------------- Ticker ---------------- */
  const tk = tickerItems.map(t => `<a href="#news">${t}</a>`).join('');
  $('#ticker').innerHTML = tk + tk.replace(/<a /g, '<a aria-hidden="true" tabindex="-1" ');

  /* ---------------- Hero carousel ---------------- */
  const motif = `<svg class="motif" viewBox="0 0 200 200" fill="none" stroke="#fff" stroke-width="1"><circle cx="100" cy="100" r="90"/><circle cx="100" cy="100" r="64"/><circle cx="100" cy="100" r="38"/><path d="M10 100h40l12-30 16 60 14-44 10 14h88"/></svg>`;
  $('#slides').innerHTML = featured.map((f, i) => `
    <article class="slide${i === 0 ? ' active' : ''}" data-id="feat${i}" aria-roledescription="slide" aria-label="${i + 1} of ${featured.length}" ${i ? 'aria-hidden="true"' : ''}>
      <div class="art ${f.art}">${motif}</div>
      <div class="photo">${pic(f.img)}</div>
      <span class="sticker">Editor's pick</span>
      <span class="tag" style="align-self:flex-start">${f.tag}</span>
      <h2><a href="#">${f.t}</a></h2>
      <p>${f.d}</p>
      <div class="meta"><span>${f.min} min read</span>·<span>Medically reviewed</span>
        <span style="margin-left:auto;display:flex;gap:6px">${favBtn()}${shareBtn()}</span></div>
    </article>`).join('');
  $('#featureDots').innerHTML = featured.map((f, i) => `<button role="tab" aria-label="Story ${i + 1}" class="${i === 0 ? 'active' : ''}"><i></i></button>`).join('');
  $('#sideStack').innerHTML = featured.slice(1, 5).map((f, i) => `<a href="#" class="mini-story" data-go="${i + 1}"><span class="thumb art ${f.art}">${pic(f.img)}</span><b>${f.t}</b></a>`).join('');
  let slide = 0, slideT, paused = false;
  const slides = $$('.slide'), dots = $$('#featureDots button');
  function go(n) {
    slide = (n + slides.length) % slides.length;
    slides.forEach((s, i) => { s.classList.toggle('active', i === slide); s.setAttribute('aria-hidden', i !== slide); });
    dots.forEach((d, i) => { d.classList.remove('active', 'done'); if (i < slide) d.classList.add('done'); });
    void dots[slide].offsetWidth; dots[slide].classList.add('active');
    schedule();
  }
  function schedule() { clearTimeout(slideT); if (!paused && motionOK()) slideT = setTimeout(() => go(slide + 1), 7000); }
  $('#fNext').onclick = () => go(slide + 1);
  $('#fPrev').onclick = () => go(slide - 1);
  dots.forEach((d, i) => d.onclick = () => go(i));
  $$('[data-go]').forEach(a => a.onclick = (e) => { e.preventDefault(); go(+a.dataset.go); $('#feature').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  const setPause = (p) => { paused = p; $('#feature').classList.toggle('paused', p); $('#fPause').setAttribute('aria-label', p ? 'Play slideshow' : 'Pause slideshow'); $('#fPauseIco').innerHTML = p ? '<use href="#i-play"/>' : '<path d="M9 6v12M15 6v12"/>'; schedule(); };
  $('#fPauseIco').innerHTML = '<path d="M9 6v12M15 6v12"/>';
  $('#fPause').onclick = () => setPause(!paused);
  $('#feature').addEventListener('mouseenter', () => { clearTimeout(slideT); $('#feature').classList.add('paused'); });
  $('#feature').addEventListener('mouseleave', () => { if (!paused) $('#feature').classList.remove('paused'); schedule(); });
  // swipe
  let sx = 0; $('#feature').addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  $('#feature').addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(slide + (dx < 0 ? 1 : -1)); });
  schedule();

  /* ---------------- News feeds ---------------- */
  Object.entries(feeds).forEach(([k, list]) => {
    const [lead, ...rest] = list;
    $(`[data-feed="${k}"]`).innerHTML = `
      <article class="card news-lead reveal" data-id="${k}0">
        <div class="actions">${favBtn()}${shareBtn()}</div>
        <div class="media"><div class="art ${lead.art}">${motif}${pic(lead.img)}</div></div>
        <div class="body"><span class="tag">${lead.c}</span><h3><a href="#">${lead.t}</a></h3><p>${lead.d || ''}</p>${lead.pts ? `<ul class="pts">${lead.pts.map(x => `<li>${icon('i-check-c')}${x}</li>`).join('')}</ul>` : ''}
          <div class="foot">${icon('i-shield')} Medically reviewed · ${lead.ago}</div></div>
      </article>
      <div class="news-list">${rest.map((n, i) => `
        <article class="news-row reveal d${i + 1}" data-id="${k}${i + 1}">
          <span class="thumb art ${n.art}">${pic(n.img)}</span>
          <div><span class="cat">${n.c}</span><h3><a href="#">${n.t}</a></h3><small style="color:var(--muted)">${n.ago}</small></div>
          ${favBtn()}
        </article>`).join('')}
        <a href="#" class="view-all" style="align-self:flex-end;margin-top:.3rem">View all ${icon('i-arrow')}</a>
      </div>`;
  });

  /* ---------------- Tabs (ARIA, keyboard, sliding pill) ---------------- */
  function initTabs(list) {
    const tabs = $$('[role="tab"]', list), pill = $('.pill', list);
    const movePill = (t) => { if (!pill) return; pill.style.left = t.offsetLeft + 'px'; pill.style.width = t.offsetWidth + 'px'; };
    const select = (t, focus) => {
      tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
      movePill(t); if (focus) t.focus();
      $$('.reveal', $('#' + t.getAttribute('aria-controls'))).forEach(el => el.classList.add('in'));
      t.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    };
    tabs.forEach((t, i) => {
      t.onclick = () => select(t);
      t.onkeydown = (e) => {
        const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (k) { e.preventDefault(); select(tabs[(i + k + tabs.length) % tabs.length], true); }
        if (e.key === 'Home') select(tabs[0], true); if (e.key === 'End') select(tabs.at(-1), true);
      };
    });
    requestAnimationFrame(() => movePill(tabs.find(t => t.getAttribute('aria-selected') === 'true')));
    addEventListener('resize', () => movePill(tabs.find(t => t.getAttribute('aria-selected') === 'true')));
    document.fonts && document.fonts.ready.then(() => movePill(tabs.find(t => t.getAttribute('aria-selected') === 'true')));
  }
  initTabs($('#newsTabs'));

  /* ---------------- Quiz ---------------- */
  const quiz = [
    { q: 'What is considered a normal resting heart rate for adults?', o: ['40–50 bpm', '60–100 bpm', '100–130 bpm', '130–160 bpm'], a: 1, e: 'Most adults rest between 60 and 100 beats per minute. Very fit people may be lower.' },
    { q: 'Which of these is the strongest risk factor for heart disease you can change?', o: ['Age', 'Family history', 'Smoking', 'Height'], a: 2, e: 'Smoking damages blood vessels. Quitting cuts heart risk by about half within a year.' },
    { q: 'How many minutes of moderate exercise a week do guidelines recommend?', o: ['30', '75', '150', '400'], a: 2, e: '150 minutes a week — that is just 30 minutes, five days a week. Brisk walking counts.' },
    { q: 'A blood pressure reading of 140/90 or higher usually means…', o: ['Low BP', 'Normal BP', 'High BP', 'It depends on the weather'], a: 2, e: '140/90 or above on repeated readings is high blood pressure (hypertension).' },
    { q: 'Which symptom of a heart attack is more common in women?', o: ['Nausea & jaw pain', 'Sneezing', 'Itchy skin', 'Hiccups'], a: 0, e: 'Women more often have nausea, breathlessness, or jaw/back pain — not only chest pain. Call 112 quickly.' }
  ];
  let qi = 0, score = 0;
  function renderQuiz() {
    const m = $('#quizMain');
    $('#quizBar').style.width = (qi / quiz.length * 100) + '%';
    if (qi >= quiz.length) {
      $('#quizCount').textContent = 'Completed';
      m.innerHTML = `<div class="quiz-q">You scored ${score} / ${quiz.length} ${score >= 4 ? '— heart-smart! 💚' : '— good start!'}</div>
        <p style="color:var(--muted);margin-bottom:1rem">Share your score and challenge a friend, or try another quiz.</p>
        <div style="display:flex;gap:.5rem;flex-wrap:wrap"><button class="btn btn-primary" id="qShare">${icon('i-share')} Share score</button><button class="btn btn-ghost" id="qAgain">${icon('i-refresh')} Try again</button></div>`;
      $('#qAgain').onclick = () => { qi = 0; score = 0; renderQuiz(); };
      $('#qShare').onclick = () => shareNative(`I scored ${score}/5 on the Medindia heart quiz!`);
      return;
    }
    const Q = quiz[qi];
    $('#quizCount').textContent = `Question ${qi + 1} of ${quiz.length}`;
    m.innerHTML = `<div class="quiz-q">${Q.q}</div><div class="quiz-opts">${Q.o.map((o, i) => `<button data-i="${i}"><span class="lt">${'ABCD'[i]}</span>${o}<span class="res"></span></button>`).join('')}</div><div class="quiz-explain" id="qExp"></div>`;
    $$('.quiz-opts button', m).forEach(b => b.onclick = () => {
      const i = +b.dataset.i; const btns = $$('.quiz-opts button', m);
      btns.forEach(x => x.disabled = true);
      btns[Q.a].classList.add('right'); btns[Q.a].querySelector('.res').innerHTML = '✓ Correct';
      if (i !== Q.a) { b.classList.add('wrong'); b.querySelector('.res').innerHTML = '✕ Not quite'; } else score++;
      const ex = $('#qExp'); ex.innerHTML = `<b>${i === Q.a ? 'Right!' : 'Good try.'}</b> ${Q.e} <button class="btn btn-primary btn-sm" style="margin-top:.7rem;display:flex">${qi === quiz.length - 1 ? 'See score' : 'Next question'} ${icon('i-arrow')}</button>`;
      ex.classList.add('show'); ex.querySelector('button').onclick = () => { qi++; renderQuiz(); };
      ex.querySelector('button').focus();
    });
  }
  renderQuiz();

  /* ---------------- Tips (flip cards) ---------------- */
  $('#tips').innerHTML = tipCards.map(([title, img, back], i) => `
    <div class="tip-card" data-id="tip${i}" tabindex="0" role="button" aria-label="Health tip: ${title}. Press to reveal.">
      <div class="tip-inner">
        <div class="tip-face tip-front"><div class="timg ph art art-${(i % 6) + 1}">${pic(img)}</div><div class="tbody"><span class="num" style="font-size:1.6rem">0${i + 1}</span><h3>${title}</h3><small>${icon('i-refresh')} Tap to flip</small></div></div>
        <div class="tip-face tip-back"><p>${back}</p><span style="position:absolute;top:12px;right:12px;display:flex;gap:6px">${favBtn()}${shareBtn()}</span><span><a href="#" class="btn btn-sm" style="background:var(--surface);color:var(--ink)">Read the tip ${icon('i-arrow')}</a><br><small style="opacity:.8;display:block;margin-top:.6rem">Reviewed by Medindia medical team</small></span></div>
      </div>
    </div>`).join('');
  $('#moreQuiz').innerHTML = moreQuiz.map(([t, img], i) => `
    <article class="card" data-id="quiz${i}">
      <div class="actions">${favBtn()}${shareBtn()}</div>
      <div class="media"><div class="art art-${(i % 6) + 1}">${pic(img)}</div></div>
      <div class="body"><span class="tag leaf">Quiz</span><h3><a href="#">${t}</a></h3></div>
    </article>`).join('');
  $$('.tip-card').forEach(c => { const f = () => c.classList.toggle('flipped'); c.onclick = (e) => { if (e.target.closest('.fav, .share-one, a')) return; f(); }; c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });

  /* ---------------- Live births & deaths counter ---------------- */
  // Approximate global rates (UN WPP): ~4.3 births/s, ~2.0 deaths/s
  const fmt = (n) => Math.floor(n).toLocaleString('en-IN');
  function tickCounter() {
    const now = new Date(), mid = new Date(now); mid.setHours(0, 0, 0, 0);
    const s = (now - mid) / 1000;
    $('#births').textContent = fmt(s * 4.3); $('#deaths').textContent = fmt(s * 2.0); $('#growth').textContent = fmt(s * 2.3);
  }
  tickCounter(); setInterval(tickCounter, 500);

  /* ---------------- Mini calculators ---------------- */
  const calcs = {
    bmi() {
      return { html: `<div class="field"><label for="cH">Height <output id="oH">165 cm</output></label><input type="range" id="cH" min="120" max="210" value="165"></div>
        <div class="field"><label for="cW">Weight <output id="oW">65 kg</output></label><input type="range" id="cW" min="30" max="160" value="65"></div>
        <div class="gauge"><div class="val" id="gVal">23.9</div><div><div class="bar"><i id="gPin"></i></div><div class="scale"><span>Under</span><span>Healthy</span><span>Over</span><span>Obese</span></div><div class="lbl" id="gLbl"></div></div></div>`,
        run() {
          const h = +$('#cH').value, w = +$('#cW').value, b = w / ((h / 100) ** 2);
          $('#oH').textContent = h + ' cm'; $('#oW').textContent = w + ' kg'; $('#gVal').textContent = b.toFixed(1);
          $('#gPin').style.left = Math.min(98, Math.max(2, (b - 12) / (40 - 12) * 100)) + '%';
          const [l, ic] = b < 18.5 ? ['Underweight', 'i-info'] : b < 25 ? ['Healthy weight', 'i-check-c'] : b < 30 ? ['Overweight', 'i-alert'] : ['Obese', 'i-alert'];
          $('#gLbl').innerHTML = icon(ic) + l; // icon + text: never colour alone
        },
        note() { const b = +$('#gVal').textContent; return b < 18.5 ? 'Below the healthy range. A balanced, calorie-adequate diet and a check-up can help find the cause.' : b < 23 ? 'In the healthy range. For South Asian adults, health risk starts rising from a BMI of 23, so this is a good place to stay.' : b < 25 ? 'Healthy by global cut-offs, but above 23 — the point where risk of diabetes starts rising for South Asians.' : b < 30 ? 'Above the healthy range. Losing even 5% of body weight lowers blood pressure and blood sugar.' : 'In the obese range. Talk to a doctor about a safe weight-loss plan and screening for diabetes and BP.'; } };
    },
    water() {
      return { html: `<div class="field"><label for="cW2">Body weight <output id="oW2">65 kg</output></label><input type="range" id="cW2" min="30" max="150" value="65"></div>
        <div class="field"><label for="cA">Daily activity <output id="oA">30 min</output></label><input type="range" id="cA" min="0" max="180" step="15" value="30"></div>
        <div class="gauge"><div class="val" id="gVal">2.4</div><div><b>litres / day</b><div class="lbl" id="gLbl" style="color:var(--muted);font-weight:400"></div></div></div>`,
        run() {
          const w = +$('#cW2').value, a = +$('#cA').value, l = w * 0.033 + a / 30 * 0.35;
          $('#oW2').textContent = w + ' kg'; $('#oA').textContent = a + ' min'; $('#gVal').textContent = l.toFixed(1);
          $('#gLbl').textContent = `≈ ${Math.round(l * 4)} glasses of 250 ml`;
        },
        note() { return "Spread it through the day. Drink more in hot weather or if you sweat a lot. People with kidney or heart conditions should follow their doctor's fluid advice."; } };
    },
    heart() {
      return { html: `<div class="field"><label for="cAge">Age <output id="oAge">40 yrs</output></label><input type="range" id="cAge" min="15" max="90" value="40"></div>
        <div class="gauge"><div class="val" id="gVal">108</div><div><b>to <span id="gHi">153</span> bpm</b><div class="lbl" id="gLbl" style="color:var(--muted);font-weight:400">Moderate-to-vigorous zone (60–85% of max)</div></div></div>`,
        run() {
          const a = +$('#cAge').value, max = 220 - a;
          $('#oAge').textContent = a + ' yrs'; $('#gVal').textContent = Math.round(max * .6); $('#gHi').textContent = Math.round(max * .85);
        },
        note() { return 'Stay in this zone for 30 minutes, 5 days a week. If you take BP or heart medicines, ask your doctor for your personal target.'; } };
    }
  };
  function loadCalc(k) {
    const c = calcs[k](); $('#calcBody').innerHTML = c.html;
    const runAll = () => { c.run(); $('#calcNote').textContent = c.note(); };
    runAll(); $$('#calcBody input').forEach(i => i.addEventListener('input', runAll));
    $$('[data-calc]').forEach(b => { const on = b.dataset.calc === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  }
  $$('[data-calc]').forEach(b => b.onclick = () => loadCalc(b.dataset.calc));
  loadCalc('bmi');

  /* ---------------- Consult rails (vertical, up / down) ---------------- */
  const specCard = (s, hidden) => `<div class="spec"${hidden ? ' aria-hidden="true"' : ''}><span class="si" style="background:${s.c};color:${s.k}">${icon(s.i)}</span><h3>${s.t}</h3><span class="avail"><i></i>Doctors online</span><a href="#" class="cta"${hidden ? ' tabindex="-1"' : ''}>CONSULT NOW »</a></div>`;
  const cols = [[0, 3, 6, 1], [2, 5, 0, 4], [4, 1, 6, 3]];
  $('#rails').innerHTML = cols.map((c, ci) => {
    const items = c.map(i => specialties[i]);
    return `<div class="rail-col ${ci === 1 ? 'down' : ''} ${ci === 2 ? 'slow' : ''}">${items.map(s => specCard(s)).join('')}${items.map(s => specCard(s, true)).join('')}</div>`;
  }).join('');

  /* ---------------- Reels ---------------- */
  // two copies of the set → seamless slow horizontal rail; copy is hidden from screen readers
  $('#reelScroller').innerHTML = [...reels, ...reels].map((r, n) => { const i = n % reels.length, dup = n >= reels.length; return `
    <article class="reel" data-id="reel${i}" data-yt="${r[3]}"${dup ? ' aria-hidden="true"' : ''}>
      <div class="art ${r[2]}">${motif}${pic(`https://i.ytimg.com/vi/${r[3]}/oar2.jpg`)}</div>
      <span class="dur" style="display:flex;gap:4px;align-items:center">${icon('b-youtube', 'ico fill')} Short</span>
      <div class="actions" style="position:absolute;top:10px;right:10px;z-index:2">${favBtn()}${shareBtn()}</div>
      <span class="play">${icon('i-play')}</span>
      <h3><a href="https://www.youtube.com/shorts/${r[3]}" data-yt-link${dup ? ' tabindex="-1"' : ''}>${r[0]}</a></h3><time>${r[1]}</time>
    </article>`; }).join('');
  $('#reelPause').onclick = () => {
    const t = $('#reelScroller'), p = t.classList.toggle('paused');
    $('#reelPause').setAttribute('aria-pressed', p); $('#reelPause span').textContent = p ? 'Play' : 'Pause';
    $('#reelPauseIco').innerHTML = p ? '<use href="#i-play"/>' : '<path d="M9 6v12M15 6v12"/>';
  };
  // Reels play in an in-page lightbox (privacy-enhanced YouTube embed)
  const vm = $('#videoModal');
  function openVideo(id, title) {
    lastFocus = document.activeElement;
    $('#vwrap').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1" title="${title.replace(/"/g, '&quot;')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    $('#vcap').textContent = title; vm.dataset.id = id;
    vm.classList.add('open'); vm.setAttribute('aria-hidden', 'false');
    setTimeout(() => $('.modal-close', vm).focus(), 100);
  }
  function closeVideo() { if (!vm.classList.contains('open')) return; vm.classList.remove('open'); vm.setAttribute('aria-hidden', 'true'); $('#vwrap').innerHTML = ''; lastFocus && lastFocus.focus(); }
  $$('.reel').forEach(r => r.addEventListener('click', (e) => { if (e.target.closest('.fav')) return; e.preventDefault(); openVideo(r.dataset.yt, r.querySelector('h3').textContent); }));
  $$('[data-vclose]').forEach(b => b.onclick = closeVideo);
  $('#vShare').onclick = () => { const u = `https://www.youtube.com/shorts/${vm.dataset.id}`; navigator.share ? navigator.share({ title: $('#vcap').textContent, url: u }).catch(() => {}) : (navigator.clipboard && navigator.clipboard.writeText(u).then(() => toast('Video link copied'))); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeVideo(); });

  /* ---------------- Explore By (A–Z + categories) ---------------- */
  const az = $('#az');
  az.innerHTML = Object.keys(azTopics).map(l => `<button aria-pressed="false">${l}</button>`).join('');
  const showLetter = (l) => {
    $$('button', az).forEach(b => { const on = b.textContent === l; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('#azResults').innerHTML = azTopics[l].map(t => `<a href="#" class="chip">${t}</a>`).join('') + `<a href="#" class="chip" style="border-style:dashed">All “${l}” topics →</a>`;
  };
  $$('button', az).forEach(b => b.onclick = () => showLetter(b.textContent));
  showLetter('D');
  $('#exploreGrid').innerHTML = explore.map(([t, s, i, c], n) => `<div class="explore reveal d${n % 4}"><span class="ei" style="background:var(--${c}-soft);color:var(--${c})">${icon(i)}</span><span><b><a href="#">${t}</a></b><small>${s}</small></span></div>`).join('');

  /* =========================================================
     WEB STORIES — rings → Instagram-style viewer, organ stage, bento
     ========================================================= */
  const seen = store.get('mi-seen', []);
  const storyOrgan = ['stomach', 'heart', 'body', 'lungs', 'stomach', 'heart', 'brain', 'brain', 'stomach', 'stomach'];
  const organLabel = { body: 'Whole body', brain: 'Brain', heart: 'Heart', lungs: 'Lungs', stomach: 'Gut & digestion' };
  const ringHTML = () => stories.map((s, i) => `<button class="ring ${seen.includes(i) ? 'seen' : ''}" data-story="${i}" aria-label="Open story: ${s[0].replace(/"/g, '&quot;')}"><span class="o"><span class="art ph ${s[1]}">${pic(WS + s[3])}</span></span>${s[0].split(' ').slice(0, 3).join(' ')}…</button>`).join('');
  $('#rings').innerHTML = ringHTML();
  $('#ringsTop').innerHTML = ringHTML();
  const markSeen = (i) => { if (!seen.includes(i)) { seen.push(i); store.set('mi-seen', seen); } $$(`.ring[data-story="${i}"]`).forEach(r => r.classList.add('seen')); };

  // Bento collage: fixed 3×2 grid, no empty holes
  const bento = [5, 0, 6, 1, 8];
  $('#storyBento').innerHTML = bento.map((i, n) => `
    <article class="sb ${n === 0 ? 'tall' : ''} reveal d${n % 4}" data-id="story${i}" data-story="${i}" tabindex="0" role="button" aria-label="Open story: ${stories[i][0].replace(/"/g, '&quot;')}">
      <div class="art ${stories[i][1]}">${pic(WS + stories[i][3])}</div>
      <div class="pages"><i></i><i></i><i></i><i></i><i></i></div>
      <div class="actions" style="position:absolute;top:24px;right:10px;z-index:2">${favBtn()}${shareBtn()}</div>
      <span class="tag" style="align-self:flex-start;background:rgba(255,255,255,.2);color:#fff;margin-bottom:.4rem">${organLabel[storyOrgan[i]]}</span>
      <h3>${stories[i][0]}</h3>
    </article>`).join('');

  // Organ stage: photos appear *inside* organ silhouettes, cycling slowly
  const organSeq = [2, 6, 1, 3, 0, 7, 5, 4];
  const NS = 'http://www.w3.org/2000/svg';
  const imgsG = $('#organImgs'), linesG = $('#organLines');
  organSeq.forEach((si) => {
    const org = storyOrgan[si];
    const g = document.createElementNS(NS, 'g');
    // photo clipped to the organ, tinted brand-blue so the anatomy reads first, then inner anatomy lines on top
    const detail = $(`#dt-${org}`) ? $(`#dt-${org}`).innerHTML : '';
    g.innerHTML = `<g clip-path="url(#cp-${org})"><rect width="200" height="200" fill="#e2eaf7"/><image href="${WS + stories[si][3]}" x="0" y="0" width="200" height="200" preserveAspectRatio="xMidYMid slice"/><rect width="200" height="200" fill="#2c5aa0" opacity=".28" style="mix-blend-mode:multiply"/><rect width="200" height="200" fill="url(#organShine)"/><g fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".75">${detail}</g></g>`;
    imgsG.appendChild(g);
    const lg = document.createElementNS(NS, 'g');
    $$(`#cp-${org} path`).forEach(p => { const c = document.createElementNS(NS, 'path'); c.setAttribute('d', p.getAttribute('d')); lg.appendChild(c); });
    linesG.appendChild(lg);
  });
  const organKeys = ['body', 'brain', 'heart', 'lungs', 'stomach'];
  $('#organDots').innerHTML = organKeys.map(k => `<button data-organ="${k}">${organLabel[k]}</button>`).join('');
  let oi = -1, organT;
  function showOrgan(n) {
    oi = (n + organSeq.length) % organSeq.length;
    const si = organSeq[oi], org = storyOrgan[si];
    [...imgsG.children].forEach((g, k) => g.classList.toggle('on', k === oi));
    [...linesG.children].forEach((g, k) => g.classList.toggle('on', k === oi));
    $('#organName').textContent = organLabel[org];
    $('#organTitle').textContent = stories[si][0];
    $$('[data-organ]').forEach(b => b.classList.toggle('on', b.dataset.organ === org));
    clearTimeout(organT); if (motionOK()) organT = setTimeout(() => showOrgan(oi + 1), 4800);
  }
  showOrgan(0);
  $$('[data-organ]').forEach(b => b.onclick = () => showOrgan(organSeq.findIndex(si => storyOrgan[si] === b.dataset.organ)));
  $('#organStage').addEventListener('mouseenter', () => clearTimeout(organT));
  $('#organStage').addEventListener('mouseleave', () => showOrgan(oi));
  $('#organOpen').onclick = () => openStory(organSeq[oi], $('.organ-svg'));

  // Viewer
  const sv = $('#storyViewer'), card = $('#svCard');
  let svi = 0, svT, svStart = 0, svLeft = 5500, svFrom = null;
  $('#svBars').innerHTML = stories.map(() => '<i><b></b></i>').join('');
  function svShow(i) {
    svi = (i + stories.length) % stories.length; markSeen(svi);
    const s = stories[svi];
    $('#svImg').src = WS + s[3]; $('#svImg').alt = s[0];
    $('#svTitle').textContent = s[0]; $('#svTag').textContent = organLabel[storyOrgan[svi]];
    $$('#svBars i').forEach((b, k) => { b.classList.remove('now', 'done'); if (k < svi) b.classList.add('done'); });
    const now = $$('#svBars i')[svi]; void now.offsetWidth; now.classList.add('now');
    svLeft = 5500; svTimer();
  }
  function svTimer() { clearTimeout(svT); svStart = performance.now(); if (motionOK()) svT = setTimeout(() => svi < stories.length - 1 ? svShow(svi + 1) : closeStory(), svLeft); }
  function flip(el, fromEl, reverse) {
    if (!fromEl || !motionOK()) return Promise.resolve();
    const a = fromEl.getBoundingClientRect(), b = el.getBoundingClientRect();
    if (!a.width) return Promise.resolve();
    const dx = (a.left + a.width / 2) - (b.left + b.width / 2), dy = (a.top + a.height / 2) - (b.top + b.height / 2);
    const from = { transform: `translate(${dx}px, ${dy}px) scale(${a.width / b.width}, ${a.height / b.height})`, borderRadius: fromEl.classList.contains('ring') ? '50%' : '24px', opacity: .5 };
    const to = { transform: 'none', borderRadius: '22px', opacity: 1 };
    return el.animate(reverse ? [to, from] : [from, to], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' }).finished;
  }
  function openStory(i, fromEl) {
    lastFocus = document.activeElement;
    svFrom = fromEl && fromEl.closest('.ring') ? fromEl.closest('.ring').querySelector('.o') : fromEl;
    sv.classList.add('open'); sv.setAttribute('aria-hidden', 'false');
    svShow(i); flip(card, svFrom);
    setTimeout(() => $('.sv-top .icon-btn', sv).focus(), 80);
  }
  async function closeStory() {
    if (!sv.classList.contains('open')) return;
    clearTimeout(svT);
    // land in the collage tile if this story has one, else back to where it came from
    const tile = $(`.sb[data-story="${svi}"]`);
    const r = tile && tile.getBoundingClientRect();
    const target = tile && r.bottom > 0 && r.top < innerHeight ? tile : svFrom;
    await flip(card, target, true);
    sv.classList.remove('open'); sv.setAttribute('aria-hidden', 'true');
    if (tile) { tile.classList.remove('pulse'); void tile.offsetWidth; tile.classList.add('pulse'); }
    lastFocus && lastFocus.focus();
  }
  $('#svNext').onclick = () => svi < stories.length - 1 ? svShow(svi + 1) : closeStory();
  $('#svPrev').onclick = () => svShow(Math.max(0, svi - 1));
  $$('[data-svclose]').forEach(b => b.onclick = closeStory);
  card.addEventListener('pointerdown', (e) => { if (e.target.closest('a,.icon-btn')) return; sv.classList.add('hold'); clearTimeout(svT); svLeft -= performance.now() - svStart; });
  card.addEventListener('pointerup', () => { if (sv.classList.contains('hold')) { sv.classList.remove('hold'); svTimer(); } });
  document.addEventListener('keydown', (e) => {
    if (!sv.classList.contains('open')) return;
    if (e.key === 'Escape') closeStory(); if (e.key === 'ArrowRight') $('#svNext').click(); if (e.key === 'ArrowLeft') $('#svPrev').click();
  });
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-story]'); if (!t || e.target.closest('.fav')) return;
    e.preventDefault(); openStory(+t.dataset.story, t);
  });
  document.addEventListener('keydown', (e) => { const t = e.target.closest && e.target.closest('.sb'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openStory(+t.dataset.story, t); } });

  /* ---------------- Directories ---------------- */
  $('#dirGrid').innerHTML = dirs.map(([t, i, c], n) => `<div class="dir ${c || ''} reveal d${n % 4}"><span class="di"><img src="${DI + i}.png" alt="" loading="lazy" width="34" height="34"></span><b><a href="#">${t}</a></b></div>`).join('');

  /* ---------------- Google trust stars ---------------- */
  const starWrap = $('#stars'); let rating = store.get('mi-rating', 0);
  starWrap.innerHTML = [1, 2, 3, 4, 5].map(n => `<button role="radio" aria-checked="false" aria-label="${n} star${n > 1 ? 's' : ''}" data-n="${n}">${icon('i-star', 'ico fill')}</button>`).join('');
  const paintStars = (n) => $$('button', starWrap).forEach(b => b.classList.toggle('lit', +b.dataset.n <= n));
  const setRating = (n) => {
    rating = n; store.set('mi-rating', n); paintStars(n);
    $$('button', starWrap).forEach(b => b.setAttribute('aria-checked', +b.dataset.n === n));
    $('#starMsg').textContent = n >= 4 ? 'Thank you! Would you share that on Google? It helps others find reliable health info.' : 'Thanks — tell us how we can do better via Feedback.';
    if (n >= 4) $('#gReview').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], 600);
  };
  $$('button', starWrap).forEach(b => { b.onmouseenter = () => paintStars(+b.dataset.n); b.onclick = () => setRating(+b.dataset.n); });
  starWrap.onmouseleave = () => paintStars(rating);
  paintStars(rating);
  $('#gPrefer').onclick = () => toast('Opening Google preferred sources…');

  /* ---------------- Poll ---------------- */
  const pollOpts = ['Wearable Pump', 'Double Electric', 'Manual Pump', 'Still Deciding'];
  let votes = store.get('mi-poll', { counts: [412, 538, 197, 263], mine: null });
  function renderPoll() {
    const total = votes.counts.reduce((a, b) => a + b, 0);
    $('#pollOpts').innerHTML = pollOpts.map((o, i) => {
      const pc = Math.round(votes.counts[i] / total * 100);
      return `<button class="poll-opt ${votes.mine === i ? 'mine' : ''}" data-v="${i}" ${votes.mine !== null ? 'disabled' : ''}><i style="width:${votes.mine !== null ? pc : 0}%"></i><span>${votes.mine === i ? '✓ ' : ''}${o}</span>${votes.mine !== null ? `<span class="pc">${pc}%</span>` : ''}</button>`;
    }).join('');
    $('#pollNote').textContent = votes.mine !== null ? `${total.toLocaleString()} votes · thanks for voting!` : 'Tap an option to vote. Your vote is anonymous.';
    $$('[data-v]').forEach(b => b.onclick = () => { votes.mine = +b.dataset.v; votes.counts[votes.mine]++; store.set('mi-poll', votes); renderPoll(); });
  }
  renderPoll();

  /* ---------------- Wellness wheel ---------------- */
  const wheelItems = [
    ['Drink 8 glasses', 'Keep a bottle on your desk and refill it 3 times today.', '#2c5aa0'],
    ['10-min walk', 'Walk after lunch — it lowers the post-meal sugar spike.', '#e69f00'],
    ['Digital sunset', 'No screens for 30 minutes before bed tonight.', '#6b3fa0'],
    ['Rainbow plate', 'Eat 3 different coloured vegetables today.', '#187681'],
    ['Stretch break', 'Neck rolls and shoulder shrugs, 2 minutes every 2 hours.', '#c8102e'],
    ['Box breathing', '4-4-4-4 breathing, three rounds, whenever stress rises.', '#56b4e9'],
    ['Call a friend', 'Social connection is as good for the heart as exercise.', '#d17aa5'],
    ['Skip sugar', 'No added sugar in tea or coffee today. You can do it!', '#031c40']
  ];
  const W = $('#wheel'), N = wheelItems.length, R = 100;
  let svg = '';
  wheelItems.forEach(([t, , c], i) => {
    const a0 = (i / N) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / N) * 2 * Math.PI - Math.PI / 2;
    const x0 = R + R * Math.cos(a0), y0 = R + R * Math.sin(a0), x1 = R + R * Math.cos(a1), y1 = R + R * Math.sin(a1);
    const mid = (a0 + a1) / 2, tx = R + 62 * Math.cos(mid), ty = R + 62 * Math.sin(mid), rot = mid * 180 / Math.PI;
    svg += `<path d="M${R} ${R} L${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1} Z" fill="${c}" stroke="#fff" stroke-width="1.5"/>`;
    svg += `<text x="${tx}" y="${ty}" transform="rotate(${rot} ${tx} ${ty})" fill="#fff" font-size="8.5" font-weight="700" text-anchor="middle" dominant-baseline="middle" font-family="Atkinson Hyperlegible, sans-serif">${t}</text>`;
  });
  W.innerHTML = svg;
  let wheelRot = 0, spinning = false;
  const streakDays = store.get('mi-streak', []);
  const today = new Date().toDateString();
  function renderStreak() { $('#streak').innerHTML = Array.from({ length: 7 }, (_, i) => `<i class="${i < streakDays.length ? 'on' : ''}">${'MTWTFSS'[i]}</i>`).join('') + `<small style="align-self:center;margin-left:.4rem;color:var(--muted)">${streakDays.length}/7 day streak</small>`; }
  renderStreak();
  $('#spinBtn').onclick = () => {
    if (spinning) return; spinning = true;
    const pick = Math.floor(Math.random() * N);
    const segCenter = (pick + .5) * (360 / N);
    wheelRot += 360 * 5 + (360 - segCenter - (wheelRot % 360));
    W.style.transform = `rotate(${wheelRot}deg)`;
    const done = () => {
      spinning = false; const [t, d, c] = wheelItems[pick];
      $('#wheelResult').innerHTML = `<span class="tag" style="background:${c};color:#fff">Today's challenge</span><h3 style="margin-top:.5rem">${t}</h3><p style="color:var(--muted);margin-top:.3rem">${d}</p><button class="btn btn-primary btn-sm" id="acceptCh" style="margin-top:.8rem">${icon('i-check')} I'll do it</button>`;
      $('#acceptCh').onclick = () => { if (!streakDays.includes(today)) { streakDays.push(today); if (streakDays.length > 7) streakDays.shift(); store.set('mi-streak', streakDays); } renderStreak(); toast('Challenge accepted — streak updated!'); };
    };
    motionOK() ? setTimeout(done, 5100) : done();
  };

  /* ---------------- Share ---------------- */
  function shareNative(text) {
    const url = location.href, title = text || document.title;
    if (navigator.share) navigator.share({ title, text: title, url }).catch(() => {});
    else copyLink();
  }
  function copyLink() {
    (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).then(() => toast('Link copied')).catch(() => toast('Copy the link from the address bar'));
  }
  $$('[data-share]').forEach(a => a.addEventListener('click', (e) => {
    e.preventDefault();
    const u = encodeURIComponent(location.href), t = encodeURIComponent(document.title);
    const map = {
      whatsapp: `https://wa.me/?text=${t}%20${u}`, facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
      x: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
      pinterest: `https://pinterest.com/pin/create/button/?url=${u}&description=${t}`
    };
    const k = a.dataset.share;
    if (k === 'copy') return copyLink();
    if (k === 'print') return print();
    window.open(map[k], '_blank', 'noopener,width=620,height=560');
  }));

  /* ---------------- Search: suggestions, keyboard, voice ---------------- */
  const searchIndex = [
    ...Object.values(azTopics).flat().map(t => ({ t, k: 'Condition', i: 'i-steth' })),
    ...['Paracetamol', 'Metformin', 'Amlodipine', 'Atorvastatin', 'Azithromycin', 'Pantoprazole', 'Cetirizine', 'Insulin Glargine'].map(t => ({ t, k: 'Drug', i: 'i-pill' })),
    ...['BMI Calculator', 'Biological Age Test', 'Conception Date Calculator', 'Dengue Symptom Checker', 'Due Date Calculator', 'Calorie Calculator'].map(t => ({ t, k: 'Tool', i: 'i-calc' })),
    ...['Cardiologist', 'Dermatologist', 'Paediatrician', 'Gynaecologist', 'Psychiatrist'].map(t => ({ t, k: 'Doctor', i: 'i-user' }))
  ];
  const q = $('#q'), sg = $('#suggest');
  let recent = store.get('mi-recent', ['Dengue', 'BMI Calculator', 'Metformin']), sel = -1;
  const hl = (t, s) => s ? t.replace(new RegExp(`(${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig'), '<mark>$1</mark>') : t;
  function renderSuggest() {
    const v = q.value.trim().toLowerCase(); sel = -1;
    let html = '';
    if (!v) {
      html = `<h6>Recent searches</h6>` + recent.map(r => `<div role="option" aria-selected="false" data-val="${r}">${icon('i-refresh')}${r}</div>`).join('') +
        `<h6>Trending</h6>` + ['Dengue warning signs', 'Diabetes diet', 'Biological Age Test', 'Thyroid symptoms'].map(r => `<div role="option" aria-selected="false" data-val="${r}">${icon('i-activity')}${r}<small>Trending</small></div>`).join('');
    } else {
      const res = searchIndex.filter(x => x.t.toLowerCase().includes(v)).slice(0, 8);
      html = res.length ? res.map(x => `<div role="option" aria-selected="false" data-val="${x.t}">${icon(x.i)}<span>${hl(x.t, v)}</span><small>${x.k}</small></div>`).join('')
        : `<div role="option" aria-selected="false" data-val="${q.value}">${icon('i-sparkle')}<span>Ask Medi about “${q.value}”</span><small>AI answer</small></div>`;
    }
    sg.innerHTML = html; sg.classList.add('open'); q.setAttribute('aria-expanded', 'true');
    $$('[role="option"]', sg).forEach(o => o.onmousedown = (e) => { e.preventDefault(); doSearch(o.dataset.val); });
  }
  function doSearch(v) {
    if (!v) return; q.value = v; sg.classList.remove('open'); q.setAttribute('aria-expanded', 'false');
    recent = [v, ...recent.filter(r => r !== v)].slice(0, 5); store.set('mi-recent', recent);
    toast(`Searching for “${v}”…`);
  }
  q.addEventListener('focus', renderSuggest);
  q.addEventListener('input', renderSuggest);
  q.addEventListener('blur', () => setTimeout(() => { sg.classList.remove('open'); q.setAttribute('aria-expanded', 'false'); }, 120));
  q.addEventListener('keydown', (e) => {
    const opts = $$('[role="option"]', sg); if (!opts.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length;
      opts.forEach((o, i) => o.setAttribute('aria-selected', i === sel)); opts[sel].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && sel > -1) { e.preventDefault(); doSearch(opts[sel].dataset.val); }
    else if (e.key === 'Escape') { sg.classList.remove('open'); }
  });
  $('#searchForm').onsubmit = (e) => { e.preventDefault(); doSearch(q.value.trim()); };
  $$('.search-scope .chip').forEach(c => c.onclick = () => { $$('.search-scope .chip').forEach(x => { x.classList.toggle('on', x === c); x.setAttribute('aria-pressed', x === c); }); q.placeholder = c.textContent === 'All' ? 'Search conditions, drugs, symptoms, doctors…' : `Search ${c.textContent.toLowerCase()}…`; q.focus(); });
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  $('#voiceBtn').onclick = () => {
    if (!SR) return toast('Voice search is not supported in this browser');
    const r = new SR(); r.lang = 'en-IN'; r.onresult = (e) => { q.value = e.results[0][0].transcript; renderSuggest(); }; r.start(); toast('Listening… speak now');
  };
  const focusSearch = () => { $('.hero').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => q.focus({ preventScroll: true }), 350); };
  $$('[data-open="search"]').forEach(b => b.onclick = focusSearch);
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); focusSearch(); }
    if (e.key === 'Escape') { closeDrawers(); closeModal(); if (chatOpen) toggleChat(false); }
  });

  /* ---------------- Drawers (a11y, saved, mobile nav) ---------------- */
  let lastFocus;
  function openDrawer(id) {
    closeDrawers(true); lastFocus = document.activeElement;
    const d = $('#' + id); d.classList.add('open'); d.setAttribute('aria-hidden', 'false'); $('#backdrop').classList.add('open');
    setTimeout(() => (d.querySelector('[data-close]') || d).focus(), 50);
  }
  function closeDrawers(silent) {
    $$('.drawer.open').forEach(d => { d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); });
    $('#backdrop').classList.remove('open');
    if (!silent && lastFocus) lastFocus.focus();
  }
  $('#backdrop').onclick = () => closeDrawers();
  $$('.drawer [data-close]').forEach(b => b.onclick = () => closeDrawers());
  $('#a11yBtn').onclick = () => openDrawer('a11yDrawer');
  $('#footA11y').onclick = () => openDrawer('a11yDrawer');
  $('#savedBtn').onclick = () => openDrawer('savedDrawer');
  $('#bbSaved').onclick = () => openDrawer('savedDrawer');
  $('#burger').onclick = () => openDrawer('navDrawer');
  $$('#navDrawer a').forEach(a => a.addEventListener('click', () => closeDrawers(true)));

  /* ---------------- Display preferences ---------------- */
  let prefs = store.get('mi-prefs', {});
  function applyPrefs() {
    ['theme', 'size', 'easy', 'motion'].forEach(k => { if (prefs[k]) root.dataset[k] = prefs[k]; else delete root.dataset[k]; });
    const th = prefs.theme || 'auto';
    $$('[data-theme-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.themeSet === th));
    $$('[data-size-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.sizeSet === (prefs.size || '')));
    $('#easySw').setAttribute('aria-checked', prefs.easy === 'on');
    $('#motionSw').setAttribute('aria-checked', prefs.motion === 'off');
    store.set('mi-prefs', prefs);
    const tabs = $('#newsTabs'); const t = tabs && $('[aria-selected="true"]', tabs); const p = tabs && $('.pill', tabs);
    if (t && p) setTimeout(() => { p.style.left = t.offsetLeft + 'px'; p.style.width = t.offsetWidth + 'px'; }, 60);
  }
  $$('[data-theme-set]').forEach(b => b.onclick = () => { prefs.theme = b.dataset.themeSet === 'auto' ? '' : b.dataset.themeSet; applyPrefs(); });
  $$('[data-size-set]').forEach(b => b.onclick = () => { prefs.size = b.dataset.sizeSet; applyPrefs(); });
  $('#easySw').onclick = () => { prefs.easy = prefs.easy === 'on' ? '' : 'on'; applyPrefs(); };
  $('#motionSw').onclick = () => { prefs.motion = prefs.motion === 'off' ? '' : 'off'; applyPrefs(); schedule(); };
  $('#resetPrefs').onclick = () => { prefs = {}; applyPrefs(); toast('Display reset'); };
  $('#readAloud').onclick = () => {
    if (!('speechSynthesis' in window)) return toast('Read aloud is not supported here');
    if (speechSynthesis.speaking) { speechSynthesis.cancel(); $('#readAloud').textContent = 'Play'; return; }
    const txt = [$('.hero h1').textContent, $('.hero .lede').textContent, ...$$('.slide.active h2, .slide.active p').map(e => e.textContent)].join('. ');
    const u = new SpeechSynthesisUtterance(txt); u.rate = .95; u.onend = () => $('#readAloud').textContent = 'Play';
    speechSynthesis.speak(u); $('#readAloud').textContent = 'Stop';
  };
  applyPrefs();

  /* ---------------- Header scroll state, progress, share rail, to-top ---------------- */
  const head = $('#siteHead');
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    head.classList.toggle('scrolled', y > 10);
    $('#progress').style.width = (y / h * 100) + '%';
    $('#toTop').classList.toggle('show', y > 900);
    $('#shareRail').classList.toggle('hide', y > h - 420);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $('#toTop').onclick = () => scrollTo({ top: 0, behavior: motionOK() ? 'smooth' : 'auto' });

  /* ---------------- Scroll reveal ---------------- */
  const io = new IntersectionObserver((ents) => ents.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  $$('.reveal, .spark').forEach(el => io.observe(el));

  /* =========================================================
     ASK MEDI — RAG chatbot (client-side demo)
     Retrieval: BM25-style scoring over reviewed passages.
     Generation: grounded template — every answer cites its
     sources. Swap `retrieve()`/`generate()` for your backend
     (e.g. POST /api/ask → vector search + LLM) in production.
     ========================================================= */
  const KB = [
    { id: 'dengue', title: 'Dengue Fever – Symptoms & Warning Signs', url: '#', text: 'Dengue causes sudden high fever, severe headache, pain behind the eyes, joint and muscle pain, rash and nausea. Warning signs that need urgent care: severe stomach pain, persistent vomiting, bleeding gums or nose, blood in vomit or stool, restlessness, and rapid breathing. Drink plenty of fluids and use paracetamol for fever; avoid ibuprofen and aspirin as they raise bleeding risk.' },
    { id: 'diabetes', title: 'Type 2 Diabetes – Overview', url: '#', text: 'Type 2 diabetes is when the body does not use insulin well, so blood sugar rises. Common symptoms include frequent urination, thirst, tiredness, blurred vision and slow-healing wounds. A fasting sugar of 126 mg/dL or higher, or HbA1c of 6.5% or more, suggests diabetes. Diet, 150 minutes of weekly activity, weight loss and medicines like metformin help control it.' },
    { id: 'bp', title: 'High Blood Pressure (Hypertension)', url: '#', text: 'High blood pressure is a reading of 140/90 mmHg or more on repeated checks. It often has no symptoms. Reduce salt to under 5 g a day, stay active, limit alcohol, quit smoking, manage stress and take prescribed medicines regularly. Check BP at least once a year after age 30.' },
    { id: 'cold', title: 'Common Cold & Fever – Home Care', url: '#', text: 'Most colds are viral and get better in 7 to 10 days. Rest, warm fluids, steam inhalation and saline nasal drops ease symptoms. Antibiotics do not help viral colds. See a doctor if fever is above 103°F, lasts more than 3 days, or if there is breathlessness, chest pain or confusion.' },
    { id: 'thyroid', title: 'Hypothyroidism – Symptoms', url: '#', text: 'An underactive thyroid can cause tiredness, weight gain, feeling cold, dry skin, hair thinning, constipation and low mood. A TSH blood test diagnoses it. It is usually treated with a daily levothyroxine tablet taken on an empty stomach.' },
    { id: 'sleep', title: 'Sleep – How Much Do You Need?', url: '#', text: 'Adults need 7 to 9 hours of sleep. Keep a fixed wake time, get morning light, avoid caffeine after 2 pm, and keep screens away for 30 minutes before bed. A 20-minute nap in the early afternoon boosts alertness without grogginess.' },
    { id: 'bmi', title: 'BMI – What Your Number Means', url: '#tools', text: 'Body Mass Index is weight in kilograms divided by height in metres squared. For most adults, 18.5 to 24.9 is healthy, 25 to 29.9 is overweight and 30 or more is obese. For South Asians, risk rises from a BMI of 23. Use the BMI calculator in our tools section.' },
    { id: 'heart', title: 'Heart Attack – Warning Signs', url: '#', text: 'Heart attack signs include chest pain or pressure, pain spreading to the arm, jaw or back, breathlessness, sweating, nausea and light-headedness. Women may have nausea and jaw or back pain without strong chest pain. Call emergency services (112) immediately and chew an aspirin if not allergic.' },
    { id: 'coffee', title: 'Morning Coffee: How It Affects Your Body', url: '#', text: 'Up to 400 mg of caffeine a day, about 3 to 4 cups of brewed coffee, is safe for most healthy adults. Coffee can improve alertness and may lower the risk of type 2 diabetes. Too much can cause anxiety, palpitations and poor sleep. Pregnant women should limit caffeine to 200 mg a day.' },
    { id: 'ferritin', title: 'Low Ferritin, Hair Loss & Bloating', url: '#', text: 'Ferritin shows how much iron the body has stored. Low ferritin can cause hair shedding, tiredness, breathlessness and pale skin even before anaemia appears. Iron-rich foods include greens, lentils, jaggery, dates and meat; vitamin C improves absorption. Ask your doctor before starting iron tablets.' }
  ];
  const STOP = new Set('a an the is are was of to in on for and or with my i me what how do does can should it its be about at this that have has when why which who your you'.split(' '));
  const tok = (s) => s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(w => w && !STOP.has(w)).map(w => w.replace(/(ing|es|s)$/, ''));
  const docs = KB.map(d => ({ ...d, toks: tok(d.title + ' ' + d.title + ' ' + d.text) }));
  const avgdl = docs.reduce((a, d) => a + d.toks.length, 0) / docs.length;
  const df = {}; docs.forEach(d => new Set(d.toks).forEach(t => df[t] = (df[t] || 0) + 1));
  function retrieve(query, k = 2) {
    const qt = tok(query);
    return docs.map(d => {
      let s = 0; qt.forEach(t => { const f = d.toks.filter(x => x === t).length; if (!f) return; const idf = Math.log(1 + (docs.length - df[t] + .5) / (df[t] + .5)); s += idf * (f * 2.2) / (f + 1.2 * (1 - .75 + .75 * d.toks.length / avgdl)); });
      return { d, s };
    }).filter(x => x.s > .4).sort((a, b) => b.s - a.s).slice(0, k)
      .filter((x, i, arr) => i === 0 || x.s >= arr[0].s * .6); // drop weak secondary sources
  }
  function generate(query, hits) {
    if (/chest pain|can't breathe|cannot breathe|unconscious|suicid|stroke|severe bleeding/i.test(query))
      return { html: `<b>This could be an emergency.</b> Please call <b>112</b> (or your local emergency number) now, or go to the nearest hospital. Don't wait for symptoms to pass.`, srcs: hits.slice(0, 1), conf: 'Safety response' };
    if (!hits.length)
      return { html: `I couldn't find a reviewed Medindia article that answers that confidently. Try rephrasing, search our Health A–Z, or <a href="#consult" style="text-decoration:underline">consult a doctor online</a>.`, srcs: [], conf: 'No match' };
    const qt = new Set(tok(query));
    const sentences = hits.flatMap(h => h.d.text.split(/(?<=\.)\s+/).map(s => ({ s, sc: tok(s).filter(t => qt.has(t)).length, h })));
    const top = sentences.sort((a, b) => b.sc - a.sc).slice(0, 3).sort((a, b) => hits.indexOf(a.h) - hits.indexOf(b.h));
    const body = top.map(x => x.s).join(' ');
    return { html: `${body}<br><br><span style="color:var(--muted);font-size:.85rem">This is general information. For advice about your situation, please talk to a doctor.</span>`, srcs: hits, conf: hits[0].s > 3 ? 'High match' : 'Partial match' };
  }
  const log = $('#chatLog');
  const addMsg = (html, who) => { const m = document.createElement('div'); m.className = 'msg ' + who; m.innerHTML = html; log.appendChild(m); log.scrollTop = log.scrollHeight; return m; };
  function greet() {
    log.innerHTML = '';
    addMsg(`Hi, I'm <b>Medi</b> 👋 I answer from Medindia's medically reviewed library and always show my sources.<br><br>What would you like to know?`, 'bot');
  }
  const sugg = ['Dengue warning signs', 'Normal blood pressure?', 'Is coffee bad for me?', 'Why is my hair falling?', 'How much sleep do I need?'];
  $('#chatSugg').innerHTML = sugg.map(s => `<button type="button">${s}</button>`).join('');
  $$('#chatSugg button').forEach(b => b.onclick = () => ask(b.textContent));
  function ask(text) {
    if (!text.trim()) return;
    addMsg(text.replace(/</g, '&lt;'), 'me'); $('#chatIn').value = '';
    const typing = addMsg('<span class="typing"><i></i><i></i><i></i></span>', 'bot'); typing.style.padding = '0';
    setTimeout(() => {
      typing.remove();
      const hits = retrieve(text), r = generate(text, hits);
      const srcs = r.srcs.length ? `<div class="srcs"><b>Sources</b>${r.srcs.map((h, i) => `<a href="${h.d.url}">${icon('i-book')}[${i + 1}] ${h.d.title}</a>`).join('')}</div>` : '';
      addMsg(`${r.html}${srcs}<div class="conf">${icon('i-shield')} ${r.conf} · Medically reviewed content</div>`, 'bot');
    }, 700 + Math.random() * 500);
  }
  $('#chatForm').onsubmit = (e) => { e.preventDefault(); ask($('#chatIn').value); };
  let chatOpen = false;
  function toggleChat(force) {
    chatOpen = force ?? !chatOpen;
    $('#chat').classList.toggle('open', chatOpen); $('#chatFab').setAttribute('aria-expanded', chatOpen);
    if (chatOpen) { if (!log.children.length) greet(); setTimeout(() => $('#chatIn').focus(), 200); }
  }
  $('#chatFab').onclick = () => toggleChat();
  $('#bbChat').onclick = () => toggleChat(true);
  $('#chatClose').onclick = () => toggleChat(false);
  $('#chatReset').onclick = greet;

  /* =========================================================
     CATCH THE RUNNING HEART → health tip + subscribe
     ========================================================= */
  const runner = $('#runner');
  let runAnim, runStart, caughtCount = store.get('mi-caught', 0);
  function runHeart() {
    if (!motionOK() || $('#tipModal').classList.contains('open') || chatOpen || $('#tourMask').classList.contains('on')) { setTimeout(runHeart, 15000); return; }
    const ltr = Math.random() > .4, w = innerWidth;
    runner.classList.add('go'); runner.classList.toggle('flip', !ltr);
    runner.style.bottom = (innerWidth < 720 ? 150 : 90 + Math.random() * 160) + 'px';
    runStart = performance.now();
    const dur = Math.max(6500, w * 7);
    runAnim = runner.animate([
      { transform: `translateX(${ltr ? 0 : w + 140}px)` },
      { transform: `translateX(${ltr ? w * .45 : w * .55}px) translateY(-26px)`, offset: .45 },
      { transform: `translateX(${ltr ? w * .5 : w * .5}px)`, offset: .52 },
      { transform: `translateX(${ltr ? w + 140 : 0}px)` }
    ], { duration: dur, easing: 'linear' });
    runAnim.onfinish = () => { runner.classList.remove('go'); setTimeout(runHeart, 35000); };
  }
  function openTip(caught) {
    const running = runAnim && runAnim.playState === 'running';
    const secs = running ? ((performance.now() - runStart) / 1000).toFixed(1) : null;
    if (runAnim) { runAnim.cancel(); runner.classList.remove('go'); }
    if (caught) { caughtCount++; store.set('mi-caught', caughtCount); }
    $('#caughtTime').textContent = caught ? `${secs ? `You caught it in ${secs}s!` : 'You caught it!'} · ${caughtCount} caught so far` : "Today's tip";
    $('#tipText').textContent = healthTips[Math.floor(Math.random() * healthTips.length)];
    const m = $('#tipModal'); lastFocus = document.activeElement; m.classList.add('open'); m.setAttribute('aria-hidden', 'false');
    if (motionOK()) {
      const cf = $('#confetti'); cf.innerHTML = '';
      const colors = ['#c8102e', '#ffcc00', '#2c5aa0', '#187681', '#4169e1', '#a1b9ed'];
      for (let i = 0; i < 40; i++) { const p = document.createElement('i'); p.style.left = Math.random() * 100 + '%'; p.style.background = colors[i % colors.length]; p.style.animationDelay = Math.random() * .5 + 's'; p.style.transform = `rotate(${Math.random() * 360}deg)`; cf.appendChild(p); }
    }
    setTimeout(() => $('#subEmail').focus(), 300);
    setTimeout(runHeart, 60000);
  }
  function closeModal() { const m = $('#tipModal'); if (!m.classList.contains('open')) return; m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); lastFocus && lastFocus.focus(); }
  runner.onclick = () => openTip(true);
  $('#footHeart').onclick = () => openTip(false);
  $$('#tipModal [data-close]').forEach(b => b.onclick = closeModal);
  $('#subForm').onsubmit = (e) => { e.preventDefault(); closeModal(); toast('Subscribed! Your first tip arrives this week.'); };
  setTimeout(runHeart, 9000);

  /* =========================================================
     WEB TOUR — spotlight coach-marks
     ========================================================= */
  const steps = [
    { sel: '[data-tour="search"]', t: 'Search everything', d: 'Conditions, drugs, doctors and tools in one box. Press “/” anytime, or tap the mic to speak.' },
    { sel: '[data-tour="feature"]', t: 'Top stories', d: 'Swipe or use the arrows. Tap the heart to save a story, or share it in one tap.' },
    { sel: '[data-tour="tabs"]', t: 'News, reports, quiz & tips', d: 'Switch between the latest news, health reports, articles, a daily quiz and tips.' },
    { sel: '[data-tour="tools"]', t: 'Calculators & tools', d: 'Check your BMI, water needs or heart-rate zone right here — no sign-up.' },
    { sel: '[data-tour="wheel"]', t: 'Wellness wheel', d: 'Spin daily for a small healthy challenge and build a 7-day streak.' },
    { sel: '#a11yBtn', t: 'Make it comfortable', d: 'Dark mode, colour-blind safe colours, high contrast, bigger text and Easy reading for older eyes.' },
    { sel: '[data-tour="chat"]', t: 'Ask Medi', d: 'Our assistant answers from medically reviewed Medindia articles — and shows its sources.' },
    { sel: '#runner', t: 'Catch the heart!', d: 'Every so often a little heart runs across the screen. Catch it for a health tip.', heart: true }
  ];
  let si = 0;
  const mask = $('#tourMask'), hole = $('#tourHole'), pop = $('#tourPop');
  function placeStep() {
    const s = steps[si]; let el = $(s.sel);
    if (s.heart) { runner.classList.add('go'); runner.style.bottom = '120px'; runner.style.transform = `translateX(${innerWidth / 2 + 77}px)`; el = runner; }
    if (!el || !el.offsetParent && !s.heart) { el = $('#siteHead'); }
    el.scrollIntoView({ block: 'center', behavior: 'auto' });
    requestAnimationFrame(() => {
      const r = el.getBoundingClientRect(), pad = 8;
      Object.assign(hole.style, { top: r.top - pad + 'px', left: r.left - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
      const pw = Math.min(340, innerWidth - 32), ph = pop.offsetHeight || 200;
      let top = r.bottom + 18; if (top + ph > innerHeight - 10) top = Math.max(10, r.top - ph - 18);
      let left = Math.min(Math.max(16, r.left + r.width / 2 - pw / 2), innerWidth - pw - 16);
      Object.assign(pop.style, { top: top + 'px', left: left + 'px' });
    });
    $('#tourStep').textContent = `Step ${si + 1} of ${steps.length}`;
    $('#tourTitle').textContent = s.t; $('#tourText').textContent = s.d;
    $('#tourDots').innerHTML = steps.map((_, i) => `<i class="${i === si ? 'on' : ''}"></i>`).join('');
    $('#tourPrev').style.visibility = si ? 'visible' : 'hidden';
    $('#tourNext').textContent = si === steps.length - 1 ? 'Finish' : 'Next';
    $('#tourNext').focus();
  }
  function startTour() {
    $('#tourInvite').classList.remove('show'); toggleChat(false); closeDrawers(true);
    si = 0; mask.classList.add('on'); placeStep(); store.set('mi-toured', true);
  }
  function endTour() { mask.classList.remove('on'); runner.classList.remove('go'); runner.style.transform = ''; toast('You are all set — enjoy the new Medindia'); }
  $('#tourNext').onclick = () => { if (steps[si].heart) { runner.classList.remove('go'); runner.style.transform = ''; } si < steps.length - 1 ? (si++, placeStep()) : endTour(); };
  $('#tourPrev').onclick = () => { if (steps[si].heart) { runner.classList.remove('go'); runner.style.transform = ''; } si = Math.max(0, si - 1); placeStep(); };
  $('#tourSkip').onclick = endTour;
  $('#tourStart').onclick = startTour; $('#footTour').onclick = startTour;
  $('#tourLater').onclick = () => { $('#tourInvite').classList.remove('show'); store.set('mi-toured', true); };
  addEventListener('resize', () => mask.classList.contains('on') && placeStep());
  mask.addEventListener('keydown', (e) => { if (e.key === 'Escape') endTour(); if (e.key === 'ArrowRight') $('#tourNext').click(); if (e.key === 'ArrowLeft') $('#tourPrev').click(); });
  if (!store.get('mi-toured', false)) setTimeout(() => { if (!store.get('mi-toured', false) && !mask.classList.contains('on')) $('#tourInvite').classList.add('show'); }, 2500);

  /* ---------------- Most-used tools (hero; first thing on phones) ---------------- */
  const quickTools = [
    ['BMI Calculator', 'i-scale', 'brand', '#tools'], ['Symptom Checker', 'i-thermo', 'accent', '#'],
    ['Find a Doctor', 'i-steth', 'leaf', '#directories'], ['Drug Info', 'i-pill', 'plum', '#'],
    ['Consult Online', 'i-video', 'brand', '#consult'], ['Due Date', 'i-baby', 'sun', '#'],
    ['Dengue Check', 'i-bug', 'accent', '#'], ['Ask Medi', 'i-sparkle', 'leaf', 'chat']
  ];
  $('#quickGrid').innerHTML = quickTools.map(([t, i, c, h]) => `<a class="qt" href="${h === 'chat' ? '#' : h}"${h === 'chat' ? ' data-chat' : ''}><span class="qi" style="background:var(--${c}-soft);color:var(--${c === 'sun' ? 'ink' : c})">${icon(i)}</span>${t}</a>`).join('');
  $('[data-chat]').addEventListener('click', (e) => { e.preventDefault(); toggleChat(true); });

  /* ---------------- Ghost photography (faded, slowly changing real photos) ---------------- */
  const ghostSets = {
    diet: ['go-green-eat-better-nature-healthy-eating.jpg', 'lemon-blueberries-oranges-fruit-nutrition-comparison.jpg', 'chai-biscuits-breakfast-daily-health-effects.jpg', 'how-much-cheese-is-safe-to-eat.jpg'],
    care: ['how-old-is-your-body-age-fitness-tests.jpg', 'daytime-nap-brain-health-benefits.jpg', 'go-green-eat-better-nature-healthy-eating.jpg'],
    people: ['diwali-family-love-togetherness-festival.jpg', 'how-old-is-your-body-age-fitness-tests.jpg', 'working-12-hours-a-day-brain-health-effects.jpg']
  };
  $$('.ghost').forEach((g, gi) => {
    const set = ghostSets[g.dataset.ghost] || ghostSets.diet;
    g.innerHTML = set.map(f => `<img src="${WS + f}" alt="" loading="lazy" decoding="async">`).join('');
    const imgs = $$('img', g); let k = gi % imgs.length; imgs[k].classList.add('on');
    if (motionOK()) setInterval(() => { imgs[k].classList.remove('on'); k = (k + 1) % imgs.length; imgs[k].classList.add('on'); }, 7000 + gi * 900);
  });

  /* ---------------- Calculator actions ---------------- */
  $('#calcShare').onclick = () => shareNative(`My result on Medindia's ${$('[data-calc].on').textContent} calculator: ${$('#gVal').textContent}`);
  $('#calcAsk').onclick = () => { toggleChat(true); setTimeout(() => ask($('[data-calc].on').textContent === 'BMI' ? `What does a BMI of ${$('#gVal').textContent} mean?` : 'How much water should I drink?'), 350); };

  /* ---------------- Reviews (PLACEHOLDER copy — replace with verified feedback) ---------------- */
  const reviews = [
    ['doctor', 'Dr. A. R.', 'General Physician · Chennai', 'I send patients to the condition guides after a consultation. They are clear, accurate and in plain language.'],
    ['patient', 'Meena', 'Type 2 diabetes · Pune', 'The diet pages and HbA1c explainer finally made my reports make sense. I check the sugar tracker every week.'],
    ['reader', 'Karthik', 'Reader · Bengaluru', 'The drug interaction pages are the first place I look before taking anything new. Simple and quick.'],
    ['doctor', 'Dr. S. K.', 'Paediatrician · Delhi', 'The vaccination and growth calculators save time in clinic. Parents arrive with better questions.'],
    ['patient', 'Joseph', 'CKD stage 3 · Kochi', 'The kidney diet guide helped me plan meals without feeling lost. My dietician approved most of it.'],
    ['reader', 'Ananya', 'Student · Hyderabad', 'Medical mnemonics and the quizzes got me through my exams. The web stories are fun on the bus.'],
    ['patient', 'Lakshmi', 'Caregiver · Coimbatore', 'Elder care articles helped me make my mother’s home safer after her fall. Large text mode is a blessing.'],
    ['doctor', 'Dr. P. M.', 'Cardiologist · Mumbai', 'Good, sensible heart health content with clear warnings about when to see a doctor.']
  ];
  const avColors = { doctor: 'var(--brand)', patient: 'var(--leaf)', reader: 'var(--accent)' };
  const roleTag = { doctor: '<span class="tag role">Doctor</span>', patient: '<span class="tag leaf role">Patient</span>', reader: '<span class="tag coral role">Reader</span>' };
  const revCard = ([r, n, m, q], dup) => `<article class="rev" data-rf="${r}"${dup ? ' aria-hidden="true"' : ''}><div class="rev-top"><span class="rev-av" style="background:${avColors[r]}">${n.replace('Dr. ', '').split(/[ .]/).filter(Boolean).map(x => x[0]).join('').slice(0, 2)}</span><span><b>${n}</b><small>${m}</small></span>${roleTag[r]}</div><span class="rs" aria-label="5 out of 5">${icon('i-star', 'ico fill').repeat(5)}</span><q>${q}</q></article>`;
  const rowA = reviews.slice(0, 4), rowB = reviews.slice(4);
  $('#revRails').innerHTML = [rowA, rowB].map((row, k) => `<div class="rev-row${k ? ' rev-back' : ''}">${row.map(x => revCard(x)).join('')}${row.map(x => revCard(x, true)).join('')}</div>`).join('');
  $$('[data-rf]').forEach(b => { if (b.tagName !== 'BUTTON') return; b.onclick = () => {
    $$('.rev-filter .chip').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    $$('.rev').forEach(c => c.hidden = b.dataset.rf !== 'all' && c.dataset.rf !== b.dataset.rf);
  }; });

  updateSavedUI();
  // shared helpers for app-extra.js
  window.MI = { $, $$, icon, store, toast, pic, motif, favBtn, shareBtn, shareNative, motionOK, toggleChat: (v) => toggleChat(v), ask: (q) => ask(q), openStory, runHeart, feeds, stories, WS, MI, IMG, healthTips, openDrawer, updateSavedUI, getSaved: () => saved, setSaved: (s) => { saved = s; store.set('mi-saved', saved); updateSavedUI(); } };
  document.dispatchEvent(new Event('mi:ready'));
})();
