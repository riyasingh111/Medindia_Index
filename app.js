/* =========================================================
   Medindia homepage — v90 interactions (vanilla JS, no deps)
   ========================================================= */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  // calm start: moving rows and background stay still while the page loads, and start on the
  // visitor's first scroll, tap or key press (or 4 s after load), so the page is usable sooner
  // run after the page has fully loaded, even if that already happened (this script can arrive late)
  const onLoad = fn => document.readyState === 'complete' ? setTimeout(fn, 0) : addEventListener('load', fn);
  root.classList.add('calm');
  const wake = () => { if (!root.classList.contains('calm')) return; root.classList.remove('calm'); ['scroll', 'pointerdown', 'keydown', 'touchstart'].forEach(ev => removeEventListener(ev, wake)); };
  ['scroll', 'pointerdown', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, wake, { passive: true }));
  onLoad(() => setTimeout(wake, 4000));
  const ico = (id) => `<svg class="ico"><use href="#${id}"/></svg>`;
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mqMobile = matchMedia('(max-width:960px)');
  const isMobile = () => mqMobile.matches;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  let toastT;
  const toast = (m) => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); };
  /* every content image is rendered at 250 × 300 */
  const img = (src, alt = '') => `<img src="${src}" alt="${esc(alt)}" width="250" height="300" loading="lazy" decoding="async">`;
  /* copy of a looping item: hidden from screen readers and keyboard */
  const dup = (html) => html.replace(/^<(\w+) class="/, '<$1 inert aria-hidden="true" class="dup ');
  const shareBtn = (t, u) => `<button class="share-btn" data-share-t="${esc(t)}" data-share-u="${u}" aria-label="Share: ${esc(t)}">${ico('i-share')}</button>`;

  /* =================== CONTENT (current items from medindia.net) =================== */
  const M = 'https://www.medindia.net/';
  const WN = M + 'includes-rwd/images/whats-new/300_150/';
  const HI = M + 'health-images/';
  const PI = M + 'images/patientinfo/300x250/';
  const WS = 'https://images.medindia.net/web-stories/image/720_1280/';
  const CI = M + 'patients/calculators/images/300_250/';

  const FEATURED = [
    ['Drugs', 'Glemway Gets FDA Approval After Trials Show Significant Weight Loss', WN + 'glemway-fda-approval-semaglutide-cagrilintide-weight-loss-injection.jpg', M + 'health/drugs/glemway-gets-fda-approval-after-trials-show-significant-weight-loss.htm'],
    ['Lifestyle', 'Contamination OCD: When Cleanliness Becomes A Fear', WN + 'contamination-ocd-excessive-handwashing-fear-of-germs-symptoms.jpg', M + 'health/lifestyle/contamination-ocd-when-cleanliness-becomes-a-fear.htm'],
    ['Conditions', 'Belly Fat vs Hip Fat: How Body Fat Distribution May Affect Cancer Risk', WN + 'body-fat-distribution-cancer-risk-health-study.jpg', M + 'health/conditions/belly-fat-vs-hip-fat-how-body-fat-distribution-may-affect-cancer-risk.htm'],
    ['Health Watch', 'Feeling Stressed? This Five-Minute Grass Experiment Has an Interesting Finding', WN + 'feeling-stressed-five-minute-grass-touching-experiment-stress-relief.jpg', M + 'news/healthwatch/feeling-stressed-this-five-minute-grass-experiment-has-an-interesting-finding-226245-1.htm'],
    ['Preventive Health', 'Can Scented Products Trigger Early Puberty in Girls?', WN + 'early-puberty-girls-scented-chemical-connection.jpg', M + 'health/preventive-health/can-scented-products-trigger-early-puberty-in-girls.htm']
  ];
  // [category, title, image, url, meta]
  const FEEDS = {
    news: [
      ['Senior Health', "Do Early Visions Signal Attention Shifts in Parkinson's?", HI + 'brain-waves-predict-parkinsons-disease.jpg', M + 'news/do-early-visions-signal-attention-shifts-in-parkinsons-226263-1.htm', 'News'],
      ['General', 'Flu Warning Ahead of Christmas Parties as Cases Rise', HI + 'flu-warning-ahead-of-christmas-parties.jpg', M + 'news/flu-warning-ahead-of-christmas-parties-as-cases-rise-226260-1.htm', 'News'],
      ['General', 'NHS Blood Crisis: Surgery Delays Feared as Stocks Plunge', HI + 'nhs-critically-low-blood-stocks-surgery-cancellations.jpg', M + 'news/nhs-blood-crisis-surgery-delays-feared-as-stocks-plunge-226259-1.htm', 'News'],
      ['Drug News', 'FDA Approves Piasky: Could It Improve Care for PNH Patients?', HI + 'injection-and-drops.jpg', M + 'news/piasky-targets-rare-blood-disorder-what-patients-should-know-226258-1.htm', 'News']
    ],
    reports: [
      ['Health Watch', 'Starting a GLP-1 After 45? Foods to Stock in Your Refrigerator First', HI + 'starting-glp1-after-45-foods-to-stock-in-refrigerator.jpg', M + 'news/healthwatch/starting-a-glp-1-after-45-foods-to-stock-in-your-refrigerator-first-226262-1.htm', 'Health Report'],
      ['Health in Focus', 'Extra Vitamin D in Infancy: No Bone Boost, Growth Questions', HI + 'extra-vitamin-d-in-infancy-bone-growth-study.jpg', M + 'news/healthinfocus/extra-vitamin-d-in-infancy-no-bone-boost-growth-questions-226261-1.htm', 'Health Report'],
      ['Health in Focus', 'COVID Levels Very High in 22 States: What to Know Now', HI + 'covid-wastewater-map-very-high-22-states-christmas1-2026.jpg', M + 'news/healthinfocus/covid-levels-very-high-in-22-states-what-to-know-now-226252-1.htm', 'Health Report'],
      ['Health in Focus', 'FDA Approves Galleri, the First Multi-Cancer Blood Test', HI + 'galleri-multi-cancer-early-detection-blood-test-fda-approval.jpg', M + 'news/healthinfocus/fda-approves-galleri-the-first-multi-cancer-blood-test-226251-1.htm', 'Health Report']
    ],
    articles: [
      ['Diet & Nutrition', "Goji Berries: Nature's Nutritional Powerhouse", PI + 'goji-berries.jpg', M + 'health/diet-and-nutrition/goji-berries-natures-nutritional-powerhouse.htm', 'Article'],
      ['Diet & Nutrition', 'Diet to Control Attention Deficit Hyperactivity Disorder', PI + 'diet-to-control-adhd.jpg', M + 'health/diet-and-nutrition/diet-to-control-attention-deficit-hyperactivity-disorder.htm', 'Article'],
      ['Conditions', 'Neonatal Hypoglycemia', PI + 'neonatal-hypoglycemia.jpg', M + 'health/conditions/neonatal-hypoglycemia.htm', 'Article'],
      ['Diet & Nutrition', 'Top Foods To Improve Fertility', PI + 'top-foods-to-improve-fertility.jpg', M + 'health/diet-and-nutrition/top-foods-to-improve-fertility.htm', 'Article']
    ]
  };
  FEEDS.all = [FEEDS.news[0], FEEDS.reports[0], FEEDS.articles[0], FEEDS.news[1], FEEDS.reports[2], FEEDS.articles[3]];

  const STORIES = [
    ['Negative Test, Still Sick?', 'negative-covid-test-still-feeling-sick.jpg', 'covid-19/negative-test-still-sick.htm'],
    ['Is Your Lipstick Hiding Toxic Metals?', 'heavy-metals-in-lipstick-hidden-health-risks.jpg', 'lifestyle/is-your-lipstick-hiding-toxic-metals.htm'],
    ["Rice Water: Beauty's New Favourite?", 'rice-water-beauty-benefits-hair-skin-trend.jpg', 'lifestyle/rice-water-beautys-new-favourite.htm'],
    ['Is Your Phone Keeping You on the Toilet?', 'bathroom-camping-phone-use-toilet.jpg', 'lifestyle/is-your-phone-keeping-you-on-the-toilet.htm'],
    ['Are Your Millets Losing Nutrients?', 'polished-vs-unpolished-millets-nutrient-loss.jpg', 'diet-nutrition/are-your-millets-losing-nutrients.htm'],
    ['The Dark Side of Gold', 'global-gold-rush-hidden-malaria-tuberculosis-health-crisis.jpg', 'occupational-health/the-dark-side-of-gold.htm'],
    ['Wedding-Ready or Risky?', 'wedding-wellness-trends-pre-wedding-health-risks.jpg', 'lifestyle/wedding-ready-or-risky.htm'],
    ['Chai and Biscuits Every Morning?', 'chai-biscuits-breakfast-daily-health-effects.jpg', 'diet-nutrition/chai-and-biscuits-every-morning.htm'],
    ['Thanksgiving Food Myths: Fact or Fiction?', 'thanksgiving-food-myths-facts-vs-fiction-cover.jpg', 'diet-nutrition/thanksgiving-food-myths-fact-or-fiction.htm'],
    ['Lemon vs Blueberries vs Oranges: Which Fruit Is the Real Nutrition Star?', 'lemon-blueberries-oranges-fruit-nutrition-comparison.jpg', 'diet-nutrition/lemon-vs-blueberries-vs-oranges-which-fruit-is-the-real-nutrition-star.htm']
  ].map(([t, f, u]) => ({ type: 'story', t, img: WS + f, url: M + 'web-stories/' + u }));
  const SHORTS = [
    ['Ear Pain After a Cold? Why It Happens and How to Treat It', 'pb9PlFcE-l4', 'ear-pain-after-a-cold-why-it-happens-and-how-to-treat-it.htm'],
    ['Morning Coffee: How It Affects Your Body', '1LPxOni6KZU', 'morning-coffee-how-it-affects-your-body.htm'],
    ['Can You Eat Non-veg Before Bed? What It Means for Sleep', 'Hk9Y1UShFR8', 'can-you-eat-non-veg-before-bed-what-it-means-for-sleep.htm'],
    ['Sugar-Free & Low-Fat Foods: Are They Really Healthy?', 'PgTQhk8Ve3o', 'sugar-free-low-fat-foods-are-they-really-healthy.htm'],
    ['Why Do Mosquitoes Bite Some People More?', '6n2SX90ufQs', 'why-do-mosquitoes-bite-some-people-more-dengue-warning-signs-you-should-know.htm'],
    ['Egg vs Soya: Which Protein Is Better?', 'ol6WXjWg8qw', 'egg-vs-soya-which-protein-is-better-processed.htm'],
    ['World Toilet Day: Why Accessible Toilets Matter', 'aaAJCDOFntQ', 'world-toilet-day-why-accessible-toilets-matter-to-everyone.htm'],
    ['Before You Wear Makeup Every Day, Watch This!', 'mGnsFdDqVAk', 'before-you-wear-makeup-every-day-watch-this.htm']
  ].map(([t, id, u]) => ({ type: 'short', t, id, img: `https://i.ytimg.com/vi/${id}/oar2.jpg`, url: M + 'multimedia/videos/shorts/' + u }));

  // [title, image file (verified on medindia.net), url, tag]
  const TOOLS = [
    ['OCD Self-Check (OCI-R)', 'ocd-calculator-obsessive-compulsive-disorder-self-assessment', 'calculators/do-i-have-ocd.htm', 'Self-test'],
    ['Conception Date Calculator', 'conception-date-calculator', 'calculators/conception-date-calculator.htm', 'Pregnancy'],
    ['Sleep Calculator', 'sleep-calculator', 'calculators/sleep-calculator.htm', 'Sleep'],
    ['Blood Sugar Chart', 'blood-sugar-chart', 'patients/calculators/bloodsugar_chart.asp', 'Diabetes'],
    ['Blood Pressure Chart', 'blood-pressure-chart', 'patients/calculators/bp-chart.asp', 'Heart'],
    ['Body Fat Calculator', 'body-fat-calculator', 'patients/calculators/body-fat-calculator.asp', 'Fitness'],
    ['Waist to Height Ratio', 'waist-height-ratio', 'patients/calculators/waist-height-ratio.asp', 'Fitness'],
    ['Life Expectancy Calculator', 'life-expectancy-calculator', 'patients/calculators/life-expectancy-calculator.asp', 'Longevity'],
    ['Anxiety Screening Test', 'anxiety-screening-test', 'patients/calculators/anxiety_screening_test.asp', 'Mind']
  ];
  const TINTS = [['#e9effa', '#14305e'], ['#fde7ea', '#a50d26'], ['#e2f3ec', '#1f6b40'], ['#efe7f8', '#52307d'], ['#fff2d6', '#7a4a00']];
  const QT = [
    ['BMI Calculator', 'i-scale', 'doctors/clinical_cal/bmi.asp', 0], ['Symptoms', 'i-thermo', 'health/symptoms/index.htm', 1],
    ['Find a Doctor', 'i-steth', 'directories/specialty/index.htm', 2], ['Drug Info', 'i-pill', 'drugs/information/index.htm', 3],
    ['Consult Online', 'i-video', 'doctor-appointment/tele-consultation.asp', 0], ['Due Date', 'i-baby', 'patients/calculators/pregnancy-due-date-calculator.asp', 4],
    ['Dengue Check', 'i-bug', 'calculators/dengue-symptom-checker.htm', 1], ['Blood Sugar Chart', 'i-drop', 'patients/calculators/bloodsugar_chart.asp', 0],
    ['Ovulation', 'i-cal', 'patients/calculators/ovulation-calculator.asp', 3], ['BP Chart', 'i-heart', 'patients/calculators/bp-chart.asp', 1],
    ['Drug Interactions', 'i-pill', 'patients/calculators/check-for-drug-interactions.asp', 3], ['Nutrition Facts', 'i-apple', 'nutrition-data/index.asp', 2],
    ['Ideal Weight', 'i-scale', 'patients/calculators/ideal_weight.asp', 4], ['Find Hospital', 'i-hospital', 'directories/hospitals/index.htm', 2],
    ['Lab Tests', 'i-test', 'bloodtest/bloodtest.htm', 3], ['Happiness Score', 'i-smile', 'patients/calculators/test-your-happiness-score.asp', 4]
  ];

  const HUBS = [
    ['Diabetes', 'Sugar charts, diet plans and expert answers.', 'diabetes.png', M + 'regis/diabetes-premium-member.asp?utm_source=homewidget&utm_medium=diabetesicon-&utm_content=&utm_campaign=medindia', '#2c5aa0', '#1d3f78'],
    ['Hypertension', 'Know your numbers and how to lower them.', 'hypertension.png', M + 'regis/hypertension-premium-member.asp?utm_source=homewidget&utm_medium=hypericon-&utm_content=&utm_campaign=medindia', '#c8102e', '#9b0c24'],
    ['Kidney Health', 'eGFR, CKD stages, dialysis and transplant.', 'kidney-health.png', M + 'regis/kidney-health-premium-member.asp?utm_source=homewidget&utm_medium=kidneyicon-&utm_content=&utm_campaign=medindia', '#187681', '#0f5a63'],
    ['Elder Care', 'Falls, memory, medicines and caregiving.', 'eldercare.png', M + 'elder-care/index.htm', '#6b3fa0', '#52307d'],
    ['Corporate Wellness', 'A health portal for your workplace.', 'employee-wellness-portal.png', M + 'regis/employee-wellness-portal.asp?utm_source=homewidget&utm_medium=cwpicon-&utm_content=&utm_campaign=medindia', '#2f7d4f', '#215d3a'],
    ['Health Tips', 'One practical tip, every day.', 'health-tips.png', M + 'health-tips/index.htm', '#b86e00', '#8f5500']
  ];
  const TC = M + 'doctor-appointment/tele-consultation.asp?speciality=';
  const UTM = '&utm_source=topsymptoms&utm_medium=web&utm_content=&utm_campaign=medindia';
  const SPECS = [
    ['Cold & Fever', 'General%20Medicine%20/%20Internal%20Medicine', 'i-thermo', 1], ['Skin Problem', 'Dermatology', 'i-smile', 2],
    ['Depression & Anxiety', 'Psychology', 'i-brain', 3], ['Weight Loss / Obesity', 'Nutrition', 'i-scale', 4],
    ['Pregnancy', 'Obstetrics%20and%20Gynecology', 'i-baby', 0], ['Pediatrics', 'Pediatrics', 'i-baby', 4], ['Sexual Problem', 'Sexology', 'i-gender', 3]
  ];
  const DIRS = [
    ['Doctors', '470K+ listings', 'i-steth', 'directories/specialty/index.htm'], ['Hospitals', '105K+ listings', 'i-hospital', 'directories/hospitals/index.htm'],
    ['Pharmacy', '29K+ listings', 'i-store', 'directories/pharmacy/index.htm'], ['Pharma', '8K+ listings', 'i-factory', 'directories/pharma/index.htm'],
    ['Labs', '6K+ listings', 'i-flask', 'directories/labs/index.htm'], ['Medical Equipment', '2K+ listings', 'i-truck', 'directories/medical-equipment/index.htm'],
    ['Emergency', 'Pan-India', 'i-siren', 'directories/emergency-medical-services/index.htm']
  ];
  /* PLACEHOLDER quotes for design review — replace with verified feedback before launch */
  const REVIEWS = [
    ['doctor', 'Dr. A. R.', 'General Physician · Chennai', 'I send patients to the condition guides after a consultation. They are clear, accurate and in plain language.'],
    ['patient', 'Meena', 'Type 2 diabetes · Pune', 'The diet pages and HbA1c explainer finally made my reports make sense. I check the sugar chart every week.'],
    ['reader', 'Karthik', 'Reader · Bengaluru', 'The drug interaction pages are the first place I look before taking anything new. Simple and quick.'],
    ['doctor', 'Dr. S. K.', 'Paediatrician · Delhi', 'The growth and immunisation tools save time in clinic. Parents arrive with better questions.'],
    ['patient', 'Joseph', 'CKD stage 3 · Kochi', 'The kidney diet guide helped me plan meals without feeling lost. My dietician approved most of it.'],
    ['reader', 'Ananya', 'Student · Hyderabad', 'Medical mnemonics and the quizzes got me through my exams. The web stories are fun on the bus.'],
    ['patient', 'Lakshmi', 'Caregiver · Coimbatore', 'Elder care articles helped me make my mother’s home safer after her fall. Large text mode is a blessing.'],
    ['doctor', 'Dr. P. M.', 'Cardiologist · Mumbai', 'Sensible heart health content with clear advice on when to see a doctor.']
  ];
  /* Explore menu = old "Explore" + "More" + "Education" + "Healthy Living" */
  const MENU = [
    ['Healthy Living', [['Healthy Living', 'health/centers/index.htm'], ['Diet and Nutrition', 'health/diet-and-nutrition/index.htm'], ['Health Tips', 'health-tips/index.htm'], ['Yoga', 'health/yoga/index.htm'], ['Home Remedies', 'health/homeremedies/index.htm'], ['Beauty Tips', 'health/beauty/index.htm'], ['Lifestyle', 'health/lifestyle/index.htm'], ['First Aid', 'health/first-aid/index.htm'], ['Elder Care', 'elder-care/index.htm']]],
    ['Tools & Care', [['Calculators', 'patients/calculators/index.asp'], ['BMI Calculator', 'doctors/clinical_cal/bmi.asp'], ['Consult a Doctor', 'doctor-appointment/tele-consultation.asp'], ['Find Doctors', 'directories/specialty/index.htm'], ['Hospitals', 'directories/hospitals/index.htm'], ['Health Quiz', 'medical-quiz/index.asp'], ['Transplant 360', 'transplant360/index.htm'], ['Nutrition Facts', 'nutrition-data/index.asp']]],
    ['Read & Watch', [['Latest on Medindia', 'latest-on-medindia.asp'], ['Medical News', 'medicalnews/latesthealthnews_index.asp'], ['Health Reports', 'medicalnews/health_special_reports.asp'], ['Articles', 'health/articles/index.htm'], ['Web Stories', 'web-stories/latest/index.htm'], ['Shorts', 'multimedia/videos/shorts/index.htm'], ['Interviews', 'interviews/index.asp'], ['Newsletter', 'e-newsletter/empowering-better-health/index.htm'], ['Press Releases', 'health-press-release/displaynews.asp']]],
    ['Education', [['Online Courses', 'education/online-medical-courses/index.asp'], ['Medical Colleges', 'education/college.asp'], ['PG Medical Education', 'education/PGDegree.asp'], ['Universities in India', 'education/indian_universities/university-list.asp'], ['Mnemonics', 'mnemonics/search.asp'], ['Know Your Body', 'know_ur_body/index.asp'], ['Syndromes', 'medical-syndromes/index.htm'], ['Phobias', 'phobia/index.asp'], ['Health Law', 'indian_health_act/acts.asp']]],
    ['Lighter Reading', [['Medical Humor', 'humour/humourindex.asp'], ['Medicine and Movies', 'medical-themes/index.asp'], ['Medicine and Art', 'medicine-art-literature/index.asp'], ['History of Medicine', 'History/index.asp'], ['Nobel Prize in Medicine', 'health_prizes_awards/nobel_prize_medicine.asp'], ['World Health Days', 'healthday/health-days.asp'], ['Health Quotations', 'health-quotes/index.htm'], ['Medical Cartoons', 'humour/medical-cartoons/index.asp']]],
    ['Medindia', [['About Us', 'about.asp'], ['Editorial Team', 'medical-review-team.asp'], ['In the News', 'press_reports/index.asp'], ['Partners & Affiliates', 'our-partners-and-affiliates.asp'], ['Advertise With Us', 'advertisement.asp'], ['Contact Us', 'contact.asp'], ['Feedback', 'feedback.asp'], ['Sitemap', 'sitemap.asp']]]
  ];
  /* Mega dropdowns — groups and links copied from medindia.net's own header menus */
  const MEGA = {
    news: ['News & Articles', 'medicalnews/latesthealthnews_index.asp', [
      ['News', 'news/index.htm', [['Latest Health News', 'medicalnews/latesthealthnews_index.asp'], ['Popular Health News', 'medicalnews/popularnews.asp'], ['Health News A-Z', 'healthnews/health-news.asp'], ['Health News Central', 'news/index.htm']]],
      ['Health Special Reports', 'medicalnews/health_special_reports.asp', [['Health Watch', 'medicalnews/health_watch.asp'], ['Health In Focus', 'medicalnews/health_focus.asp'], ['India Special', 'medicalnews/india_special.asp'], ['Interviews & In-depth Reports', 'medicalnews/interviews.asp'], ['Lifestyle and Wellness', 'medicalnews/lifestyle_wellness.asp']]],
      ['Health Articles', 'health/articles/index.htm', [['Disease & Condition', 'health/conditions/index.htm'], ['Diet & Nutrition', 'health/diet-and-nutrition/index.htm'], ['Lifestyle and Wellness', 'health/lifestyle/index.htm'], ['Diagnosis', 'health/diagnosis/index.htm'], ['Surgical Procedures', 'health/surgical-procedure/index.htm'], ['Web Stories', 'web-stories/latest/index.htm']]],
      ['Press Releases', 'health-press-release/displaynews.asp', [['Latest Press Releases', 'health-press-release/displaynews.asp'], ['Press Releases A-Z', 'health-press-release/categories.asp'], ['Press Release Archive', 'health-press-release/newsday_list.asp'], ['Submit Press Releases', 'submission/health-press-release/pressrelease.asp']]]]],
    az: ['Health A–Z', 'health/articles/index.htm', [
      ['Health Guide', 'health/articles/index.htm', [['Health Encyclopedia', 'patients/patientinfo/health-encyclopedia.asp?alpha=A'], ['Health Topics', 'health/articles/index.htm'], ['First Aid Guide', 'health/first-aid/index.htm'], ['Health Facts', 'health_statistics/health_facts/index.asp'], ['Health Quiz', 'medical-quiz/index.asp']]],
      ['Medical Resources', 'health/articles/index.htm', [['Medical Lab Test', 'bloodtest/bloodtest.htm'], ['Surgical Procedures', 'health/surgical-procedure/index.htm'], ['Syndromes', 'medical-syndromes/index.htm'], ['Phobias', 'phobia/index.asp'], ['Medical Humour', 'humour/humourindex.asp']]],
      ['Drugs', 'drugs/information/index.htm', [['Drug Information', 'drugs/information/index.htm'], ['Drug Price List', 'drug-price/index.htm'], ['Drug Brands in India', 'drug-price/brand/index.htm'], ['Drugs by Conditions', 'drugs/medical-condition/index.htm'], ['Drug Interaction with Foods', 'drugs/drug-food-interactions/index.htm']]],
      ['Search Info', 'onlinesearch/index.asp', [['Indian Doctors', 'directories/doctors/index.htm'], ['Hospital Homepage', 'hospitals/allhomepages.asp'], ['Open Access Journals', 'medical-journals/index.asp'], ['Universities In India', 'education/indian_universities/university-list.asp']]]]],
    symptoms: ['Symptoms', 'health/symptoms/index.htm', [
      ['Symptom Guides', 'health/symptoms/index.htm', [['Symptom Articles', 'health/symptoms/index.htm'], ['Disease & Condition', 'health/conditions/index.htm'], ['Diagnosis', 'health/diagnosis/index.htm'], ['Medical Lab Tests', 'bloodtest/bloodtest.htm']]],
      ['Check Yourself', 'patients/calculators/wellness-interactive-tools.asp', [['Dengue Symptom Checker', 'calculators/dengue-symptom-checker.htm'], ['Anxiety Screening Test', 'patients/calculators/anxiety_screening_test.asp'], ['Depression Screening Test', 'patients/calculators/depression_screening_test.asp'], ['OCD Self-Check', 'calculators/do-i-have-ocd.htm'], ['Check Your Prostate Gland', 'patients/calculators/prostate-self-assessment.asp']]],
      ['Emergency & First Aid', 'directories/emergency-medical-services/index.htm', [['First Aid Guide', 'health/first-aid/index.htm'], ['Ambulance', 'directories/emergency-medical-services/ambulance/index.htm'], ['Blood Bank', 'directories/emergency-medical-services/blood-bank/index.htm'], ['Trauma Care', 'directories/emergency-medical-services/accident-trauma-care/index.htm']]],
      ['Get Help', 'doctor-appointment/tele-consultation.asp', [['Consult a Doctor Online', 'doctor-appointment/tele-consultation.asp'], ['Doctors by Specialty', 'directories/specialty/index.htm'], ['Hospitals', 'directories/hospitals/index.htm'], ['Diagnostic Labs', 'directories/labs/index.htm']]]]],
    drugs: ['Drugs', 'drugs/index.htm', [
      ['Drug Information', 'drugs/information/index.htm', [['Aceclofenac', 'doctors/drug_information/aceclofenac.htm'], ['Albendazole', 'doctors/drug_information/albendazole.htm'], ['Ambroxol', 'doctors/drug_information/ambroxol.htm']]],
      ['Drugs by Condition', 'drugs/medical-condition/index.htm', [['Abdominal Pain', 'drugs/medical-condition/abdominal-pain.htm'], ['Acne', 'drugs/medical-condition/acne.htm']]],
      ['Drug Price — Brand Names', 'drug-price/brand/index.htm', [['Manforce (100 mg)', 'drug-price/sildanafil/manforce-100-mg.htm'], ['Evion 400', 'drug-price/vitamin-e/evion-400.htm']]],
      ['Drug Price — Generic Names', 'drug-price/index.htm', [['Acetaminophen', 'drug-price/acetaminophen.htm'], ['Acyclovir', 'drug-price/acyclovir.htm'], ['Aspirin', 'drug-price/aspirin.htm']]],
      ['Drug Interaction with Food', 'drugs/drug-food-interactions/index.htm', [['Alprazolam', 'drugs/drug-food-interactions/alprazolam.htm'], ['Amiodarone', 'drugs/drug-food-interactions/amiodarone.htm']]],
      ['Drugs — Side Effects', 'drugs/medication-side-effects/index.htm', [['Alogliptin', 'drugs/medication-side-effects/alogliptin.htm'], ['Abarelix', 'drugs/medication-side-effects/abarelix.htm']]],
      ['Drug Videos', 'multimedia/videos/drugs-medications/index.htm', [['Diclofenac', 'multimedia/videos/drugs-medications/diclofenac.htm'], ['Tamsulosin', 'multimedia/videos/drugs-medications/tamsulosin.htm']]],
      ['Drug Database', 'drugs/index.htm', [['Indian Drug Manufacturers', 'drugs/manufacturers/index.htm'], ['Drugs by Specialty', 'drugs/speciality/index.htm'], ['How to Take Drugs', 'drugs/how_to_take_when_to_take_drugs/index.htm']]]]],
    nutrition: ['Nutrition', 'nutrition-data/index.asp', [
      ['Nutrition Facts', 'nutrition-data/index.asp', [['Baby Foods', 'nutrition-data/baby-foods.asp'], ['Baked Products', 'nutrition-data/baked-products.asp'], ['Breakfast Cereals', 'nutrition-data/breakfast-cereals.asp']]],
      ['Diet and Nutrition', 'health/diet-and-nutrition/index.htm', [['Fenugreek', 'health/diet-and-nutrition/fenugreek.htm'], ['Diet during Typhoid', 'health/diet-and-nutrition/diet-during-typhoid.htm'], ['Health Benefits of Soybean', 'health/diet-and-nutrition/health-benefits-of-soybean.htm']]],
      ['Obesity and Weight Loss', 'obesity/index.htm', [['Obesity', 'health/conditions/obesity.htm'], ['Obesity and Carbohydrates', 'health/diet-and-nutrition/carbohydrates-and-its-role-in-obesity.htm'], ['Ideal Body Weight', 'patients/calculators/ideal_weight.asp'], ['Activity Calorie Calculator', 'patients/calculators/activity-calorie-calculator.asp']]],
      ['Nutrition Tips', 'diet-nutrition/health-tips/index.htm', [['Diet and Nutrition Tips', 'diet-nutrition/health-tips/index.htm'], ['Child Health Tips', 'child-health/health-tips/index.htm'], ['Elder Care Tips', 'elder-care/health-tips/index.htm']]]]],
    calc: ['Calculators', 'patients/calculators/index.asp', [
      ['Diabetes Tools', 'patients/calculators/diabetes-tools.asp', [['Blood Sugar Conversion', 'patients/calculators/bloodsugar-conversion.asp'], ['Blood Sugar Chart', 'patients/calculators/bloodsugar_chart.asp'], ['Diabetes Risk Assessment', 'patients/calculators/diabetes-risk-assessment-calculator.asp']]],
      ['Pediatric Calculators', 'patients/calculators/pediatric-calculators.asp', [['Height & Weight for Children', 'patients/calculators/height_weight_forchildren.asp'], ['Development Milestone', 'patients/paediatrics/development_milestones.asp'], ['Immunisation', 'patients/paediatrics/immunization.asp']]],
      ["Men's Health", 'patients/calculators/mens-health.asp', [['Check Your Prostate Gland', 'patients/calculators/prostate-self-assessment.asp'], ['Depression Calculator', 'patients/calculators/depression_calculator.asp'], ['Preventive Health Screening', 'patients/calculators/preventive-health-screening-test.asp']]],
      ["Women's Health", 'patients/calculators/womens-health.asp', [['Multiple Pregnancy Calculator', 'patients/calculators/multiple_pregnancy.asp'], ['Ovulation Calculator', 'patients/calculators/ovulation-calculator.asp'], ['Pregnancy Due Date', 'patients/calculators/pregnancy-due-date-calculator.asp']]],
      ['Height Weight Tools', 'patients/calculators/height-weight-tools.asp', [['Frame Size Calculator', 'patients/calculators/framesize1.asp'], ['Ideal Body Weight', 'patients/calculators/ideal_weight.asp']]],
      ['Cardiac Tools', 'patients/calculators/cardiac-tools.asp', [['Activity Calorie Calculator', 'patients/calculators/activity-calorie-calculator.asp'], ['Blood Pressure Chart', 'patients/calculators/bp-chart.asp'], ['Cholesterol Risk Calculator', 'patients/calculators/cholesterol-risk-calculator.asp']]],
      ['Pharma Tools', 'patients/calculators/pharma-tools.asp', [['Drugs Interaction Finder', 'patients/calculators/check-for-drug-interactions.asp'], ['Drug Side Effects Calculator', 'patients/calculators/drug-side-effects-calculator.asp'], ['Travel Vaccination Calculator', 'patients/calculators/travel-vaccine-calculator.asp']]],
      ['Wellness Interactive Tools', 'patients/calculators/wellness-interactive-tools.asp', [['Anxiety Screening Test', 'patients/calculators/anxiety_screening_test.asp'], ['Depression Screening Test', 'patients/calculators/depression_screening_test.asp'], ['Test Your Happiness Score', 'patients/calculators/test-your-happiness-score.asp']]]]],
    dirs: ['Directories', 'directories/index.htm', [
      ['Doctor Directory', 'directories/specialty/index.htm', [['Book Teleconsultation', 'medicalconsult/index.asp'], ['Allopathy Doctors', 'directories/doctors/index.htm'], ['Doctors by City', 'directories/doctors/indian-states/index.htm'], ['Search by Specialty', 'directories/specialty/index.htm']]],
      ['Hospital Directory', 'directories/hospitals/index.htm', [['Hospitals by City', 'directories/hospitals/indian-states/index.htm'], ['International Hospitals', 'patients/international-hospital-search/hospital_list.asp']]],
      ['Diagnostic Labs', 'directories/labs/index.htm', [['Diagnostic Labs by City', 'directories/labs/indian-states/index.htm']]],
      ['Pharmacy / Chemist', 'directories/pharmacy/index.htm', [['Pharmacies by City', 'directories/pharmacy/indian-states/index.htm'], ['Add Pharmacy', 'submission/directory/claim.asp?dirid=4']]],
      ['Medical Equipment', 'directories/medical-equipment/index.htm', [['Suppliers by City', 'directories/medical-equipment/indian-states/index.htm'], ['Add Supplier', 'submission/directory/claim.asp?dirid=3']]],
      ['Pharma Directory', 'directories/pharma/index.htm', [['Pharma by City', 'directories/pharma/indian-states/index.htm'], ['Add Pharma', 'submission/directory/claim.asp?dirid=6']]],
      ['Emergency Services', 'directories/emergency-medical-services/index.htm', [['Ambulance', 'directories/emergency-medical-services/ambulance/index.htm'], ['Blood Bank', 'directories/emergency-medical-services/blood-bank/index.htm'], ['Oxygen Services', 'directories/emergency-medical-services/oxygen/index.htm'], ['Home Care Nursing', 'directories/emergency-medical-services/home-care-nursing/index.htm']]]]],
    ins: ['Health Insurance', 'health/insurance/index.htm', [
      ['Understand Insurance', 'health/insurance/index.htm', [['Health Insurance in India', 'health/insurance/awareness-healthcare-insurance-india.htm'], ['Ayushman Bharat (PM-JAY)', 'health/insurance/ayushman-bharat-pradhan-mantri-jan-arogya-yojana.htm'], ['Insurance Ombudsmen', 'health/insurance/health-insurance-ombudsmen.htm'], ['UK Health Insurance', 'health/insurance/an-update-on-uk-health-insurance.htm']]],
      ['Insurers & Plans', 'health/insurance/indian-general-non-life-insurance-companies.htm', [['Indian Non-Life Insurers', 'health/insurance/indian-general-non-life-insurance-companies.htm'], ['Senior Citizen Plans', 'health/insurance/bajaj-allianz-senior-citizens-health-insurance.htm'], ['Apollo Munich', 'health/insurance/apollo-munich-health-insurance.htm'], ['Bharti AXA Plans', 'health/insurance/bharti-axa-general-insurance.htm']]],
      ['Insurance Terms A–Z', 'health/insurance/index.htm', [['A', 'health/articles/insurance/a'], ['C', 'health/articles/insurance/c'], ['H', 'health/articles/insurance/h'], ['P', 'health/articles/insurance/p'], ['S', 'health/articles/insurance/s']]]]]
  };
  const TIPS = [
    'Drink a glass of water before each meal. It aids digestion and helps you notice when you are full.',
    'Stand up and move for 2–3 minutes every 30 minutes of sitting. Your blood sugar and back will thank you.',
    'Sleep and wake at the same time every day, even on weekends. A steady rhythm improves sleep quality.',
    'Fill half your plate with vegetables at lunch and dinner — the simplest diet rule that actually works.',
    'Check your blood pressure once a year after 30. High BP often has no symptoms at all.',
    'Get 15 minutes of morning sunlight. It helps your body clock, mood and vitamin D levels.',
    'Breathe in for 4, hold for 4, out for 6. Three rounds can calm a racing heart.',
    'Do 10 sit-to-stands from a chair daily — a simple way for older adults to keep leg strength.'
  ];
  const SRCH = M + 'search-result.asp?search=';
  const INDEX = [
    ...'Acne,Allergy,Alzheimer\'s Disease,Anaemia,Anxiety,Arthritis,Asthma,Back Pain,Bronchitis,Breast Cancer,Cataract,Chikungunya,Cholesterol,Common Cold,Constipation,COPD,Dandruff,Dengue,Depression,Diabetes,Diarrhoea,Eczema,Epilepsy,Fatty Liver,Fever,Food Poisoning,Gallstones,Gastritis,Glaucoma,Gout,Hair Loss,Headache,Heart Attack,Hepatitis,Hypertension,Hypothyroidism,Irritable Bowel Syndrome,Infertility,Insomnia,Jaundice,Joint Pain,Kidney Stones,Malaria,Menopause,Migraine,Obesity,Osteoporosis,PCOS,Piles,Pneumonia,Psoriasis,Sinusitis,Sleep Apnoea,Stroke,Thyroid,Tonsillitis,Tuberculosis,Typhoid,Urinary Tract Infection,Vertigo,Vitiligo,Covid-19,Flu,Parkinson\'s Disease'.split(',').map(t => [t, 'Condition']),
    ...'Chest Pain,Cough,Dizziness,Fatigue,Nausea,Skin Rash,Breathlessness,Stomach Pain,Sore Throat,Swollen Feet,Blurred Vision,Palpitations'.split(',').map(t => [t, 'Symptom']),
    ...'Paracetamol,Metformin,Amoxicillin,Atorvastatin,Ibuprofen,Azithromycin,Pantoprazole,Cetirizine,Amlodipine,Levothyroxine,Omeprazole,Aspirin,Insulin,Dolo 650,Semaglutide'.split(',').map(t => [t, 'Drug']),
    ['BMI Calculator', 'Tool', M + 'doctors/clinical_cal/bmi.asp'], ['Sleep Calculator', 'Tool', M + 'calculators/sleep-calculator.htm'],
    ['Dengue Symptom Checker', 'Tool', M + 'calculators/dengue-symptom-checker.htm'], ['Blood Sugar Chart', 'Tool', M + 'patients/calculators/bloodsugar_chart.asp'],
    ['Ideal Body Weight', 'Tool', M + 'patients/calculators/ideal_weight.asp'], ['Body Fat Calculator', 'Tool', M + 'patients/calculators/body-fat-calculator.asp'],
    ['Pregnancy Due Date', 'Tool', M + 'patients/calculators/pregnancy-due-date-calculator.asp'], ['Ovulation Calculator', 'Tool', M + 'patients/calculators/ovulation-calculator.asp'],
    ['Find a Doctor', 'Directory', M + 'directories/specialty/index.htm'], ['Hospitals', 'Directory', M + 'directories/hospitals/index.htm'],
    ['Consult a Doctor Online', 'Service', M + 'doctor-appointment/tele-consultation.asp']
  ];

  /* =================== Hold-on-touch helper (marquees + film rails) =================== */
  /* hover (mouse) or touch stops the motion; it carries on ~2 s after the finger lifts */
  const holdable = (box, onHold, onGo) => {
    let t;
    const hold = () => { clearTimeout(t); box.classList.add('hold'); onHold && onHold(); };
    const go = (ms) => { clearTimeout(t); t = setTimeout(() => { box.classList.remove('hold'); onGo && onGo(); }, ms); };
    box.addEventListener('mouseenter', hold); box.addEventListener('mouseleave', () => go(300));
    box.addEventListener('touchstart', hold, { passive: true });
    box.addEventListener('touchend', () => go(2200), { passive: true }); box.addEventListener('touchcancel', () => go(2200), { passive: true });
    box.addEventListener('focusin', hold); box.addEventListener('focusout', () => go(1200));
    return { hold, go };
  };
  /* film rail: scrolls on its own like a film strip, loops seamlessly, still swipeable */
  const film = (rail, speed = .45) => {
    const wrap = rail.parentElement; wrap.classList.add('film-wrap'); rail.classList.add('film');
    wrap.insertAdjacentHTML('beforeend', '<span class="film-state" aria-hidden="true"><i></i>Paused</span>');
    let held = false, pos = 0, last = 0, vis = true;
    let loopCache = 0;
    const loopW = () => { if (loopCache) return loopCache; const d = $('.dup', rail); return (loopCache = d ? d.offsetLeft - rail.firstElementChild.offsetLeft : 0); };
    addEventListener('resize', () => { loopCache = 0; }, { passive: true });
    rail.addEventListener('dups', () => { loopCache = 0; });
    const h = holdable(wrap, () => { held = true; wrap.classList.add('held'); }, () => { held = false; pos = rail.scrollLeft; wrap.classList.remove('held'); });
    rail.addEventListener('wheel', () => { h.hold(); h.go(2500); }, { passive: true });
    rail.addEventListener('scroll', () => { if (!held) return; const L = loopW(); if (L > 0 && rail.scrollLeft >= L) rail.scrollLeft -= L; }, { passive: true });
    // the loop sleeps completely while the rail is off-screen, so it costs nothing next to ads
    let raf = 0;
    const tick = (t) => {
      const dt = last ? Math.min(t - last, 50) : 16; last = t;
      if (!held && !document.hidden && !reduced() && !root.classList.contains('calm')) {
        const L = loopW();
        if (L > 0) { pos += speed * dt / 16; if (pos >= L) pos -= L; rail.scrollLeft = pos; }
      }
      raf = vis ? requestAnimationFrame(tick) : 0;
    };
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) { last = 0; raf = requestAnimationFrame(tick); } }).observe(rail);
    else raf = requestAnimationFrame(tick);
    rail._film = { reset() { pos = 0; rail.scrollLeft = 0; }, hold: h.hold, go: h.go };
  };
  const marqueeRows = (box, rows, durs) => {
    box.innerHTML = rows.map((html, i) => `<div class="mq${i % 2 ? ' mq-r' : ''}" style="--dur:${durs[i % durs.length]}s">${html}<div class="dup" inert aria-hidden="true" style="display:contents">${html}</div></div>`).join('');
    holdable(box);
  };

  /* =================== Sections start up just before the visitor reaches them =================== */
  // each lower section's cards, rails and widgets are built when it comes within about a screen of view,
  // and anything still waiting is built in idle moments after load, so the first screen loads first
  const nearQ = new Map();
  const runNear = (sec) => {
    const fns = nearQ.get(sec); if (!fns) return;
    nearQ.delete(sec); nio && nio.unobserve(sec);
    fns.forEach(fn => { try { fn(); } catch (err) { console.error(err); } });
    sec.dispatchEvent(new Event('built'));
  };
  const nio = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) runNear(en.target); }), { rootMargin: '900px 0px' }) : null;
  const whenNear = (target, fn) => {
    const el = typeof target === 'string' ? $(target) : target; if (!el) return;
    if (!nio) { fn(); return; }
    const sec = el.closest('section') || el;
    if (!nearQ.has(sec)) { nearQ.set(sec, []); nio.observe(sec); }
    nearQ.get(sec).push(fn);
  };
  const buildAll = () => [...nearQ.keys()].forEach(runNear);
  // a jump link (page map, menus, "Games") builds everything first, so it lands exactly on its section
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href').length > 1 && nearQ.size) buildAll(); }, true);
  // opened at a #section, or reopened scrolled down (back button / reload): build first, then go there
  onLoad(() => {
    if (!nearQ.size) return;
    const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (target || scrollY > 300) { buildAll(); target && target.scrollIntoView({ behavior: 'instant' }); }
  });
  // after load (and the calm start), build what is left one section per idle moment
  onLoad(() => setTimeout(() => {
    const idle = window.requestIdleCallback || (cb => setTimeout(() => cb({ timeRemaining: () => 8 }), 60));
    const step = (d) => { const next = nearQ.keys().next(); if (next.done) return; if (d.timeRemaining() > 4) runNear(next.value); idle(step); };
    idle(step);
  }, 5000));

  /* =================== HEADER: mega dropdowns =================== */
  const nav = $('#nav'), megaEl = $('#mega'), hd = $('#hd');
  let megaKey = null, megaT, lastPtr = 'mouse';
  const groupsHTML = (k, max = 99) => MEGA[k][2].map(([h, hu, items]) =>
    `<section><h4><a href="${M + hu}">${esc(h)}</a></h4><ul>${items.slice(0, max).map(([t, u]) => `<li><a href="${M + u}">${esc(t)}</a></li>`).join('')}</ul></section>`).join('');
  const openMega = (a) => {
    const k = a.dataset.mega; if (megaKey === k && !megaEl.hidden) return;
    megaKey = k; const [label, url] = MEGA[k];
    megaEl.innerHTML = `<div class="mega-in">${groupsHTML(k)}<div class="mega-foot"><a class="more" href="${M + url}">Open ${esc(label)} ${ico('i-arrow')}</a></div></div>`;
    megaEl.hidden = false;
    $$('a[data-mega]', nav).forEach(x => { x.classList.toggle('open', x === a); x.setAttribute('aria-expanded', x === a); });
  };
  const closeMega = () => { megaEl.hidden = true; megaKey = null; $$('a[data-mega]', nav).forEach(x => { x.classList.remove('open'); x.setAttribute('aria-expanded', 'false'); }); };
  $$('a[data-mega]', nav).forEach(a => {
    a.setAttribute('aria-haspopup', 'true'); a.setAttribute('aria-expanded', 'false');
    a.addEventListener('pointerdown', e => { lastPtr = e.pointerType; });
    a.addEventListener('mouseenter', () => { clearTimeout(megaT); megaT = setTimeout(() => openMega(a), megaKey ? 0 : 120); });
    a.addEventListener('focus', () => openMega(a));
    // touch: first tap opens the dropdown, second tap follows the link
    a.addEventListener('click', e => { if (lastPtr !== 'mouse' && megaKey !== a.dataset.mega) { e.preventDefault(); openMega(a); } });
  });
  nav.addEventListener('mouseleave', () => { clearTimeout(megaT); megaT = setTimeout(closeMega, 250); });
  megaEl.addEventListener('mouseenter', () => clearTimeout(megaT));
  megaEl.addEventListener('mouseleave', () => { megaT = setTimeout(closeMega, 250); });
  document.addEventListener('click', e => { if (!megaEl.hidden && !e.target.closest('#mega, #nav')) closeMega(); });
  hd.addEventListener('keydown', e => { if (e.key === 'Escape' && !megaEl.hidden) { const a = $('a.open', nav); closeMega(); a && a.focus(); } });
  hd.addEventListener('focusout', () => setTimeout(() => { if (!hd.contains(document.activeElement)) closeMega(); }, 0));

  /* =================== EXPLORE MENU (☰) =================== */
  const menu = $('#menu'), menuBtn = $('#menuBtn');
  $('#menuCols').innerHTML = MENU.map(([h, links]) =>
    `<details><summary>${h}${ico('i-down')}</summary><div>${links.map(([t, u]) => `<a href="${M + u}">${esc(t)}</a>`).join('')}</div></details>`).join('');
  const syncDetails = () => $$('#menuCols details').forEach((d, i) => { d.open = !isMobile() || i === 0; });
  syncDetails();
  $$('#menuCols summary').forEach(s => s.addEventListener('click', e => { if (!isMobile()) e.preventDefault(); }));
  const setMenu = (open) => {
    menu.hidden = !open; menuBtn.setAttribute('aria-expanded', open); closeMega();
    document.body.style.overflow = open && isMobile() ? 'hidden' : '';
    if (open) $('.menu-panel a, .menu-panel summary', menu)?.focus({ preventScroll: true });
  };
  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  $('#bbMenu').addEventListener('click', () => setMenu(true));
  menu.addEventListener('click', e => { if (e.target.closest('[data-close-menu]')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
  mqMobile.addEventListener('change', syncDetails);
  // phone: the main sections in the drawer open their dropdown inline
  const mqPanel = $('#mqPanel');
  $$('#menuQuick a[data-mega]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const was = a.classList.contains('open');
    $$('#menuQuick a').forEach(x => x.classList.remove('open'));
    if (was) { mqPanel.hidden = true; return; }
    a.classList.add('open');
    const [label, url] = MEGA[a.dataset.mega];
    mqPanel.innerHTML = `<a class="more" style="margin:0 0 8px" href="${M + url}">Open ${esc(label)} ${ico('i-arrow')}</a>${groupsHTML(a.dataset.mega, 3)}`;
    mqPanel.hidden = false;
  }));
  $$('#langSel, [data-lang]').forEach(s => s.addEventListener('change', e => { location.href = e.target.value; }));
  const sizeBtns = $$('.txt-size button');
  const setSize = (v) => { v ? root.dataset.size = v : delete root.dataset.size; store.set('mi-size', v); sizeBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.size === v)); };
  setSize(store.get('mi-size', ''));
  sizeBtns.forEach(b => b.addEventListener('click', () => setSize(b.dataset.size)));

  /* =================== Faded photography behind sections =================== */
  // they are faded and soft, so the small news thumbnails (already used on the page) are plenty; the big
  // 720×1280 story pictures cost ~145 KB each. Only the first photo loads up front; the next loads just before its turn.
  const GHOST_POOL = [...new Set([...FEEDS.news, ...FEEDS.reports, ...FEEDS.articles].map(f => f[2]))];
  $$('.ghost').forEach((g) => {
    const n = +g.dataset.ghost || 0;
    const pick = [0, 1, 2].map(k => GHOST_POOL[(n * 3 + k) % GHOST_POOL.length]);
    g.innerHTML = pick.map((src, k) => `<img ${k ? 'data-src' : 'src'}="${src}" alt="" loading="lazy" decoding="async" fetchpriority="low">`).join('');
    const imgs = $$('img', g); let k = 0; imgs[0].classList.add('on');
    const prime = (im) => { if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } };
    if (!reduced()) setInterval(() => {
      if (document.hidden) return;
      const nx = (k + 1) % imgs.length; prime(imgs[(nx + 1) % imgs.length]);
      if (imgs[nx].dataset.src) { prime(imgs[nx]); return; } // give it one cycle to arrive
      imgs[k].classList.remove('on'); k = nx; imgs[k].classList.add('on');
    }, 7000 + n * 900);
  });

  /* =================== HERO: featured deck =================== */
  const deck = $('#deck'), dots = $('#deckDots');
  // the cards are already in the page HTML (so the first photo paints straight away); build them only if missing
  if (!deck.children.length) deck.innerHTML = FEATURED.map(([c, t, src, u], i) =>
    `<a class="dcard" href="${u}" data-p="${i}">${img(src).replace('loading="lazy"', i < 2 ? 'loading="eager" fetchpriority="high"' : 'loading="eager"')}<span class="cap"><small>${c}</small><b>${esc(t)}</b></span></a>`).join('');
  if (!dots.children.length) dots.innerHTML = FEATURED.map(() => '<i></i>').join('');
  const cards = $$('.dcard', deck);
  let top = 0, deckT;
  const layout = () => { cards.forEach((c, i) => { const p = (i - top + cards.length) % cards.length; c.dataset.p = p; c.tabIndex = p ? -1 : 0; p ? c.setAttribute('aria-hidden', 'true') : c.removeAttribute('aria-hidden'); }); $$('i', dots).forEach((d, i) => d.classList.toggle('on', i === top)); };
  const nextCard = () => { const c = cards[top]; c.classList.add('fly'); setTimeout(() => { c.classList.remove('fly'); top = (top + 1) % cards.length; layout(); }, reduced() ? 0 : 320); };
  const auto = () => { clearInterval(deckT); if (!reduced()) deckT = setInterval(nextCard, 6000); };
  layout(); auto();
  deck.addEventListener('mouseenter', () => clearInterval(deckT));
  deck.addEventListener('mouseleave', auto);
  let sx = null, dx = 0, moved = false;
  deck.addEventListener('pointerdown', e => { clearInterval(deckT); if (e.target.closest('.dcard')?.dataset.p !== '0') return; sx = e.clientX; dx = 0; moved = false; });
  deck.addEventListener('pointermove', e => { if (sx == null) return; dx = e.clientX - sx; if (Math.abs(dx) > 6) moved = true; cards[top].style.transform = `translateX(${dx}px) rotate(${dx / 20}deg)`; });
  const endDrag = () => { if (sx == null) return; sx = null; cards[top].style.transform = ''; if (Math.abs(dx) > 60) nextCard(); auto(); };
  deck.addEventListener('pointerup', endDrag); deck.addEventListener('pointercancel', endDrag); deck.addEventListener('pointerleave', endDrag);
  deck.addEventListener('click', e => {
    const c = e.target.closest('.dcard'); if (!c) return;
    if (moved) { e.preventDefault(); moved = false; return; }
    if (c.dataset.p !== '0') { e.preventDefault(); top = cards.indexOf(c); layout(); auto(); }
  });
  deck.addEventListener('dragstart', e => e.preventDefault());

  const hero = $('#hero');
  if (matchMedia('(hover:hover)').matches) hero.addEventListener('pointermove', e => {
    if (reduced()) return;
    const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    $$('.sh', hero).forEach((s, i) => { const k = (i + 1) * 6; s.style.transform = `translate(${x * k}px,${y * k}px)`; });
  });

  /* most-used tools: two moving rows */
  const qt = ([t, i, u, c]) => `<a class="qt" href="${M + u}" style="--t:${TINTS[c][0]};--k:${TINTS[c][1]}"><i>${ico(i)}</i>${t}</a>`;
  marqueeRows($('#quickRows'), [QT.slice(0, 8).map(qt).join(''), QT.slice(8).map(qt).join('')], [46, 54]);

  /* =================== Rails: arrows on desktop =================== */
  const enhanceRail = (rail) => {
    const wrap = document.createElement('div'); wrap.className = 'rail-wrap';
    rail.parentNode.insertBefore(wrap, rail); wrap.appendChild(rail);
    const mk = (dir) => { const b = document.createElement('button'); b.className = 'rail-arrow ' + dir; b.setAttribute('aria-label', dir === 'l' ? 'Scroll left' : 'Scroll right'); b.innerHTML = ico(dir === 'l' ? 'i-left' : 'i-right'); wrap.appendChild(b); return b; };
    const l = mk('l'), r = mk('r');
    const upd = () => { l.disabled = rail.scrollLeft < 8; r.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 8; };
    const by = (d) => { rail._film && (rail._film.hold(), rail._film.go(3000)); rail.scrollBy({ left: d * rail.clientWidth * .8, behavior: 'smooth' }); };
    l.onclick = () => by(-1); r.onclick = () => by(1);
    rail.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd);
    rail._upd = upd; requestAnimationFrame(upd);
  };

  /* =================== Shared share pop-over (cards, stories, calculator) =================== */
  const sp = document.createElement('div');
  sp.className = 'sr-pop share-float'; sp.hidden = true;
  sp.innerHTML = $('#srPop').innerHTML;
  sp.style.cssText = 'position:fixed;z-index:80;flex-direction:row';
  document.body.appendChild(sp);
  let spData = null, onSpClose = () => {};
  const shareItem = async (t, u, anchor) => {
    if (navigator.share && isMobile()) { try { await navigator.share({ title: t, text: t, url: u }); } catch (e) {} return; }
    spData = { t, u }; sp.hidden = false;
    const r = anchor ? anchor.getBoundingClientRect() : { left: innerWidth / 2, bottom: innerHeight / 2, top: innerHeight / 2 };
    const w = sp.offsetWidth, hgt = sp.offsetHeight;
    sp.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + (r.width || 0) / 2 - w / 2)) + 'px';
    sp.style.top = (r.bottom + hgt + 8 < innerHeight ? r.bottom + 8 : r.top - hgt - 8) + 'px';
  };
  const shareLinks = (s, t, u) => {
    const eu = encodeURIComponent(u), et = encodeURIComponent(t);
    return { whatsapp: `https://wa.me/?text=${et}%20${eu}`, facebook: `https://www.facebook.com/sharer/sharer.php?u=${eu}`, x: `https://twitter.com/intent/tweet?url=${eu}&text=${et}`, linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${eu}` }[s];
  };
  const doShare = async (s, t, u) => {
    if (s === 'copy') { try { await navigator.clipboard.writeText(u); toast('Link copied'); } catch (err) { toast('Copy failed — please copy from the address bar'); } }
    else open(shareLinks(s, t, u), '_blank', 'noopener,width=620,height=560');
  };
  sp.addEventListener('click', e => { const a = e.target.closest('[data-s]'); if (!a || !spData) return; e.preventDefault(); doShare(a.dataset.s, spData.t, spData.u); sp.hidden = true; onSpClose(); });
  document.addEventListener('click', e => {
    const b = e.target.closest('.share-btn');
    if (b) { e.preventDefault(); e.stopPropagation(); shareItem(b.dataset.shareT, b.dataset.shareU, b); return; }
    if (!sp.hidden && !e.target.closest('.share-float, #vShare, #calcShare')) { sp.hidden = true; onSpClose(); }
  }, true);
  addEventListener('scroll', () => { sp.hidden = true; }, { passive: true });

  /* =================== Live bar =================== */
  const live = [...FEEDS.news, ...FEEDS.reports].map(([, t, , u]) => `<a href="${u}">${esc(t)}</a>`).join('');
  $('#liveTrack').innerHTML = live + live.replace(/<a /g, '<a aria-hidden="true" tabindex="-1" ');

  /* =================== Tabs helper =================== */
  const tabs = (el, onPick) => {
    const btns = $$('[role=tab]', el);
    const pick = (b) => { btns.forEach(x => { const on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; }); onPick(b); };
    btns.forEach((b, i) => {
      b.addEventListener('click', () => pick(b));
      b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = btns[(i + d + btns.length) % btns.length]; n.focus(); pick(n); } });
    });
  };

  /* =================== News & Articles — plays like a film =================== */
  const newsRail = $('#newsRail');
  const card = ([c, t, src, u, m]) => `<article class="card"><span class="ph">${img(src)}</span>${shareBtn(t, u)}<span class="cat">${esc(c)}</span><h3><a href="${u}">${esc(t)}</a></h3><span class="meta">${m}</span></article>`;
  const renderNews = (f) => {
    const html = FEEDS[f].map(card);
    newsRail.innerHTML = html.join('') + html.map(dup).join('');
    newsRail._film?.reset();
    const rest = f === 'all' ? [FEEDS.news[2], FEEDS.reports[1], FEEDS.news[3], FEEDS.reports[3], FEEDS.articles[1]] : FEEDS[f === 'news' ? 'reports' : 'news'].slice(0, 5);
    $('#heads').innerHTML = rest.map(([c, t, , u]) => `<li><a href="${u}">${esc(t)}<small>${esc(c)}</small></a></li>`).join('');
  };
  renderNews('all');
  enhanceRail(newsRail); film(newsRail, .45);
  tabs($('#newsTabs'), b => renderNews(b.dataset.f));

  /* =================== Condition hubs: bento (built in the v70 block) =================== */

  /* =================== Status circles (web stories) =================== */
  const status = $('#status');
  const seen = store.get('mi-seen', []);
  status.innerHTML = STORIES.map((s, i) => `<button class="ring${seen.includes(s.url) ? ' seen' : ''}" data-i="${i}"><span class="o"><img data-src="${s.img}" alt="" width="72" height="72" loading="lazy" decoding="async" fetchpriority="low"><span class="new">New</span></span><span class="t">${esc(s.t)}</span></button>`).join('');
  const markSeen = (s) => { if (!seen.includes(s.url)) { seen.push(s.url); store.set('mi-seen', seen.slice(-60)); } $$('.ring', status)[STORIES.indexOf(s)]?.classList.add('seen'); };
  // the circles live only in Stories & Shorts, on every screen. Medindia has just one size of story picture
  // (720×1280, about 145 KB each), so they must not sit at the top of the page where they would all load at once;
  // down here they are lazy and only download when someone scrolls near
  const stFilm = document.createElement('div'); stFilm.className = 'status-film'; status.before(stFilm); stFilm.appendChild(status);
  status.insertAdjacentHTML('beforeend', $$('.ring', status).map(r => dup(r.outerHTML)).join(''));
  film(status, .35);
  // the circle pictures are set only once Stories & Shorts is about a screen away (and again for the
  // looping copies when they are added), so none of them download while the visitor is up at the top
  const primeRings = () => $$('img[data-src]', status).forEach(im => { im.src = im.dataset.src; im.removeAttribute('data-src'); });
  whenNear('#status', () => { primeRings(); status.addEventListener('dups', primeRings); });

  /* shorts: film rail */
  const shortRail = $('#shortRail');
  const shortCard = (s, i) => `<div class="media-card short">${img(s.img)}<button class="open-btn" data-short="${i}" aria-label="Play short: ${esc(s.t)}"></button><span class="badge">${ico('i-play')}Short</span><span class="play" aria-hidden="true">${ico('i-play')}</span><b>${esc(s.t)}</b>${shareBtn(s.t, s.url)}</div>`;
  const sh = SHORTS.map(shortCard);
  shortRail.innerHTML = sh.join('') + sh.map(dup).join('');
  enhanceRail(shortRail); film(shortRail, .4);

  /* =================== Viewer: stories (6 s each, hold to pause) + shorts =================== */
  const viewer = $('#viewer'), vCard = $('#vCard');
  let vIdx = 0, vT, vLeft = 6000, vStart = 0, cur = null, lastFocus;
  const vTimer = () => { clearTimeout(vT); vStart = performance.now(); if (!reduced()) vT = setTimeout(() => stepStory(1), vLeft); };
  const showItem = (item) => {
    clearTimeout(vT); cur = item;
    vCard.classList.toggle('is-story', item.type === 'story'); vCard.classList.toggle('is-short', item.type === 'short');
    $('#vTitle').textContent = item.t; $('#vLink').href = item.url;
    $('#vType').textContent = item.type === 'story' ? 'Web Story' : 'Short';
    if (item.type === 'short') {
      $('#vMedia').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&playsinline=1&rel=0&modestbranding=1" title="${esc(item.t)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
      return;
    }
    vIdx = STORIES.indexOf(item); markSeen(item);
    $('#vMedia').innerHTML = `<img src="${item.img}" alt="">`;
    $('#vBars').innerHTML = STORIES.map((_, i) => `<i class="${i < vIdx ? 'done' : i === vIdx ? 'run' : ''}"><b></b></i>`).join('');
    vLeft = 6000; vTimer();
  };
  const stepStory = (d) => { const n = vIdx + d; if (n < 0) return; if (n >= STORIES.length) return closeViewer(); showItem(STORIES[n]); };
  const openViewer = (item) => { lastFocus = document.activeElement; viewer.hidden = false; document.body.style.overflow = 'hidden'; showItem(item); $('[data-vclose].icon-btn', viewer).focus(); };
  const closeViewer = () => { clearTimeout(vT); viewer.hidden = true; viewer.classList.remove('hold'); $('#vMedia').innerHTML = ''; sp.hidden = true; document.body.style.overflow = ''; lastFocus?.focus?.(); };
  status.addEventListener('click', e => { const b = e.target.closest('.ring'); if (b) openViewer(STORIES[+b.dataset.i]); });
  shortRail.addEventListener('click', e => { const b = e.target.closest('[data-short]'); if (b) openViewer(SHORTS[+b.dataset.short]); });
  $('#vNext').onclick = () => stepStory(1); $('#vPrev').onclick = () => stepStory(-1);
  $('#vShare').onclick = (e) => { if (!cur) return; viewer.classList.add('hold'); clearTimeout(vT); vLeft -= performance.now() - vStart; shareItem(cur.t, cur.url, e.currentTarget); };
  viewer.addEventListener('click', e => { if (e.target.closest('[data-vclose]')) closeViewer(); });
  // press and hold a story to pause it, like a status
  vCard.addEventListener('pointerdown', e => { if (!vCard.classList.contains('is-story') || e.target.closest('a,.icon-btn')) return; viewer.classList.add('hold'); clearTimeout(vT); vLeft -= performance.now() - vStart; });
  const resumeStory = () => { if (viewer.classList.contains('hold') && sp.hidden) { viewer.classList.remove('hold'); vTimer(); } };
  onSpClose = resumeStory;
  vCard.addEventListener('pointerup', resumeStory); vCard.addEventListener('pointerleave', resumeStory);
  addEventListener('keydown', e => {
    if (viewer.hidden) return;
    if (e.key === 'Escape') closeViewer();
    if (vCard.classList.contains('is-story') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) stepStory(e.key === 'ArrowRight' ? 1 : -1);
  });

  /* =================== Calculators (interactive) =================== */
  whenNear('#calcBody', () => {
    const field = (id, label, min, max, val, unit, step = 1) => `<div class="field"><label for="${id}">${label}<output id="o${id}">${val} ${unit}</output></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" data-unit="${unit}"></div>`;
    const CALCS = {
      bmi: {
        html: field('cH', 'Height', 120, 210, 165, 'cm') + field('cW', 'Weight', 30, 160, 62, 'kg'),
        gauge: '<div class="val" id="gVal"></div><div class="unit">BMI</div><div class="bar"><i id="gPin"></i></div><div class="lbl" id="gLbl"></div>',
        run() {
          const h = +$('#cH').value / 100, w = +$('#cW').value, b = w / (h * h);
          $('#gVal').textContent = b.toFixed(1);
          $('#gPin').style.left = Math.min(98, Math.max(1, (b - 12) / 28 * 100)) + '%';
          // WHO Asia-Pacific cut-offs, used for Indian adults
          const [l, c] = b < 18.5 ? ['Underweight', '#2f6fb8'] : b < 23 ? ['Healthy', '#1f7a44'] : b < 25 ? ['Overweight', '#9a6a00'] : ['Obese', 'var(--red)'];
          $('#gLbl').textContent = l; $('#gLbl').style.color = c;
          return [b < 18.5 ? 'Below the healthy range. A balanced diet and a check-up can help find the cause.' : b < 23 ? 'In the healthy range for Indian adults. Keep it up with regular activity.' : b < 25 ? 'Above 23 — the point where diabetes risk starts rising for South Asians.' : 'Above the healthy range. Losing even 5% of body weight lowers blood pressure and sugar.', `My BMI is ${b.toFixed(1)} (${l}) on Medindia's BMI check`];
        }
      },
      water: {
        html: field('cW2', 'Body weight', 30, 150, 62, 'kg') + field('cA', 'Daily activity', 0, 180, 30, 'min', 15),
        gauge: '<div class="val" id="gVal"></div><div class="unit">litres a day</div><div class="lbl" id="gLbl" style="color:var(--muted)"></div>',
        run() {
          const l = +$('#cW2').value * .033 + +$('#cA').value / 30 * .35;
          $('#gVal').textContent = l.toFixed(1); $('#gLbl').textContent = `≈ ${Math.round(l * 4)} glasses of 250 ml`;
          return ["Spread it through the day; drink more in hot weather. People with kidney or heart conditions should follow their doctor's fluid advice.", `I need about ${l.toFixed(1)} litres of water a day, per Medindia's water calculator`];
        }
      },
      heart: {
        html: field('cAge', 'Age', 15, 90, 40, 'yrs'),
        gauge: '<div class="val" id="gVal"></div><div class="unit">beats per minute</div><div class="lbl" id="gLbl" style="color:var(--muted)">Moderate-to-vigorous zone</div>',
        run() {
          const max = 220 - +$('#cAge').value, lo = Math.round(max * .6), hi = Math.round(max * .85);
          $('#gVal').textContent = `${lo}–${hi}`;
          return ['Aim for 30 minutes in this zone, 5 days a week. On BP or heart medicines? Ask your doctor for your own target.', `My target heart rate is ${lo}–${hi} bpm, per Medindia's heart rate calculator`];
        }
      }
    };
    let calcShareText = '';
    const loadCalc = (k) => {
      const c = CALCS[k];
      $('#calcBody').innerHTML = `<div class="calc-grid"><div>${c.html}</div><div class="gauge" aria-live="polite">${c.gauge}</div></div>`;
      const run = () => { $$('#calcBody input').forEach(i => { $('#o' + i.id).textContent = i.value + ' ' + i.dataset.unit; }); const [note, share] = c.run(); $('#calcNote').textContent = note; calcShareText = share; };
      $$('#calcBody input').forEach(i => i.addEventListener('input', run)); run();
    };
    /* each calculator has its full version on medindia.net and a few related tools (the tags) */
    const CALC_MORE = {
      bmi: ['doctors/clinical_cal/bmi.asp', [['Ideal Body Weight', 'patients/calculators/ideal_weight.asp'], ['Body Frame Size', 'patients/calculators/framesize1.asp'], ['Calories Burned', 'patients/calculators/activity-calorie-calculator.asp'], ['Diabetes Risk', 'patients/calculators/diabetes-risk-assessment-calculator.asp'], ['BP Chart', 'patients/calculators/bp-chart.asp']]],
      water: ['patients/calculators/daily-water-requirement.asp', [['Total Body Water', 'doctors/clinical_cal/bodywater.asp'], ['Calories Burned', 'patients/calculators/activity-calorie-calculator.asp'], ['Blood Sugar Chart', 'patients/calculators/bloodsugar_chart.asp'], ['Sleep Debt', 'patients/calculators/sleep-debt-calculator.asp']]],
      heart: ['calculators/ideal-heart-rate-calculator.htm', [['Pulse Rate Chart', 'patients/calculators/pulse-chart.asp'], ['Safe Pulse in Exercise', 'patients/calculators/safepulse_chart.asp'], ['Cholesterol Risk', 'patients/calculators/cholesterol-risk-calculator.asp'], ['BP Chart', 'patients/calculators/bp-chart.asp']]]
    };
    const pickCalc = (k) => { loadCalc(k); const [full, rel] = CALC_MORE[k]; $('#calcFull').href = M + full; $('#calcTags').innerHTML = rel.map(([t, u]) => `<a href="${M + u}">${t}</a>`).join(''); };
    tabs($('.calc-tabs'), b => pickCalc(b.dataset.calc)); pickCalc('bmi');
    $('#calcShare').addEventListener('click', e => shareItem(calcShareText, M + 'patients/calculators/index.asp', e.currentTarget));

    /* live births & deaths (UN WPP global averages ≈ 4.3 births/s, 2.0 deaths/s) */
    const fmt = (n) => Math.floor(n).toLocaleString('en-IN');
    // India: ≈ 23 M births and ≈ 9.8 M deaths a year (Civil Registration System estimates)
    const SCOPES = {
      world: [4.3, 2.0, 'Estimated since midnight today (your local time)', 'day'],
      india: [0.73, 0.31, 'India, estimated since midnight today', 'day'],
      year: [4.3, 2.0, 'World, estimated since 1 January this year', 'year']
    };
    let scope = 'world', lastB = 0, lastD = 0;
    // restart the pulse on the next frame instead of forcing an immediate re-layout
    const pulse = (el) => { el.classList.remove('go'); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('go'))); };
    const tickCounter = () => {
      const [b, d, , from] = SCOPES[scope], now = new Date(), start = from === 'year' ? new Date(now.getFullYear(), 0, 1) : new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const s = (now - start) / 1000, B = Math.floor(s * b), D = Math.floor(s * d);
      $('#births').textContent = fmt(B); $('#deaths').textContent = fmt(D); $('#growth').textContent = fmt(B - D);
      if (B !== lastB) pulse($('#pB')); if (D !== lastD) pulse($('#pD')); lastB = B; lastD = D;
    };
    $$('.c-tags button').forEach(btn => btn.addEventListener('click', () => {
      scope = btn.dataset.scope; $$('.c-tags button').forEach(x => x.setAttribute('aria-pressed', x === btn));
      $('#cSub').textContent = SCOPES[scope][2]; $('#counter').classList.remove('flip'); void $('#counter').offsetWidth; $('#counter').classList.add('flip'); tickCounter();
    }));
    // the counter only ticks while it is on screen (each tick makes the browser re-check the page)
    let cVis = false;
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { cVis = e.isIntersecting; if (cVis) tickCounter(); }).observe($('#counter')); else cVis = true;
    tickCounter(); setInterval(() => { if (cVis && !document.hidden) tickCounter(); }, 500);

    /* tools film rail */
    const toolRail = $('#toolRail');
    const toolCard = ([t, f, u, tag]) => `<article class="card"><span class="ph">${img(CI + f + '.jpg')}</span>${shareBtn(t, M + u)}<span class="cat">${tag}</span><h3><a href="${M + u}">${esc(t)}</a></h3><span class="meta">Free · no sign-up</span></article>`;
    const tc = TOOLS.map(toolCard);
    toolRail.innerHTML = tc.join('') + tc.map(dup).join('');
    enhanceRail(toolRail); film(toolRail, .4);
  });

  /* =================== Consult: moving doctor columns =================== */
  whenNear('#docs', () => {
    const spec = ([t, s, i, c]) => `<div class="spec"><span class="si" style="background:${TINTS[c][0]};color:${TINTS[c][1]}">${ico(i)}</span><h3>${t}</h3><span class="on"><i></i>Doctors online</span><a href="${TC + s + UTM}">CONSULT NOW »</a></div>`;
    const cols = [[0, 3, 6, 1], [2, 5, 0, 4], [4, 1, 6, 3]];
    const docs = $('#docs');
    docs.innerHTML = cols.map((c, ci) => { const h = c.map(i => spec(SPECS[i])).join(''); return `<div class="mq${ci === 1 ? ' mq-r' : ''}" style="--dur:${[34, 40, 46][ci]}s">${h}<div class="dup" inert aria-hidden="true" style="display:contents">${h}</div></div>`; }).join('');
    holdable(docs);
  });

  /* =================== Directories =================== */
  whenNear('#dirs', () => {
    const dirH = DIRS.map(([t, n, i, u]) => `<a class="dir" href="${M + u}"><span class="di">${ico(i)}</span><b>${t}</b><small>${n}</small></a>`);
    $('#dirs').innerHTML = dirH.join('') + dirH.map(dup).join('');
    film($('#dirs'), .35);
  });

  /* =================== Reviews =================== */
  whenNear('#revRails', () => {
    const AV = { doctor: '#2c5aa0', patient: '#2f7d4f', reader: '#c8102e' };
    const ROLE = { doctor: 'Doctor', patient: 'Patient', reader: 'Reader' };
    const rev = ([r, n, m, q]) => `<article class="rev" data-rf="${r}"><div class="rev-top"><span class="rev-av" style="background:${AV[r]}">${n.replace('Dr. ', '').split(/[ .]/).filter(Boolean).map(x => x[0]).join('').slice(0, 2)}</span><span><b>${n}</b><small>${m}</small></span><span class="rev-role">${ROLE[r]}</span></div><span class="rs" role="img" aria-label="Rated 5 out of 5">★★★★★</span><q>${q}</q></article>`;
    const revRails = $('#revRails');
    revRails.innerHTML = [REVIEWS.slice(0, 4), REVIEWS.slice(4)].map((row, k) => { const h = row.map(rev).join(''); return `<div class="mq${k ? ' mq-r' : ''}" style="--dur:${k ? 70 : 60}s">${h}<div class="dup" inert aria-hidden="true" style="display:contents">${h}</div></div>`; }).join('');
    holdable(revRails);
    tabs($('#revTabs'), b => $$('.rev', revRails).forEach(c => { c.hidden = b.dataset.rf !== 'all' && c.dataset.rf !== b.dataset.rf; }));

    /* footer newsletter form */
    $('#ftForm').addEventListener('submit', e => { e.preventDefault(); toast('Thanks! Please check your inbox to confirm.'); e.target.reset(); });
  });

  /* =================== Side rail =================== */
  const srail = $('#srail'), pop = $('#srPop'), srShare = $('#srShare');
  const url = () => location.href.split('#')[0], title = document.title;
  const togglePop = (open = pop.hidden) => { pop.hidden = !open; srShare.setAttribute('aria-expanded', open); };
  srShare.addEventListener('click', async () => { if (navigator.share && isMobile()) { try { await navigator.share({ title, url: url() }); } catch (e) {} return; } togglePop(); });
  pop.addEventListener('click', e => { const a = e.target.closest('[data-s]'); if (!a) return; e.preventDefault(); doShare(a.dataset.s, title, url()); togglePop(false); });
  document.addEventListener('click', e => { if (!pop.hidden && !e.target.closest('#srail')) togglePop(false); });
  const saveBtn = $('#srSave');
  const saved = () => store.get('mi-saved', []);
  const syncSave = () => saveBtn.setAttribute('aria-pressed', saved().includes(url()));
  saveBtn.addEventListener('click', () => {
    const s = saved(), on = s.includes(url());
    store.set('mi-saved', on ? s.filter(x => x !== url()) : [...s, url()]);
    syncSave(); toast(on ? 'Removed from bookmarks' : 'Page bookmarked — press Ctrl+D to also add it to your browser');
  });
  syncSave();
  $('#srTop').addEventListener('click', () => scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' }));
  $('#srToggle').addEventListener('click', () => { const o = !srail.classList.contains('open'); srail.classList.toggle('open', o); $('#srToggle').setAttribute('aria-expanded', o); if (!o) togglePop(false); });
  addEventListener('scroll', () => srail.classList.toggle('scrolled', scrollY > 600), { passive: true });

  /* =================== Running heart → tip + subscribe =================== */
  /* Runs at most twice a day (first after 30 s), and never again that day once caught. */
  const runner = $('#runner'), tip = $('#tip');
  const today = new Date().toDateString();
  const runState = () => { const s = store.get('mi-run', {}); return s.d === today ? s : { d: today, n: 0, caught: false }; };
  let runAnim = null, runStart = 0;
  const runHeart = (force) => {
    const s = runState();
    if (!force && (s.n >= 6 || reduced())) return;
    if (!tip.hidden || !viewer.hidden || !menu.hidden || document.hidden) { setTimeout(runHeart, 20000); return; }
    if (!force) { s.n++; store.set('mi-run', s); }
    const ltr = Math.random() > .4, w = innerWidth;
    runner.classList.add('go'); runner.classList.toggle('flip', !ltr);
    runner.style.bottom = (isMobile() ? 150 : 90 + Math.random() * 140) + 'px';
    runStart = performance.now();
    runAnim = runner.animate([
      { transform: `translateX(${ltr ? -100 : w + 20}px)` },
      { transform: `translateX(${w * .48}px) translateY(-24px)`, offset: .46 },
      { transform: `translateX(${w * .5}px)`, offset: .52 },
      { transform: `translateX(${ltr ? w + 20 : -100}px)` }
    ], { duration: Math.max(7000, w * 7), easing: 'linear' });
    $('.bubble', runner).textContent = ['Catch me!', 'Tip inside!', 'Too quick?', 'Over here!'][Math.floor(Math.random() * 4)];
    runAnim.onfinish = () => { runner.classList.remove('go'); if (!force && runState().n < 6) setTimeout(runHeart, 150000 + Math.random() * 60000); };
  };
  setTimeout(runHeart, 25000);
  const openTip = (caught) => {
    const secs = runAnim && runAnim.playState === 'running' ? ((performance.now() - runStart) / 1000).toFixed(1) : null;
    if (runAnim) { runAnim.cancel(); runner.classList.remove('go'); }
    let total = store.get('mi-caught', 0);
    if (caught) { total++; store.set('mi-caught', total); const s = runState(); s.caught = true; store.set('mi-run', s); }
    $('#caught').textContent = caught ? `${secs ? `Caught in ${secs}s` : 'You caught it!'} · ${total} caught so far` : "Today's tip";
    $('#tipH').textContent = caught ? 'You caught the heart!' : "Here's your health tip";
    $('#tipText').textContent = TIPS[Math.floor(Math.random() * TIPS.length)];
    tip.hidden = false;
    if (caught && !reduced()) {
      const cf = $('#confetti'), colors = ['#ffd23f', '#fff', '#7ee2a8', '#a1b9ed', '#ff9f43'];
      cf.innerHTML = Array.from({ length: 36 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${colors[i % 5]};animation-delay:${Math.random() * .5}s"></i>`).join('');
    }
    setTimeout(() => $('#subEmail').focus(), 250);
  };
  const closeTip = () => { tip.hidden = true; $('#confetti').innerHTML = ''; };
  runner.addEventListener('click', () => openTip(true));
  $('#footTip').addEventListener('click', () => openTip(false));
  tip.addEventListener('click', e => { if (e.target.closest('[data-tclose]')) closeTip(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !tip.hidden) closeTip(); });
  $('#subForm').addEventListener('submit', e => { e.preventDefault(); closeTip(); toast('Subscribed! Your first tip arrives this week.'); });

  /* =================== Search: suggestions =================== */
  const form = $('#searchForm'), q = $('#q'), sug = $('#suggest');
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  const lev = (a, b) => {
    if (Math.abs(a.length - b.length) > 3) return 9;
    const d = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } }
    return d[b.length];
  };
  const score = (phrase, label) => {
    const p = norm(phrase), l = norm(label); if (!p) return 0;
    if (p === l) return 100;
    if (l.startsWith(p)) return 80 - (l.length - p.length) * .1;
    if (l.includes(p) || p.includes(l)) return 60;
    let best = 0;
    for (const a of p.split(' ')) for (const b of l.split(' ')) {
      if (a.length < 3 || b.length < 3) continue;
      const dist = lev(a, b), tol = b.length > 6 ? 2 : 1;
      if (dist <= tol) best = Math.max(best, 45 - dist * 8);
    }
    return best;
  };
  const rank = (phrase) => INDEX.map(x => [x, score(phrase, x[0])]).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const linkFor = ([l, , u]) => u || SRCH + encodeURIComponent(l);
  let sel = -1;
  const showSug = (phrase, note = '') => {
    const r = rank(phrase); sel = -1;
    if (!r.length && !note) { sug.classList.remove('on'); q.setAttribute('aria-expanded', 'false'); return; }
    sug.innerHTML = (note ? `<div class="dym">${note}</div>` : '') + r.map(([x], i) => `<a role="option" id="sg${i}" href="${linkFor(x)}" aria-selected="false">${esc(x[0])}<small>${x[1]}</small></a>`).join('');
    sug.classList.add('on'); q.setAttribute('aria-expanded', 'true');
  };
  q.addEventListener('input', () => showSug(q.value));
  q.addEventListener('focus', () => q.value && showSug(q.value));
  q.addEventListener('keydown', e => {
    const opts = $$('a', sug); if (!opts.length || !sug.classList.contains('on')) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length; opts.forEach((o, i) => o.setAttribute('aria-selected', i === sel)); q.setAttribute('aria-activedescendant', opts[sel].id); }
    else if (e.key === 'Enter' && sel > -1) { e.preventDefault(); location.href = opts[sel].href; }
    else if (e.key === 'Escape') sug.classList.remove('on');
  });
  document.addEventListener('click', e => { if (!e.target.closest('#searchForm')) sug.classList.remove('on'); });
  form.addEventListener('submit', e => { if (!q.value.trim()) { e.preventDefault(); q.focus(); } });
  const focusSearch = () => { scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' }); setTimeout(() => q.focus(), reduced() ? 0 : 350); };
  $('#bbSearch').addEventListener('click', focusSearch);
  addEventListener('keydown', e => { if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); focusSearch(); } });

  /* =================== Voice search =================== */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const mic = $('#micBtn'), listen = $('#listen'), lTxt = $('#listenTxt');
  let rec = null, listening = false, actx = null;
  const chime = (up) => {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      (up ? [660, 880] : [880, 660]).forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * .11;
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.08, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .28);
        o.connect(g).connect(actx.destination); o.start(t); o.stop(t + .3);
      });
    } catch (e) {}
  };
  const say = (text) => {
    if (!('speechSynthesis' in window)) return;
    const vs = speechSynthesis.getVoices();
    const pref = [/en-IN/i, /Google UK English Female/i, /Samantha|Karen|Moira/i, /Natural/i, /en-GB/i, /en-US/i];
    let v = null; for (const p of pref) { v = vs.find(x => p.test(x.lang) || p.test(x.name)); if (v) break; }
    const u = new SpeechSynthesisUtterance(text); if (v) u.voice = v; u.rate = .98; u.pitch = 1.02; u.volume = .9;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  };
  const stopUI = () => { listening = false; mic.setAttribute('aria-pressed', 'false'); mic.setAttribute('aria-label', 'Search by voice'); };
  const showListen = (msg, hideAfter) => { listen.hidden = false; lTxt.textContent = msg; $('.bars', listen).style.display = listening ? '' : 'none'; if (hideAfter) setTimeout(() => { if (!listening) listen.hidden = true; }, hideAfter); };
  mic.addEventListener('click', () => {
    if (!SR) { showListen('Voice search works in Chrome, Edge and Safari. Please type your search instead.', 5000); return; }
    if (listening) { rec && rec.stop(); return; }
    rec = new SR(); rec.lang = 'en-IN'; rec.interimResults = true; rec.maxAlternatives = 5; rec.continuous = false;
    let finalAlts = null;
    rec.onstart = () => { listening = true; mic.setAttribute('aria-pressed', 'true'); mic.setAttribute('aria-label', 'Stop listening'); chime(true); showListen('Listening… say a condition, symptom or medicine'); };
    rec.onresult = (e) => { const r = e.results[e.results.length - 1]; lTxt.textContent = '“' + r[0].transcript + '”'; if (r.isFinal) finalAlts = [...r].map(a => a.transcript); };
    rec.onerror = (e) => {
      stopUI();
      showListen({ 'not-allowed': 'Microphone access is blocked. Allow it in your browser settings to search by voice.', 'no-speech': "I didn't catch that. Tap the mic and try again.", 'network': 'Voice search needs an internet connection.', 'audio-capture': 'No microphone was found.' }[e.error] || 'Voice search stopped. Please try again.', 5000);
    };
    rec.onend = () => {
      const was = listening; stopUI(); chime(false);
      if (!finalAlts || !finalAlts.length) { if (was && !listen.hidden && lTxt.textContent.startsWith('Listening')) showListen("I didn't catch that. Tap the mic and try again.", 4000); return; }
      let best = { phrase: finalAlts[0].trim(), s: 0, label: null };
      finalAlts.forEach(a => { const r = rank(a)[0]; if (r && r[1] > best.s) best = { phrase: a.trim(), s: r[1], label: r[0][0] }; });
      const heard = best.phrase.replace(/[.?!]$/, ''), useLabel = best.label && best.s >= 45;
      q.value = useLabel ? best.label : heard; listen.hidden = true;
      showSug(q.value, useLabel && norm(best.label) !== norm(heard) ? `You said “${esc(heard)}”. Showing <b>${esc(best.label)}</b>.` : `You said “${esc(heard)}”.`);
      say(`Here's what I found for ${q.value}.`); q.focus();
    };
    try { rec.start(); } catch (e) { stopUI(); }
  });
  if ('speechSynthesis' in window) speechSynthesis.getVoices();

  /* ================================================================
     v70 — everything else that made Medindia feel like Medindia
     ================================================================ */

  /* ---------- Bento condition hubs ---------- */
  const AS = 'https://images.medindia.net/assets/';
  const BENTO = [
    ['d', 'Diabetes', 'Blood sugar, diet plans, HbA1c explained, and living well with Type 1 & Type 2.', 'diabetes.png', HUBS[0][3], '#e1e9f7', '#2c5aa0'],
    ['h', 'Hypertension', 'Know your numbers, lower them naturally.', 'hypertension.png', HUBS[1][3], '#fbe4e8', '#c8102e'],
    ['k', 'Kidney Health', 'eGFR, CKD stages, dialysis & transplant.', 'kidney-health.png', HUBS[2][3], '#fdf3cf', '#b86e00'],
    ['e', 'Elder Care', 'Falls, memory, medicines & caregiving.', 'eldercare.png', HUBS[3][3], '#ece4f6', '#6b3fa0'],
    ['c', 'Corporate Wellness Portal', '', 'employee-wellness-portal.png', HUBS[4][3], '#dcefee', '#187681'],
    ['t', 'Health Tips', 'One a day.', 'health-tips.png', HUBS[5][3], '#0f2444', '#ffd23f']
  ];
  const bento = $('#bento');
  bento.innerHTML = BENTO.map(([k, t, d, pic, u, bg, tc]) => `<a class="tile ${k}" href="${u}" style="--t:${bg};--tc:${tc}">
    ${k === 'd' ? '<span class="pill-k">Condition hub</span>' : ''}<h3>${esc(t)}</h3>${d ? `<p>${esc(d)}</p>` : ''}
    ${k === 'd' ? '<svg class="spark" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 45 C30 40 40 20 70 28 S120 50 150 30 S200 8 230 22 S280 40 300 18"/></svg>' : ''}
    <span class="ti"><img src="${AS + pic}" alt="" width="48" height="48" loading="lazy"></span>
    <span class="go" aria-hidden="true"><svg class="ico" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span></a>`).join('');
  $$('.tile', bento).forEach(h => {
    h.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || reduced()) return;
      const r = h.getBoundingClientRect();
      h.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 6 + 'deg');
      h.style.setProperty('--rx', -((e.clientY - r.top) / r.height - .5) * 6 + 'deg');
    });
    h.addEventListener('pointerleave', () => { h.style.removeProperty('--rx'); h.style.removeProperty('--ry'); });
  });

  /* ---------- Daily quiz ---------- */
  whenNear('#quizMain', () => {
    const QUIZ = [
      { q: 'What is a normal resting heart rate for adults?', o: ['40–50 bpm', '60–100 bpm', '100–130 bpm', '130–160 bpm'], a: 1, e: 'Most adults rest between 60 and 100 beats per minute. Very fit people may be lower.' },
      { q: 'Which heart-disease risk factor can you change?', o: ['Age', 'Family history', 'Smoking', 'Height'], a: 2, e: 'Smoking damages blood vessels. Quitting cuts heart risk by about half within a year.' },
      { q: 'How many minutes of moderate exercise a week do guidelines recommend?', o: ['30', '75', '150', '400'], a: 2, e: '150 minutes a week: just 30 minutes, five days a week. Brisk walking counts.' },
      { q: 'A blood pressure of 140/90 or higher usually means…', o: ['Low BP', 'Normal BP', 'High BP', 'It depends on the weather'], a: 2, e: '140/90 or above on repeated readings is high blood pressure (hypertension).' },
      { q: 'Which heart-attack symptom is more common in women?', o: ['Nausea & jaw pain', 'Sneezing', 'Itchy skin', 'Hiccups'], a: 0, e: 'Women more often have nausea, breathlessness, or jaw or back pain, not only chest pain. Call 112 quickly.' }
    ];
    let qi = 0, qScore = 0;
    const renderQuiz = () => {
      const m = $('#quizMain');
      $('#quizBar').style.width = (qi / QUIZ.length * 100) + '%';
      if (qi >= QUIZ.length) {
        $('#quizCount').textContent = 'Completed';
        m.innerHTML = `<div class="quiz-q">You scored ${qScore} / ${QUIZ.length}${qScore >= 4 ? ': heart-smart!' : ': good start!'}</div><div class="g-btns" style="justify-content:flex-start"><button class="btn" id="qShare">${ico('i-share')}Share score</button><button class="btn line" id="qAgain">Try again</button></div>`;
        $('#qAgain').onclick = () => { qi = 0; qScore = 0; renderQuiz(); };
        $('#qShare').onclick = (e) => shareItem(`I scored ${qScore}/5 on the Medindia heart quiz!`, M, e.currentTarget);
        return;
      }
      const Q = QUIZ[qi];
      $('#quizCount').textContent = `Question ${qi + 1} of ${QUIZ.length}`;
      m.innerHTML = `<div class="quiz-q">${Q.q}</div><div class="quiz-opts">${Q.o.map((o, i) => `<button data-i="${i}"><span class="lt">${'ABCD'[i]}</span>${o}<span class="res"></span></button>`).join('')}</div><div id="qExp"></div>`;
      $$('.quiz-opts button', m).forEach(b => b.onclick = () => {
        const i = +b.dataset.i, btns = $$('.quiz-opts button', m);
        btns.forEach(x => x.disabled = true);
        btns[Q.a].classList.add('right'); $('.res', btns[Q.a]).textContent = '✓ Correct';
        if (i !== Q.a) { b.classList.add('wrong'); $('.res', b).textContent = '✕ Not quite'; } else qScore++;
        $('#qExp').innerHTML = `<div class="quiz-ex"><b>${i === Q.a ? 'Right!' : 'Good try.'}</b> ${Q.e}<br><button class="btn">${qi === QUIZ.length - 1 ? 'See score' : 'Next question'} ${ico('i-arrow')}</button></div>`;
        const nb = $('#qExp .btn'); nb.onclick = () => { qi++; renderQuiz(); }; nb.focus({ preventScroll: true });
      });
    };
    renderQuiz();
  });

  /* ---------- Flip tip cards (250×300) ---------- */
  whenNear('#tipRail', () => {
    const TP = M + 'images/common/health-tips/450_237/';
    const TIPCARDS = [
      ['Gut Health Foods That Truly Support Digestion and Immunity', 'better-digestion-begins-with-better-food.jpg', 'Curd, buttermilk, fermented idli and dosa batter, and fibre from whole grains feed the good bacteria in your gut.'],
      ['Flaxseeds: Small Seeds With Big Health Benefits', 'small-seeds-with-big-health-benefits.jpg', 'Grind them first: whole seeds pass through undigested. One tablespoon a day adds omega-3 fats and fibre.'],
      ['Mace and Nutmeg: Are They Safe to Use Every Day?', 'mace-to-nutmeg.jpg', 'A pinch in cooking is safe. Large amounts can cause dizziness and nausea, so keep it to a culinary sprinkle.'],
      ['Should Bamboo Be a Part of Your Wellness Diet?', 'bamboo-be-a-part-of-your-wellness-diet.jpg', 'Bamboo shoots are low in calories and high in fibre, but must be boiled well before eating to remove natural toxins.']
    ];
    $('#tipRail').innerHTML = TIPCARDS.map(([t, f, back], i) => `<div class="tipc" tabindex="0" role="button" aria-label="0${i + 1} ${esc(t)}. Tap to flip."><div class="tipc-in">
      <div class="tipc-f">${img(TP + f)}<span><em>0${i + 1}</em><b>${esc(t)}</b><small>${ico('i-activity')}Tap to flip</small></span></div>
      <div class="tipc-b"><p>${esc(back)}</p><a href="${M}health-tips/index.htm">More tips</a></div></div></div>`).join('');
    $$('.tipc').forEach(c => {
      const f = () => c.classList.toggle('flip');
      c.addEventListener('click', e => { if (!e.target.closest('a')) f(); });
      c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } });
    });
    enhanceRail($('#tipRail'));
  });

  /* ---------- A–Z banner with topic tags ---------- */
  whenNear('#az', () => {
    const AZ = { A: ['Acne', 'Allergy', "Alzheimer's Disease", 'Anaemia', 'Anxiety', 'Arthritis', 'Asthma'], B: ['Back Pain', "Bell's Palsy", 'Bronchitis', 'Breast Cancer', 'Burns'], C: ['Cataract', 'Chikungunya', 'Cholesterol', 'Common Cold', 'Constipation', 'COPD'], D: ['Dandruff', 'Dengue', 'Depression', 'Diabetes', 'Diarrhoea'], E: ['Eczema', 'Epilepsy', 'Erectile Dysfunction'], F: ['Fatty Liver', 'Fever', 'Fibromyalgia', 'Food Poisoning'], G: ['Gallstones', 'Gastritis', 'Glaucoma', 'Gout'], H: ['Hair Loss', 'Headache', 'Heart Attack', 'Hepatitis', 'Hypertension', 'Hypothyroidism'], I: ['IBS', 'Infertility', 'Insomnia'], J: ['Jaundice', 'Joint Pain'], K: ['Kidney Stones', 'Knee Pain'], L: ['Leukaemia', 'Lupus', 'Lyme Disease'], M: ['Malaria', 'Menopause', 'Migraine', 'Mumps'], N: ['Neck Pain', 'Nosebleed'], O: ['Obesity', 'Osteoporosis', 'Ovarian Cancer'], P: ['PCOS', 'Piles', 'Pneumonia', 'Psoriasis'], Q: ['Q Fever'], R: ['Rheumatoid Arthritis', 'Ringworm'], S: ['Sinusitis', 'Sleep Apnoea', 'Stroke'], T: ['Thyroid', 'Tonsillitis', 'Tuberculosis', 'Typhoid'], U: ['Ulcer', 'Urinary Tract Infection'], V: ['Varicose Veins', 'Vertigo', 'Vitiligo'], W: ['Warts', 'Whooping Cough'], X: ['Xerostomia'], Y: ['Yellow Fever'], Z: ['Zika Virus'] };
    const azEl = $('#az'), azTags = $('#azTags');
    azEl.innerHTML = Object.keys(AZ).map(l => `<button aria-pressed="false">${l}</button>`).join('');
    const pickAZ = (b) => {
      $$('button', azEl).forEach(x => x.setAttribute('aria-pressed', x === b));
      const l = b.textContent;
      const ks = Object.keys(AZ), at = ks.indexOf(l);
      const run = [0, 1, 2, 3].map(k => ks[(at + k) % ks.length]).map(L => AZ[L].map(t => `<a href="${SRCH + encodeURIComponent(t)}">${esc(t)}</a>`).join('') + `<a class="az-all" href="${M}patients/patientinfo/health-encyclopedia.asp?alpha=${L}">All in ${L} →</a>`).join('<i class="az-sep" aria-hidden="true"></i>');
      azTags.innerHTML = `<div class="mq" style="--dur:${Math.max(30, run.length / 28)}s">${run}<span class="dup" inert aria-hidden="true" style="display:contents">${run}</span></div>`;
    };
    azEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pickAZ(b); });
    pickAZ($$('button', azEl)[3]); holdable(azTags);
  });

  /* ---------- Directory search + databases ---------- */
  whenNear('#dbs', () => {
    $('#dirSearch').addEventListener('submit', e => {
      e.preventDefault();
      const w = $('#dirWhat').value.trim(); if (!w) { $('#dirWhat').focus(); return; }
      location.href = SRCH + encodeURIComponent(`${w} ${$('#dirCity').value}`);
    });
    const DBS = [
      ['Nutrition Facts', 'Calories, protein, vitamins and minerals for everyday foods.', 'i-apple', '#2f7d4f', 'Search a food, e.g. ragi', ['Banana', 'Paneer', 'Ragi'], 'nutrition-data/index.asp'],
      ['Drug Database', 'Brands, prices, dosage, side effects and interactions.', 'i-pill', '#2c5aa0', 'Search a medicine', ['Paracetamol', 'Metformin', 'Atorvastatin'], 'drugs/index.htm'],
      ['Symptoms', 'What a symptom could mean, and when to see a doctor.', 'i-thermo', '#c8102e', 'Search a symptom', ['Headache', 'Chest pain', 'Fatigue'], 'health/symptoms/index.htm'],
      ['Health Insurance', 'Compare cover, waiting periods and claims.', 'i-shield', '#6b3fa0', 'Search plans or topics', ['Family floater', 'Senior citizen', 'Critical illness'], 'health/insurance/index.htm']
    ];
    $('#dbs').innerHTML = DBS.map(([t, d, i, c, ph, ex, u]) => `<form class="db" style="--c:${c}" role="search" data-home="${M + u}">
      <span class="dbi">${ico(i)}</span><b><a href="${M + u}">${t}</a></b><p>${d}</p>
      <label><span class="sr-only">${ph}</span><input placeholder="${esc(ph)}"><button aria-label="Search ${t}">${ico('i-arrow')}</button></label>
      <div class="ex">${ex.map(x => `<button type="button">${x}</button>`).join('')}</div></form>`).join('');
    $$('.db').forEach(f => {
      f.addEventListener('submit', e => { e.preventDefault(); const v = $('input', f).value.trim(); location.href = v ? SRCH + encodeURIComponent(v) : f.dataset.home; });
      $$('.ex button', f).forEach(b => b.onclick = () => { $('input', f).value = b.textContent; f.requestSubmit(); });
    });
  });

  /* ---------- Just launched (film rail); every [data-play] game button on the page ---------- */
  whenNear('#launchRail', () => {
    const LAUNCH = [
      ['Biological Age Test', 'How old is your body really?', CI + 'biological-age-calculator.jpg', 'New', M + 'patients/calculators/index.asp'],
      ['Drug Side Effects by Country', 'Global reporting data, explained', CI + 'drug-side-effects-by-country.jpg', 'New', M + 'calculators/drug-side-effects-by-country.htm'],
      ['Your Life in Numbers', 'Heartbeats, breaths and sleep so far', CI + 'life-in-numbers-calculator.jpg', 'New', M + 'calculators/life-in-numbers-calculator.htm'],
      ['Dengue Symptom Checker', 'Seasonal risk check in 2 minutes', CI + 'dengue-symptom-checker.jpg', 'Updated', M + 'calculators/dengue-symptom-checker.htm']
    ];
    const lcard = ([t, s, src, tag, u, i], n) => {
      const play = u.startsWith('play:');
      return `<article class="card"><span class="ph">${src ? img(src) : `<span class="ph-tint" style="--k:${TINTS[n % 5][1]};background:${TINTS[n % 5][0]}">${ico(i)}</span>`}</span>${play ? '' : shareBtn(t, u)}<span class="cat">${tag}</span><h3><a href="${play ? '#play' : u}"${play ? ` data-play="${u.slice(5)}"` : ''}>${esc(t)}</a></h3><span class="meta">${s}</span></article>`;
    };
    const lc = LAUNCH.map(lcard);
    const launchRail = $('#launchRail');
    launchRail.innerHTML = lc.join('') + lc.map(dup).join('');
    enhanceRail(launchRail); film(launchRail, .35);
  });
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-play]'); if (!g) return;
    e.preventDefault();
    const a = g.dataset.play;
    if (a === 'ws' || a === 'cw') openPuzzle(a);
    if (a === 'game') openGame();
    if (a === 'wheel') $('.wheel-card').scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (a === 'heart') { runHeart(true); toast('Look out, the heart is running! Catch it.'); }
  });

  /* ---------- Wellness wheel ---------- */
  whenNear('.wheel-card', () => {
    const WHEEL = [
      ['Drink 8 glasses', 'Keep a bottle on your desk and refill it 3 times today.', '#2c5aa0'],
      ['10-min walk', 'Walk after lunch. It lowers the post-meal sugar spike.', '#b86e00'],
      ['Digital sunset', 'No screens for 30 minutes before bed tonight.', '#6b3fa0'],
      ['Rainbow plate', 'Eat 3 different coloured vegetables today.', '#187681'],
      ['Stretch break', 'Neck rolls and shoulder shrugs, 2 minutes every 2 hours.', '#c8102e'],
      ['Box breathing', '4-4-4-4 breathing, three rounds, whenever stress rises.', '#3a86c8'],
      ['Call a friend', 'Social connection is as good for the heart as exercise.', '#b5487d'],
      ['Skip sugar', 'No added sugar in tea or coffee today.', '#14305e']
    ];
    const W = $('#wheel'), WN_ = WHEEL.length, R = 100;
    W.innerHTML = WHEEL.map(([t, , c], i) => {
      const a0 = i / WN_ * 2 * Math.PI - Math.PI / 2, a1 = (i + 1) / WN_ * 2 * Math.PI - Math.PI / 2, mid = (a0 + a1) / 2;
      const tx = R + 62 * Math.cos(mid), ty = R + 62 * Math.sin(mid);
      return `<path d="M${R} ${R}L${R + R * Math.cos(a0)} ${R + R * Math.sin(a0)}A${R} ${R} 0 0 1 ${R + R * Math.cos(a1)} ${R + R * Math.sin(a1)}Z" fill="${c}" stroke="#fff" stroke-width="1.5"/><text x="${tx}" y="${ty}" transform="rotate(${mid * 180 / Math.PI} ${tx} ${ty})" fill="#fff" font-size="9" font-weight="700" text-anchor="middle" dominant-baseline="middle" font-family="Source Sans 3,sans-serif">${t}</text>`;
    }).join('');
    let wheelRot = 0, spinning = false;
    const streakDays = store.get('mi-streak', []);
    const renderStreak = () => { $('#streak').innerHTML = Array.from({ length: 7 }, (_, i) => `<i class="${i < streakDays.length ? 'on' : ''}">${'MTWTFSS'[i]}</i>`).join('') + `<small>${streakDays.length}/7 day streak</small>`; };
    renderStreak();
    $('#spinBtn').onclick = () => {
      if (spinning) return; spinning = true;
      const pick = Math.floor(Math.random() * WN_), seg = (pick + .5) * (360 / WN_);
      wheelRot += 360 * 5 + (360 - seg - (wheelRot % 360));
      W.style.transform = `rotate(${wheelRot}deg)`;
      setTimeout(() => {
        spinning = false; const [t, d, c] = WHEEL[pick];
        $('#wheelResult').innerHTML = `<span class="pill-k" style="background:${c};color:#fff">Today's challenge</span><b style="margin-top:8px">${t}</b><p>${d}</p><button class="btn" id="acceptCh">${ico('i-check')}I'll do it</button>`;
        $('#acceptCh').onclick = () => { if (!streakDays.includes(today)) { streakDays.push(today); if (streakDays.length > 7) streakDays.shift(); store.set('mi-streak', streakDays); } renderStreak(); toast('Challenge accepted. Streak updated!'); };
      }, reduced() ? 0 : 5100);
    };
  });

  /* ---------- Trust: Google stars + counting numbers ---------- */
  whenNear('#trust', () => {
    const stars = $('#stars'); let rating = store.get('mi-rating', 0);
    stars.innerHTML = [1, 2, 3, 4, 5].map(n => `<button role="radio" aria-checked="false" aria-label="${n} star${n > 1 ? 's' : ''}" data-n="${n}"><svg class="ico"><use href="#i-star"/></svg></button>`).join('');
    const paint = (n) => $$('button', stars).forEach(b => b.classList.toggle('on', +b.dataset.n <= n));
    $$('button', stars).forEach(b => {
      b.onmouseenter = () => paint(+b.dataset.n);
      b.onclick = () => {
        rating = +b.dataset.n; store.set('mi-rating', rating); paint(rating);
        $$('button', stars).forEach(x => x.setAttribute('aria-checked', +x.dataset.n === rating));
        $('#starMsg').textContent = rating >= 4 ? 'Thank you! Would you share that on Google? It helps others find reliable health information.' : 'Thanks. Tell us how we can do better on the Feedback page.';
        if (rating >= 4 && !reduced()) $('#gReview').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], 600);
      };
    });
    stars.onmouseleave = () => paint(rating); paint(rating);
    const countUp = (el) => {
      const to = +el.dataset.to, from = +(el.dataset.from || 0), suf = el.dataset.suf || '', t0 = performance.now(), dur = 1600;
      const step = (t) => { const p = Math.min(1, (t - t0) / dur), v = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))); el.textContent = v + suf; if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window && !reduced()) {
      const so = new IntersectionObserver(([en]) => { if (en.isIntersecting) { so.disconnect(); $$('#stats b').forEach(countUp); } }, { threshold: .5 });
      so.observe($('#stats'));
    }
  });

  /* ---------- Newsletter + polls ---------- */
  whenNear('#newsletter', () => {
    const TOPICS = ['Weekly health tips', 'Medical news', 'Diabetes', 'Heart', "Women's health", 'Child health', 'Fitness', 'Diet & nutrition'];
    $('#nlTopics').innerHTML = TOPICS.map((t, i) => `<button type="button" aria-pressed="${i < 2}">${t}</button>`).join('');
    $('#nlTopics').addEventListener('click', e => { const b = e.target.closest('button'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
    $('#nlForm').addEventListener('submit', e => { e.preventDefault(); const n = $$('#nlTopics [aria-pressed="true"]').length; toast(`Subscribed to ${n || 1} topic${n > 1 ? 's' : ''}. Please confirm from your inbox.`); e.target.reset(); });
    const NL = M + 'e-newsletter/empowering-better-health/index.htm';
    $('#nlIssues').innerHTML = [
      ['Brain teaser', 'Can You Decode the Hidden Word Behind These Emojis?', 'A five-minute puzzle that works your memory.'],
      ["Women's health", 'Breast Pain Before Periods: Is It Normal? 7 Warning Signs', "What's usual, what isn't, and when to see a doctor."]
    ].map(([k, t, d]) => `<a class="issue" href="${NL}"><span class="pill-k">${k}</span><b>${t}</b><span>${d}</span></a>`).join('');
    /* poll counts are demo seeds — replace with live results from the polling backend */
    const POLLS = [
      { q: 'How many hours do you sleep on a work night?', o: ['Under 5', '5–6 hours', '7–8 hours', 'More than 8'], c: [18, 47, 52, 9], tag: 'Poll' },
      { q: 'Where do you look first for health information?', o: ['Search engine', 'My doctor', 'Health websites', 'Family & friends'], c: [44, 31, 38, 15], tag: 'Survey' },
      { q: 'How often do you check your blood pressure?', o: ['Every month', 'Once a year', 'Only when unwell', 'Never'], c: [22, 35, 40, 19], tag: 'Survey' },
      { q: 'Which breast pump would you choose?', o: ['Wearable pump', 'Double electric', 'Manual pump', 'Still deciding'], c: [41, 54, 20, 26], tag: 'Poll' }
    ];
    const myVotes = store.get('mi-polls', {});
    let pi = 0, pollT;
    const poll = $('#poll');
    const renderPoll = (i) => {
      pi = (i + POLLS.length) % POLLS.length; const P = POLLS[pi], mine = myVotes[pi], voted = mine !== undefined;
      const counts = P.c.map((v, j) => v + (mine === j ? 1 : 0)), tot = counts.reduce((a, b) => a + b, 0);
      $('#pollTag').textContent = P.tag; $('#pollQ').textContent = P.q;
      $('#pollOpts').innerHTML = P.o.map((o, j) => { const pc = Math.round(counts[j] / tot * 100); return `<button class="poll-opt${mine === j ? ' mine' : ''}" data-pv="${j}"${voted ? ' disabled' : ''}><i style="width:0"></i><span>${mine === j ? '✓ ' : ''}${o}</span>${voted ? `<span>${pc}%</span>` : ''}</button>`; }).join('');
      if (voted) requestAnimationFrame(() => $$('.poll-opt i', poll).forEach((x, j) => { x.style.width = Math.round(counts[j] / tot * 100) + '%'; }));
      $('#pollNote').textContent = voted ? 'Thanks, your answer is counted.' : 'Tap an option. Your answer is anonymous.';
      $$('[data-pv]', poll).forEach(b => b.onclick = () => { myVotes[pi] = +b.dataset.pv; store.set('mi-polls', myVotes); renderPoll(pi); });
      clearTimeout(pollT); if (!reduced()) pollT = setTimeout(() => renderPoll(pi + 1), 10000);
    };
    $('#pPrev').onclick = () => renderPoll(pi - 1); $('#pNext').onclick = () => renderPoll(pi + 1);
    poll.addEventListener('mouseenter', () => clearTimeout(pollT));
    poll.addEventListener('mouseleave', () => renderPoll(pi));
    renderPoll(0);
  });

  /* ---------- More from Medindia ---------- */
  whenNear('#moreEdu', () => {
    const li = (arr) => arr.map(([t, u]) => `<li><a href="${M + u}">${t}</a></li>`).join('');
    $('#moreEdu').innerHTML = li(MENU[3][1].slice(0, 6));
    $('#moreSafe').innerHTML = li([['Travel and Health', 'travel-health/article-list.asp'], ['First Aid', 'health/first-aid/index.htm'], ['Know Your Body', 'know_ur_body/index.asp'], ['Health Facts', 'health_statistics/health_facts/index.asp'], ['Syndromes', 'medical-syndromes/index.htm'], ['Health Law', 'indian_health_act/acts.asp']]);
    $('#moreLight').innerHTML = li(MENU[4][1].slice(0, 6));
  });

  /* ---------- Healthy or Not? ---------- */
  const FOODS = [
    ['Roasted chana', '🫘', true, 'High in protein and fibre: a great evening snack.'], ['Packaged fruit juice', '🧃', false, 'Most have added sugar and no fibre. Eat the whole fruit instead.'],
    ['Curd / dahi', '🥣', true, 'Probiotics support your gut and digestion.'], ['Samosa', '🥟', false, 'Deep-fried refined flour. Fine occasionally, not every day.'],
    ['Sprouts salad', '🥗', true, 'Packed with vitamins, fibre and plant protein.'], ['Diet soda', '🥤', false, 'Zero calories, but water or buttermilk is a better habit.'],
    ['Coconut water', '🥥', true, 'Natural electrolytes, good after sweating.'], ['Biscuits with chai', '🍪', false, 'Refined flour, sugar and fat add up quickly.'],
    ['Ragi dosa', '🫓', true, 'Millet rich in calcium and fibre.'], ['Instant noodles', '🍜', false, 'Very high in salt, low in nutrients.'],
    ['Guava', '🍐', true, 'More vitamin C than an orange, and lots of fibre.'], ['Fried chips', '🍟', false, 'High in salt and fat, easy to over-eat.']
  ];
  const gm = $('#game');
  let gRound = 0, gScore = 0, gDeck = [];
  const openGame = () => { gDeck = FOODS.slice().sort(() => Math.random() - .5).slice(0, 8); gRound = 0; gScore = 0; gm.hidden = false; gameRound(); };
  const gameRound = () => {
    $('#gRound').textContent = `${Math.min(gRound + 1, 8)} / 8`; $('#gScore').textContent = `Score ${gScore}`; $('#gBar').style.width = gRound / 8 * 100 + '%';
    if (gRound >= 8) {
      $('#gBody').innerHTML = `<div class="g-card"><div class="emo">${gScore >= 6 ? '🏆' : '💪'}</div><h4>You scored ${gScore} / 8</h4><p>${gScore >= 6 ? 'Food-smart! Challenge a friend.' : 'Good start. Every swap counts.'}</p></div><div class="g-btns"><button class="btn" id="gShare">${ico('i-share')}Share score</button><button class="btn line" id="gAgain">Play again</button></div>`;
      $('#gShare').onclick = (e) => shareItem(`I scored ${gScore}/8 on Medindia's Healthy or Not? game!`, M, e.currentTarget);
      $('#gAgain').onclick = openGame; return;
    }
    const [name, emo, ok, why] = gDeck[gRound];
    $('#gBody').innerHTML = `<div class="g-card" id="gCard"><div class="emo">${emo}</div><h4>${name}</h4></div><div class="g-btns"><button class="btn" data-a="1">${ico('i-check')}Healthy</button><button class="btn line" data-a="0">${ico('i-x')}Not so much</button></div><p class="g-why" id="gWhy"></p>`;
    $$('[data-a]', gm).forEach(b => b.onclick = () => {
      const right = (b.dataset.a === '1') === ok; if (right) gScore++;
      $('#gCard').classList.add(b.dataset.a === '1' ? 'fly-r' : 'fly-l');
      $$('[data-a]', gm).forEach(x => x.disabled = true);
      $('#gWhy').innerHTML = `<b>${right ? 'Correct!' : 'Not quite.'}</b> ${why}<button class="btn" id="gNext">${gRound === 7 ? 'See score' : 'Next'} ${ico('i-arrow')}</button>`;
      $('#gScore').textContent = `Score ${gScore}`;
      $('#gNext').onclick = () => { gRound++; gameRound(); }; $('#gNext').focus({ preventScroll: true });
    });
  };
  gm.addEventListener('click', e => { if (e.target.closest('[data-gclose]')) gm.hidden = true; });

  /* ---------- Puzzles: word search + mini crossword ---------- */
  const puz = $('#puz'), puzBody = $('#puzBody');
  let pzMode = 'ws', userWord = null;
  const POOL = ['HEART', 'LUNGS', 'BRAIN', 'LIVER', 'KIDNEY', 'VITAMIN', 'PROTEIN', 'INSULIN', 'FIBRE', 'SLEEP', 'WATER', 'YOGA', 'PULSE', 'IRON', 'CALCIUM', 'IMMUNE', 'TENDON', 'SPLEEN', 'NERVE', 'SPINE'];
  const buildWS = () => {
    const N = 10, words = POOL.slice().sort(() => Math.random() - .5).slice(0, userWord ? 5 : 6);
    if (userWord && !words.includes(userWord)) words.unshift(userWord);
    const g = Array.from({ length: N }, () => Array(N).fill(''));
    const dirs = [[0, 1], [1, 0], [1, 1], [-1, 1]];
    const placed = [];
    words.forEach(w => {
      for (let tries = 0; tries < 300; tries++) {
        const [dr, dc] = dirs[Math.floor(Math.random() * dirs.length)];
        const r0 = Math.floor(Math.random() * N), c0 = Math.floor(Math.random() * N);
        const rE = r0 + dr * (w.length - 1), cE = c0 + dc * (w.length - 1);
        if (rE < 0 || rE >= N || cE >= N) continue;
        let ok = true;
        for (let k = 0; k < w.length; k++) { const ch = g[r0 + dr * k][c0 + dc * k]; if (ch && ch !== w[k]) { ok = false; break; } }
        if (!ok) continue;
        for (let k = 0; k < w.length; k++) g[r0 + dr * k][c0 + dc * k] = w[k];
        placed.push(w); break;
      }
    });
    const AB = 'ABCDEFGHIKLMNOPRSTUVWY';
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!g[r][c]) g[r][c] = AB[Math.floor(Math.random() * AB.length)];
    return { N, g, words: placed };
  };
  const renderWS = () => {
    const { N, g, words } = buildWS(), found = new Set(), t0 = Date.now();
    puzBody.innerHTML = `<div class="ws-wrap"><div class="ws" id="ws" style="--n:${N}">${g.flat().map((ch, i) => `<span data-i="${i}">${ch}</span>`).join('')}</div>
      <ul class="ws-list" id="wsList">${words.map(w => `<li data-w="${w}"${w === userWord ? ' class="yours"' : ''}>${w}</li>`).join('')}</ul></div>
      <div class="pz-foot"><span id="wsNote">Drag across a word, or tap its first and last letter.</span><button class="btn line" id="wsNew">New puzzle</button></div>`;
    const ws = $('#ws'), cells = $$('span', ws);
    let start = null, line = [];
    const rc = (i) => [Math.floor(i / N), i % N];
    const lineTo = (a, b) => {
      const [r0, c0] = rc(a), [r1, c1] = rc(b), dr = Math.sign(r1 - r0), dc = Math.sign(c1 - c0), len = Math.max(Math.abs(r1 - r0), Math.abs(c1 - c0));
      if (!(r0 === r1 || c0 === c1 || Math.abs(r1 - r0) === Math.abs(c1 - c0))) return [a];
      return Array.from({ length: len + 1 }, (_, k) => (r0 + dr * k) * N + c0 + dc * k);
    };
    const paintSel = () => cells.forEach((c, i) => c.classList.toggle('sel', line.includes(i)));
    const check = () => {
      const s = line.map(i => g[Math.floor(i / N)][i % N]).join(''), r = s.split('').reverse().join('');
      const w = words.find(x => !found.has(x) && (x === s || x === r));
      if (w) {
        found.add(w); line.forEach(i => cells[i].classList.add('found')); $(`#wsList [data-w="${w}"]`).classList.add('done');
        if (found.size === words.length) {
          const secs = Math.round((Date.now() - t0) / 1000);
          $('#wsNote').innerHTML = `<b>All ${words.length} found in ${secs}s!</b>`;
          const sb = document.createElement('button'); sb.className = 'btn'; sb.innerHTML = ico('i-share') + 'Share'; sb.onclick = () => shareItem(`I found all ${words.length} health words in ${secs}s on Medindia!`, M, sb);
          $('#wsNote').after(sb);
        } else toast(`Found ${w}!`);
      }
      line = []; paintSel();
    };
    const cellAt = (e) => { const el = document.elementFromPoint(e.clientX, e.clientY); return el && el.parentElement === ws ? +el.dataset.i : null; };
    let dragging = false, moved = false;
    ws.addEventListener('pointerdown', e => {
      const i = cellAt(e); if (i == null) return; e.preventDefault();
      if (start != null && !dragging) { line = lineTo(start, i); start = null; paintSel(); check(); return; }
      dragging = true; moved = false; start = i; line = [i]; paintSel();
    });
    ws.addEventListener('pointermove', e => { if (!dragging) return; const i = cellAt(e); if (i == null) return; if (i !== start) moved = true; line = lineTo(start, i); paintSel(); });
    const up = () => { if (!dragging) return; dragging = false; if (moved) { start = null; check(); } };
    ws.addEventListener('pointerup', up); ws.addEventListener('pointercancel', up); ws.addEventListener('pointerleave', up);
    $('#wsNew').onclick = () => { userWord = null; renderWS(); };
  };
  // mini crossword: 6 rows × 5 columns, '.' = block
  const CW = { grid: ['HEART', 'E...E', 'ANKLE', 'L...T', 'TOOTH', 'H....'],
    clues: [
      { n: 1, d: 'a', r: 0, c: 0, len: 5, t: 'Pumps about 100,000 times a day' },
      { n: 3, d: 'a', r: 2, c: 0, len: 5, t: 'Joint most often sprained when you twist your foot' },
      { n: 4, d: 'a', r: 4, c: 0, len: 5, t: 'Wisdom ___' },
      { n: 1, d: 'd', r: 0, c: 0, len: 6, t: 'What Medindia helps you protect' },
      { n: 2, d: 'd', r: 0, c: 4, len: 5, t: 'Brush these twice a day' }] };
  const renderCW = () => {
    const nums = {}; CW.clues.forEach(c => { nums[c.r + ',' + c.c] = c.n; });
    puzBody.innerHTML = `<div class="cw-wrap"><div class="cw" id="cw">${CW.grid.map((row, r) => row.split('').map((ch, c) => ch === '.' ? '<i class="blk"></i>' : `<span class="cell" data-r="${r}" data-c="${c}">${nums[r + ',' + c] ? `<sup>${nums[r + ',' + c]}</sup>` : ''}<input maxlength="1" aria-label="Row ${r + 1}, column ${c + 1}" autocomplete="off" autocapitalize="characters"></span>`).join('')).join('')}</div>
      <div class="clues"><b>Across</b>${CW.clues.filter(c => c.d === 'a').map(c => `<button data-k="${CW.clues.indexOf(c)}">${c.n}. ${c.t} (${c.len})</button>`).join('')}<b>Down</b>${CW.clues.filter(c => c.d === 'd').map(c => `<button data-k="${CW.clues.indexOf(c)}">${c.n}. ${c.t} (${c.len})</button>`).join('')}</div></div>
      <div class="pz-foot"><button class="btn" id="cwCheck">Check</button><button class="btn line" id="cwReveal">Reveal</button><span id="cwNote">Tap a clue or a square to start.</span></div>`;
    const cell = (r, c) => $(`.cell[data-r="${r}"][data-c="${c}"]`, puzBody);
    let cur = CW.clues[0];
    const cellsOf = (cl) => Array.from({ length: cl.len }, (_, k) => cell(cl.r + (cl.d === 'd' ? k : 0), cl.c + (cl.d === 'a' ? k : 0)));
    const hl = (cl) => { cur = cl; $$('.cell', puzBody).forEach(x => x.classList.remove('hl')); cellsOf(cl).forEach(x => x.classList.add('hl')); $$('.clues button', puzBody).forEach(b => b.classList.toggle('on', CW.clues[+b.dataset.k] === cl)); };
    const cluesAt = (r, c) => CW.clues.filter(cl => cellsOf(cl).includes(cell(r, c)));
    $$('.clues button', puzBody).forEach(b => b.onclick = () => { const cl = CW.clues[+b.dataset.k]; hl(cl); $('input', cellsOf(cl)[0]).focus(); });
    $$('.cell input', puzBody).forEach(inp => {
      const sp = inp.parentElement, r = +sp.dataset.r, c = +sp.dataset.c;
      inp.addEventListener('focus', () => { const cs = cluesAt(r, c); if (!cs.includes(cur)) hl(cs[0]); });
      inp.addEventListener('click', () => { const cs = cluesAt(r, c); if (cs.length > 1 && cs.includes(cur)) hl(cs.find(x => x !== cur)); });
      inp.addEventListener('input', () => {
        inp.value = inp.value.replace(/[^a-z]/gi, '').toUpperCase().slice(-1); sp.classList.remove('ok', 'bad');
        if (inp.value) { const cs = cellsOf(cur), k = cs.indexOf(sp); if (cs[k + 1]) $('input', cs[k + 1]).focus(); }
      });
      inp.addEventListener('keydown', e => {
        if (e.key === 'Backspace' && !inp.value) { const cs = cellsOf(cur), k = cs.indexOf(sp); if (cs[k - 1]) { e.preventDefault(); const p = $('input', cs[k - 1]); p.value = ''; p.focus(); } }
      });
    });
    const check = (reveal) => {
      let all = true;
      $$('.cell', puzBody).forEach(sp => {
        const ans = CW.grid[+sp.dataset.r][+sp.dataset.c], inp = $('input', sp);
        if (reveal) inp.value = ans;
        const ok = inp.value === ans; if (!ok) all = false;
        sp.classList.toggle('ok', ok); sp.classList.toggle('bad', !!inp.value && !ok);
      });
      $('#cwNote').innerHTML = all ? (reveal ? 'Answers shown. Try a word search next?' : '<b>Solved! Well done.</b>') : 'Not quite yet. Red squares need another look.';
    };
    $('#cwCheck').onclick = () => check(false); $('#cwReveal').onclick = () => check(true);
    hl(cur);
  };
  const pzTabs = $$('#puzTabs [role=tab]');
  const showPz = (m) => { pzMode = m; pzTabs.forEach(b => { const on = b.dataset.pz === m; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; }); $('#puzH').textContent = m === 'cw' ? 'Brain break: mini crossword' : userWord ? `Brain break: can you find "${userWord}"?` : 'Brain break: find the words'; m === 'ws' ? renderWS() : renderCW(); };
  tabs($('#puzTabs'), b => showPz(b.dataset.pz));
  function openPuzzle(mode, word) {
    userWord = word || null;
    $('#puzH').textContent = word ? `Brain break: can you find "${word}"?` : 'Brain break';
    puz.hidden = false; showPz(mode || 'ws');
    setTimeout(() => $('[data-pclose].icon-btn', puz).focus({ preventScroll: true }), 50);
  }
  puz.addEventListener('click', e => { if (e.target.closest('[data-pclose]')) puz.hidden = true; });
  addEventListener('keydown', e => { if (e.key === 'Escape') { puz.hidden = true; gm.hidden = true; } });

  /* ---------- Playable background: press and hold empty space (or a word) ---------- */
  const NOT_BG = 'a,button,input,select,textarea,label,summary,[role=tab],img,video,iframe,svg,.rail,.mq-box,.deck,.calc,.counter,.status,.tile,.game,.wheel-card,.poll,.quiz,.tipc,.viewer,.tip,.puz,.menu,.mega,.srail,.bbar,.runner,.hd,.az-band,.dir-search,.db,.search,.ft,.nl-card,.google-card,.hint,.docs,.issue,.live';
  const wordAt = (x, y) => {
    let node, off;
    if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); if (r) { node = r.startContainer; off = r.startOffset; } }
    else if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); if (p) { node = p.offsetNode; off = p.offset; } }
    if (!node || node.nodeType !== 3) return null;
    const s = node.data; let a = off, b = off;
    while (a > 0 && /[a-z]/i.test(s[a - 1])) a--;
    while (b < s.length && /[a-z]/i.test(s[b])) b++;
    const w = s.slice(a, b).toUpperCase();
    return w.length >= 4 && w.length <= 9 ? w : null;
  };
  let lpT, lpX, lpY, lpRing, lpFired = false, lpRaf;
  const lpCancel = () => { clearTimeout(lpT); cancelAnimationFrame(lpRaf); lpRing && lpRing.remove(); lpRing = null; };
  document.addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.target.closest(NOT_BG) || !puz.hidden) return;
    lpX = e.clientX; lpY = e.clientY; lpFired = false;
    const t0 = performance.now();
    lpRing = document.createElement('span'); lpRing.className = 'lp-ring'; lpRing.style.left = lpX + 'px'; lpRing.style.top = lpY + 'px'; lpRing.style.opacity = 0;
    document.body.appendChild(lpRing);
    const grow = (t) => { if (!lpRing) return; const p = Math.min(1, (t - t0 - 150) / 550); lpRing.style.opacity = p > 0 ? 1 : 0; lpRing.style.setProperty('--p', Math.max(0, p) * 100 + '%'); if (p < 1) lpRaf = requestAnimationFrame(grow); };
    lpRaf = requestAnimationFrame(grow);
    lpT = setTimeout(() => {
      lpCancel(); lpFired = true;
      const w = wordAt(lpX, lpY); getSelection()?.removeAllRanges();
      openPuzzle(Math.random() < .3 && !w ? 'cw' : 'ws', w);
      store.set('mi-hint', 1); hint.hidden = true;
    }, 700);
  });
  addEventListener('pointermove', e => { if (lpRing && Math.hypot(e.clientX - lpX, e.clientY - lpY) > 10) lpCancel(); }, { passive: true });
  addEventListener('pointerup', lpCancel); addEventListener('pointercancel', lpCancel); addEventListener('scroll', lpCancel, { passive: true });
  document.addEventListener('contextmenu', e => { if (lpFired || lpRing) { e.preventDefault(); lpFired = false; } });
  const hint = $('#hint');
  if (!store.get('mi-hint', 0)) setTimeout(() => { hint.hidden = false; setTimeout(() => { hint.hidden = true; }, 12000); }, 15000);
  $('button', hint).onclick = () => { hint.hidden = true; store.set('mi-hint', 1); };

  /* ---------- Light / dark ---------- */
  const themeBtn = $('#themeBtn');
  const syncTheme = () => { const dark = root.dataset.theme === 'dark'; themeBtn.setAttribute('aria-pressed', dark); themeBtn.setAttribute('aria-label', dark ? 'Light mode' : 'Dark mode'); $('use', themeBtn).setAttribute('href', dark ? '#i-sun' : '#i-moon'); };
  themeBtn.onclick = () => { if (root.dataset.theme === 'dark') delete root.dataset.theme; else root.dataset.theme = 'dark'; store.set('mi-theme', root.dataset.theme || 'light'); syncTheme(); };
  syncTheme();

  /* ==========================================================================
     v80 — interactive banner, background doodles, "pages come together" reveal,
     page map, welcome-back streak, site tour
     ========================================================================== */

  /* ---------- Interactive banner: halves close and split apart between slides; tags change the line ---------- */
  const BANNERS = [
    { kick: 'Free eBook', art: `<img class="ibn-img" src="${M}images/common/ebook/1920_500/mastering-diabetes.png" alt="Mastering Diabetes: a comprehensive guide to education and self care" width="1920" height="500" loading="lazy" decoding="async">`,
      tags: [['Type 1', 'Insulin, injections and a daily routine that fits school and work.'], ['Type 2', 'Diet, movement and medicines that slow Type 2 down.'], ['Food', 'Indian meal plans with simple portion guides.'], ['Tests', 'HbA1c, fasting and after-meal targets, explained.']],
      cta: ['Download free', M + 'e-books/mastering-diabetes.asp?utm_source=homewidget&utm_medium=ebook&utm_campaign=medindia'] },
    { kick: 'Online consult', art: `<div class="ibn-built b-consult"><div><small>Talk to a doctor</small><b>A qualified doctor, <em>right now</em></b><span>Private chat, phone or video, for any health issue.</span></div><span class="ibn-ico">${ico('i-steth')}</span></div>`,
      tags: SPECS.slice(0, 4).map(([t, s]) => [t, `Doctors for ${t.toLowerCase()} are online now.`, TC + s + UTM]),
      cta: ['Consult now', M + 'doctor-appointment/tele-consultation.asp'] },
    { kick: 'Newsletter', art: `<div class="ibn-built b-news"><div><small>Every week, free</small><b>Empowering <em>Better</em> Health</b><span>One short email with the week's health news and a tip.</span></div><span class="ibn-ico">${ico('i-heart')}</span></div>`,
      tags: [['Heart', 'Blood pressure, cholesterol and a stronger heart.'], ['Diabetes', 'Sugar control, food swaps and new research.'], ["Women's health", 'Periods, pregnancy, PCOS and menopause.'], ['Fitness', 'Simple routines for busy days.']],
      cta: ['Subscribe free', '#newsletter'] }
  ];
  const ibn = $('#ibn'), stage = $('#ibnStage'), ibnDots = $('#ibnDots');
  let bi = 0, bT, busy = false;
  const drawBanner = (i) => {
    const b = BANNERS[i];
    stage.innerHTML = `<div class="ibn-art">${b.art}</div>
      <div class="ibn-bar"><span class="pill-k">${b.kick}</span>
        <div class="ibn-tags" role="group" aria-label="${esc(b.kick)} topics">${b.tags.map(([t], k) => `<button aria-pressed="${k === 0}" data-k="${k}">${esc(t)}</button>`).join('')}</div>
        <p class="ibn-line" aria-live="polite">${esc(b.tags[0][1])}</p>
        <a class="btn ibn-cta" href="${b.tags[0][2] || b.cta[1]}">${b.cta[0]} ${ico('i-arrow')}</a></div>`;
    ibnDots.innerHTML = BANNERS.map((x, k) => `<button role="tab" aria-selected="${k === i}" aria-label="${esc(x.kick)}"></button>`).join('');
  };
  const goBanner = (i) => {
    if (busy) return; i = (i + BANNERS.length) % BANNERS.length;
    if (reduced()) { bi = i; drawBanner(i); return; }
    busy = true; ibn.classList.add('closing');
    setTimeout(() => { bi = i; drawBanner(i); ibn.classList.remove('closing'); ibn.classList.add('opening'); setTimeout(() => { ibn.classList.remove('opening'); busy = false; }, 650); }, 420);
  };
  const autoBanner = () => { clearTimeout(bT); bT = setTimeout(() => { if (!ibn.classList.contains('hold') && !document.hidden) goBanner(bi + 1); autoBanner(); }, 8000); };
  drawBanner(0); autoBanner(); holdable(ibn);
  $('#ibnPrev').onclick = () => { goBanner(bi - 1); autoBanner(); };
  $('#ibnNext').onclick = () => { goBanner(bi + 1); autoBanner(); };
  ibnDots.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { goBanner([...ibnDots.children].indexOf(b)); autoBanner(); } });
  stage.addEventListener('click', e => {
    const t = e.target.closest('.ibn-tags button'); if (!t) return;
    const [, line, url] = BANNERS[bi].tags[+t.dataset.k];
    $$('.ibn-tags button', stage).forEach(x => x.setAttribute('aria-pressed', x === t));
    const p = $('.ibn-line', stage); p.textContent = line; p.classList.remove('swap'); void p.offsetWidth; p.classList.add('swap');
    if (url) $('.ibn-cta', stage).href = url;
  });
  // the light follows the pointer; the art leans a little toward it
  ibn.addEventListener('pointermove', e => { const r = ibn.getBoundingClientRect(); ibn.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); ibn.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%'); ibn.style.setProperty('--tx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); });
  ibn.addEventListener('pointerleave', () => ibn.style.setProperty('--tx', 0));
  // swipe on touch
  let bsx = null;
  stage.addEventListener('touchstart', e => { bsx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', e => { if (bsx == null) return; const dx = e.changedTouches[0].clientX - bsx; if (Math.abs(dx) > 50) { goBanner(bi + (dx < 0 ? 1 : -1)); autoBanner(); } bsx = null; }, { passive: true });

  /* ---------- Background doodles: hand-drawn and faint; tap one to play ---------- */
  const DOODLES = {
    ws: ['Play: find the words', '<path d="M6 8c10-2 26-2 36 0M6 20c10-1 26-1 36 0M6 32c10-2 26-1 36 1M10 4c-1 10-1 26 0 36M22 4c1 10 0 26 0 36M34 4c-1 10 1 26 0 36"/><path d="M5 5c9 9 24 24 34 32" class="hl"/>'],
    cw: ['Play: mini crossword', '<path d="M4 6h12v12H4zM16 6h12v12H16zM28 6h12v12H28zM16 18h12v12H16zM16 30h12v12H16z"/><path d="M30 8l8 8M38 8l-8 8" class="hl"/>'],
    game: ['Play: healthy or not?', '<path d="M24 14c-4-5-15-4-16 7-1 9 6 20 11 20 2 0 3-1 5-1s3 1 5 1c5 0 12-11 11-20-1-11-12-12-16-7z"/><path d="M24 14c0-4 2-8 6-9M22 9c-3-1-6 0-7 2" class="hl"/>'],
    heart: ['Play: catch the heart', '<path d="M24 40C12 32 5 25 5 16c0-6 5-10 10-10 4 0 7 2 9 6 2-4 5-6 9-6 5 0 10 4 10 10 0 9-7 16-19 24z"/><path d="M1 20h7M2 26h5M40 12h6M41 18h5" class="hl"/>'],
    wheel: ['Spin the wellness wheel', '<circle cx="24" cy="24" r="18"/><path d="M24 6v36M6 24h36M11 11l26 26M37 11 11 37"/><circle cx="24" cy="24" r="4" class="hl"/>'],
    memory: ['Play: memory match', '<path d="M5 10h16v24H5zM27 14h16v24H27z"/><path d="M13 18c-2-3-6-1-5 2 1 3 5 5 5 5s4-2 5-5c1-3-3-5-5-2z" class="hl"/><path d="M31 26h8M35 22v8"/>'],
    myth: ['Play: fact or myth?', '<path d="M8 8h32v22H22l-8 8v-8H8z"/><path d="M15 19l3 3 6-6" class="hl"/><path d="M29 15l6 6M35 15l-6 6"/>'],
    scramble: ['Play: word scramble', '<path d="M4 16h12v12H4zM18 12h12v12H18zM32 18h12v12H32z"/><path d="M7 25l3-7 3 7M8 23h4M22 15v6h3a2 2 0 0 0 0-4h-3M38 21a3 3 0 1 0 0 5" class="hl"/>'],
    breathe: ['Take a breathing break', '<circle cx="24" cy="24" r="8" class="hl"/><circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="20"/>'],
    germ: ['Pop the germ', '<path d="M24 10c7 0 14 6 14 14s-6 14-14 14-14-6-14-14 7-14 14-14z"/><path d="M24 10V4M24 38v6M38 24h6M10 24H4M34 14l4-4M14 34l-4 4M34 34l4 4M14 14l-4-4" class="hl"/><circle cx="19" cy="21" r="2"/><circle cx="28" cy="25" r="2.5"/><path d="M20 30c2 1 5 1 7-1"/>']
  };
  // no doodle in the banner: its arrows and dots move with every slide, so no corner stays clear
  const DPLAN = { news: 'memory', hubs: 'germ', learn: 'cw', watch: 'heart', tools: 'scramble', consult: 'breathe', directories: 'ws', play: 'wheel', trust: 'germ', newsletter: 'memory', reviews: 'myth', more: 'game' };
  let side = 0;
  Object.entries(DPLAN).forEach(([id, k]) => {
    const sec = document.getElementById(id); if (!sec) return;
    const [label, paths] = DOODLES[k];
    sec.insertAdjacentHTML('afterbegin', `<button class="doodle ${side++ % 2 ? 'd-r' : 'd-l'}" ${k === 'germ' ? 'data-pop' : `data-play="${k}"`} aria-label="${label}" style="--rot:${(Math.random() * 16 - 8).toFixed(1)}deg"><svg viewBox="0 0 48 48" aria-hidden="true">${paths.replace(/<(path|circle)/g, '<$1 pathLength="1"')}</svg></button>`);
  });
  // a doodle never sits on a link or button: if its corner is busy it moves to the other corner,
  // and if both are busy it stays as a faint decoration that taps pass through
  const TAPPABLE = 'a,button:not(.doodle),input,select,textarea,[role=button],[tabindex="0"],.rail,.mq-box';
  const placeDoodle = (d) => {
    const sec = d.parentElement;
    d.classList.remove('d-off'); if (d.dataset.side) { d.classList.remove('d-l', 'd-r'); d.classList.add(d.dataset.side); } else d.dataset.side = d.classList.contains('d-l') ? 'd-l' : 'd-r';
    // layout positions inside the section, ignoring animations (reveal slides, the doodle's draw-in), so the
    // answer is the same before and after things animate into place; items inside moving rows count as their row
    const at = (el) => { let l = 0, t = 0, e = el; while (e && e !== sec) { l += e.offsetLeft; t += e.offsetTop; e = e.offsetParent; } return e === sec ? { left: l, top: t, right: l + el.offsetWidth, bottom: t + el.offsetHeight } : null; };
    const boxes = $$(TAPPABLE, sec).filter(e => !e.closest('.dup,[hidden],[inert],.doodle') && !e.parentElement.closest('.rail,.mq-box')).map(at).filter(b => b && b.right > b.left && b.bottom > b.top);
    // buttons from the section above that reach down into this one count too
    const prev = sec.previousElementSibling, sr = sec.getBoundingClientRect();
    if (prev) $$(TAPPABLE, prev).forEach(e => { if (e.closest('.dup,[hidden],[inert],.doodle')) return; const b = e.getBoundingClientRect(); if (b.width && b.bottom > sr.top) boxes.push({ left: b.left - sr.left, top: b.top - sr.top, right: b.right - sr.left, bottom: b.bottom - sr.top }); });
    const busy = () => { const r = at(d); return r && boxes.some(b => Math.min(r.right, b.right) - Math.max(r.left, b.left) > 0 && Math.min(r.bottom, b.bottom) - Math.max(r.top, b.top) > 0); };
    if (!busy()) return;
    d.classList.toggle('d-l'); d.classList.toggle('d-r');
    if (busy()) { d.classList.remove('d-l', 'd-r'); d.classList.add(d.dataset.side, 'd-off'); }
  };
  $$('.doodle').forEach(d => whenNear(d, () => placeDoodle(d)));
  let dRz;
  addEventListener('resize', () => { clearTimeout(dRz); dRz = setTimeout(() => $$('.doodle').forEach(d => { if (!nearQ.has(d.closest('section'))) placeDoodle(d); }), 300); }, { passive: true });
  let popped = 0;
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-pop]'); if (!g) return;
    g.classList.add('popped'); popped++;
    toast(popped === 1 ? 'Pop! One germ gone. Find the others hiding in the background.' : popped < 3 ? `Pop! ${popped} germs gone.` : `All ${popped} popped! Real germs need 20 seconds of soap and water.`);
    setTimeout(() => g.classList.remove('popped'), 25000);
  });
  // doodles draw themselves the first time they come into view
  if ('IntersectionObserver' in window) {
    const dio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('drawn'); dio.unobserve(en.target); } }));
    $$('.doodle').forEach(d => dio.observe(d));
  } else $$('.doodle').forEach(d => d.classList.add('drawn'));

  /* ---------- Section entrance: the two halves of each section slide in and meet in the middle ---------- */
  const SPLIT = ':scope > .wrap > *, :scope :is(.bento,.learn,.tools-top,.dbs,.dirs,.play-grid,.games,.trust-grid,.pillars,.nl-grid,.more-grid,.consult,.stats) > *';
  if ('IntersectionObserver' in window && !reduced()) {
    const secs = [];
    const openSec = (s) => {
      if (!s.classList.contains('pg') || s.classList.contains('pg-in')) return;
      po.unobserve(s); s.classList.add('pg-in');
      setTimeout(() => { s.classList.remove('pg', 'pg-in'); $$('.pg-l,.pg-r', s).forEach(x => { x.classList.remove('pg-l', 'pg-r'); x.style.removeProperty('--i'); }); }, 1500);
    };
    const po = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) openSec(en.target); }), { rootMargin: '0px 0px -10% 0px' });
    // each section is set up just before it is reached (after its content is built), not all during load;
    // every piece is measured first and classes are changed after, so it is one layout pass per section
    const prepare = (s) => {
      const sr = s.getBoundingClientRect(); if (sr.top < innerHeight * .9) return; // already on screen: no entrance
      const mid = sr.left + sr.width / 2;
      const parts = $$(SPLIT, s).filter(el => !el.classList.contains('doodle')).map((el, i) => { const r = el.getBoundingClientRect(), c = r.left + r.width / 2; return [el, c < mid - 4 ? 'pg-l' : c > mid + 4 ? 'pg-r' : (i % 2 ? 'pg-r' : 'pg-l'), i]; });
      s.classList.add('pg');
      parts.forEach(([el, side, i]) => { el.classList.add(side); el.style.setProperty('--i', Math.min(i, 8)); });
      secs.push(s); po.observe(s);
    };
    $$('main > section:not(.hero)').forEach(s => whenNear(s, () => prepare(s)));
    // backups: fast jumps (anchors, flings, the page map) and a slow device never leave a section hidden
    let pT;
    const sweep = () => secs.forEach(s => { const r = s.getBoundingClientRect(); if (r.top < innerHeight * .9 && r.bottom > 0) openSec(s); else if (r.bottom <= 0) openSec(s); });
    addEventListener('scroll', () => { clearTimeout(pT); pT = setTimeout(sweep, 90); }, { passive: true });
    window.__openAllSections = () => { buildAll(); secs.forEach(openSec); };
  }

  /* ---------- Page map: jump anywhere on the long page; shows where you are ---------- */
  const PM = [['hero', 'Top'], ['news', 'News & articles'], ['hubs', 'Condition hubs'], ['learn', 'Quiz & tips'], ['banner', 'Featured'], ['watch', 'Stories & shorts'], ['tools', 'Calculators'], ['consult', 'Ask a doctor'], ['directories', 'Directories'], ['arcade', 'Games'], ['play', 'Just launched'], ['trust', 'Why trust us'], ['newsletter', 'Newsletter & interviews'], ['reviews', 'Reviews'], ['more', 'More']].filter(([id]) => document.getElementById(id));
  const pmap = $('#pmap'), pmList = $('#pmList'), pmBtn = $('#pmBtn');
  pmList.innerHTML = PM.map(([id, t]) => `<li><a href="#${id}" data-pm="${id}"><i></i><span>${t}</span></a></li>`).join('');
  const pmLinks = $$('a', pmList);
  const setPm = (open) => { pmap.classList.toggle('open', open); pmBtn.setAttribute('aria-expanded', open); };
  pmBtn.onclick = () => setPm(!pmap.classList.contains('open'));
  document.addEventListener('click', e => { if (pmap.classList.contains('open') && !e.target.closest('#pmap')) setPm(false); });
  pmList.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return; e.preventDefault();
    window.__openAllSections?.();
    const t = document.getElementById(a.dataset.pm);
    t.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' });
    // land exactly even if smooth scrolling was cut short: checked only once scrolling has stopped,
    // against the section's own header gap (it is bigger on phones), so it never fights a running scroll
    const land = () => { const m = parseFloat(getComputedStyle(t).scrollMarginTop) || 0; if (Math.abs(t.getBoundingClientRect().top - m) > 8) t.scrollIntoView({ behavior: 'instant' }); };
    if ('onscrollend' in window) addEventListener('scrollend', land, { once: true }); else setTimeout(land, 1500);
    setPm(false);
  });
  const prog = $('#pmProg');
  let pmRaf = 0, curSec = '';
  const visit = store.get('mi-visit', null);
  const onPm = () => {
    pmRaf = 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.strokeDashoffset = (100 - Math.min(100, scrollY / max * 100)).toFixed(1);
    let act = PM[0][0];
    for (const [id] of PM) { if (document.getElementById(id).getBoundingClientRect().top < innerHeight * .4) act = id; }
    if (act !== curSec) {
      curSec = act; pmLinks.forEach(a => a.classList.toggle('on', a.dataset.pm === act));
      const v = store.get('mi-visit', {}); v.sec = act; store.set('mi-visit', v);
    }
    pmap.classList.toggle('show', scrollY > innerHeight * .6);
  };
  addEventListener('scroll', () => { if (!pmRaf) pmRaf = requestAnimationFrame(onPm); }, { passive: true });

  /* ---------- Welcome back: daily streak and "continue where you left off" ---------- */
  const yest = new Date(Date.now() - 864e5).toDateString();
  const streak = !visit ? 1 : visit.d === today ? visit.streak || 1 : visit.d === yest ? (visit.streak || 1) + 1 : 1;
  store.set('mi-visit', { d: today, streak, sec: visit?.sec || '' });
  onPm();
  const wb = $('#welcome');
  const hideWb = () => { wb.classList.remove('show'); setTimeout(() => { wb.hidden = true; }, 300); };
  let wbShown = false;
  if (visit && !sessionStorage.getItem('mi-wb')) {
    wbShown = true; sessionStorage.setItem('mi-wb', 1);
    const back = PM.find(([id]) => id === visit.sec && id !== 'hero');
    $('#wbStreak').innerHTML = `<b>${streak}</b><small>${streak === 1 ? 'day' : 'days'}</small>`;
    $('#wbH').textContent = visit.d === today ? 'Good to see you again' : streak > 1 ? `${streak} days in a row. Welcome back!` : 'Welcome back';
    $('#wbS').textContent = "Today's quiz, puzzle and tip are new.";
    $('#wbAct').innerHTML = (back ? `<a href="#${back[0]}" data-wb="${back[0]}">Continue at ${back[1]}</a>` : '') + `<button data-play="ws">Today's puzzle</button><a href="#learn" data-wb="learn">Today's quiz</a>`;
    setTimeout(() => { wb.hidden = false; requestAnimationFrame(() => wb.classList.add('show')); }, 1600);
    setTimeout(hideWb, 16000);
  }
  wb.addEventListener('click', e => {
    const a = e.target.closest('[data-wb]');
    if (a) { e.preventDefault(); window.__openAllSections?.(); const t = document.getElementById(a.dataset.wb); t.scrollIntoView({ behavior: 'smooth' }); setTimeout(() => { if (Math.abs(t.getBoundingClientRect().top) > 80) t.scrollIntoView({ behavior: 'instant' }); }, 1200); }
    if (e.target.closest('[data-wb],[data-play],#wbX')) hideWb();
  });

  /* ---------- Site tour (spotlight) ---------- */
  const STEPS = [
    ['#searchForm', 'Search everything', 'Conditions, symptoms, medicines and doctors in one box. Tap the mic to speak instead.'],
    ['.games-btn, .mnav [data-jump="arcade"]', 'Medindia Games', 'Ten quick games and a daily treasure hunt hidden in the page background. Open them any time from here.'],
    ['.quick', 'Most-used tools', 'The tools people open most. Touch a row to stop it; it carries on after.'],
    ['#newsTabs', 'News & articles', 'Switch between news, health reports and articles. The cards run like a film; touch to pause.'],
    ['#status', 'Stories', 'Tap a circle to watch a web story, like a status. Share it from inside.'],
    ['#calc', 'Check your numbers', 'BMI, water and heart-rate checks right here, with no sign-up.'],
    ['#pmap', 'Jump anywhere', 'A long page, made short: open this to jump straight to any section.'],
    ['.doodle', 'Play in the background', 'Tap a doodle, or press and hold any empty space, for a quick word puzzle.'],
    ['#themeBtn', 'Light or dark', 'Switch the look any time. We remember your choice.'],
    ['#footTip', 'Catch the heart', 'Now and then a little heart runs across the page. Catch it for a health tip, or get one here.']
  ];
  const tour = $('#tour'), hole = $('#tourHole'), tPop = $('#tourPop'), invite = $('#tourInvite');
  let ti = 0;
  const placeTour = () => {
    const [sel, t, d] = STEPS[ti];
    let el = $$(sel).find(x => x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden') || $('#hd');
    if (sel === '#pmap') pmap.classList.add('show');
    el.scrollIntoView({ block: 'center', behavior: 'auto' });
    $('#tourStep').textContent = `${ti + 1} of ${STEPS.length}`; $('#tourT').textContent = t; $('#tourD').textContent = d;
    $('#tourDots').innerHTML = STEPS.map((_, k) => `<i class="${k === ti ? 'on' : ''}"></i>`).join('');
    $('#tourPrev').hidden = !ti; $('#tourNext').textContent = ti === STEPS.length - 1 ? 'Finish' : 'Next';
    setTimeout(() => {
      const r = el.getBoundingClientRect(), p = 8;
      Object.assign(hole.style, { top: r.top - p + 'px', left: r.left - p + 'px', width: r.width + p * 2 + 'px', height: r.height + p * 2 + 'px' });
      const pw = Math.min(340, innerWidth - 24), ph = tPop.offsetHeight || 190;
      let top = r.bottom + 16; if (top + ph > innerHeight - 12) top = Math.max(12, r.top - ph - 16);
      Object.assign(tPop.style, { width: pw + 'px', top: top + 'px', left: Math.min(Math.max(12, r.left + r.width / 2 - pw / 2), innerWidth - pw - 12) + 'px' });
    }, 60);
  };
  const startTour = () => { invite.hidden = true; store.set('mi-toured', 1); hideWb(); window.__openAllSections?.(); ti = 0; tour.hidden = false; placeTour(); $('#tourNext').focus(); };
  const endTour = () => { tour.hidden = true; toast('All set. Enjoy Medindia!'); };
  $('#tourNext').onclick = () => { ti < STEPS.length - 1 ? (ti++, placeTour()) : endTour(); };
  $('#tourPrev').onclick = () => { ti = Math.max(0, ti - 1); placeTour(); };
  $('#tourSkip').onclick = endTour;
  $('#tourStart').onclick = startTour; $('#footTour').onclick = startTour;
  $('#tourLater').onclick = () => { invite.hidden = true; store.set('mi-toured', 1); };
  addEventListener('resize', () => { if (!tour.hidden) placeTour(); });
  tour.addEventListener('keydown', e => { if (e.key === 'Escape') endTour(); if (e.key === 'ArrowRight') $('#tourNext').click(); if (e.key === 'ArrowLeft') $('#tourPrev').click(); });
  if (!store.get('mi-toured', 0)) setTimeout(() => { if (tour.hidden && document.querySelector('#welcome').hidden) invite.hidden = false; }, wbShown ? 20000 : 5000);

  /* ==========================================================================
     v90 — games band, more games, daily treasure hunt, nudges, term explainer
     ========================================================================== */
  const FACTS = [
    'Your body is made of roughly 37 trillion cells.',
    'Adults have 206 bones. Babies are born with about 270, and some fuse as they grow.',
    'Your kidneys filter about 180 litres of fluid from your blood every day.',
    'Your heart pumps around 7,000 litres of blood a day.',
    'The lining of your stomach renews itself every few days.',
    'Your liver can grow back after part of it is removed.',
    'Washing hands with soap for 20 seconds removes most germs.',
    'You blink about 15 to 20 times a minute.',
    'A brisk 30-minute walk on most days lowers the risk of heart disease.',
    'The small intestine is about 6 metres long.',
    'Sleep is when the brain clears out waste made during the day.',
    'Most adults need 7 to 9 hours of sleep a night.'
  ];
  const fact = () => FACTS[Math.floor(Math.random() * FACTS.length)];

  /* ---------- the game window ---------- */
  const arcM = $('#arc'), arcBody = $('#arcBody');
  let again = null, breathT = 0, brA = null;
  // calm music for the breathing break, made in the browser (no audio file to download)
  const brStop = () => { if (!brA) return; const a = brA; brA = null; try { a.g.gain.setTargetAtTime(0, a.c.currentTime, .25); setTimeout(() => a.c.close(), 1200); } catch (e) {} };
  const brSound = () => {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    const c = new AC(), g = c.createGain(), f = c.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 650; g.gain.value = 0; f.connect(g); g.connect(c.destination);
    // a soft C major chord, slightly detuned so it breathes
    [[130.81, 0, .5, 'triangle'], [196, 4, .32, 'sine'], [261.63, -5, .22, 'sine'], [329.63, 6, .1, 'sine']].forEach(([hz, dt, v, t]) => {
      const o = c.createOscillator(), og = c.createGain(); o.type = t; o.frequency.value = hz; o.detune.value = dt; og.gain.value = v; o.connect(og); og.connect(f); o.start();
    });
    g.gain.setTargetAtTime(.08, c.currentTime, 1);
    const bell = hz => { const o = c.createOscillator(), b = c.createGain(), t = c.currentTime; o.type = 'sine'; o.frequency.value = hz; b.gain.setValueAtTime(0, t); b.gain.linearRampToValueAtTime(.045, t + .02); b.gain.exponentialRampToValueAtTime(.0001, t + 2.4); o.connect(b); b.connect(c.destination); o.start(); o.stop(t + 2.5); };
    const LV = { in: [.12, 1500, 659.25], hold: [.1, 1100, 783.99], out: [.055, 520, 523.25], rest: [.06, 620, 783.99] };
    return { c, g, phase(k) { const [v, fr, hz] = LV[k], t = c.currentTime; g.gain.setTargetAtTime(v, t, 1.1); f.frequency.setTargetAtTime(fr, t, 1.1); bell(hz); } };
  };
  const openArc = (title, html, replay) => { again = replay; clearInterval(breathT); brStop(); $('#arcT').textContent = title; arcBody.innerHTML = html; arcM.hidden = false; setTimeout(() => $('[data-aclose].icon-btn', arcM).focus({ preventScroll: true }), 50); };
  const closeArc = () => { arcM.hidden = true; arcBody.innerHTML = ''; clearInterval(breathT); brStop(); };
  arcM.addEventListener('click', e => { if (e.target.closest('[data-aclose]')) closeArc(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !arcM.hidden) closeArc(); });
  const bumpPlays = () => store.set('mi-plays', store.get('mi-plays', 0) + 1);
  const winArc = (msg, share) => {
    if (arcM.hidden) return;
    arcBody.insertAdjacentHTML('beforeend', `<div class="arc-win"><b>${msg}</b><p>${esc(fact())}</p><div><button class="btn" data-again>Play again</button><button class="btn line" data-sharewin>${ico('i-share')} Share</button></div></div>`);
    $('[data-again]', arcBody).onclick = () => again && again();
    $('[data-sharewin]', arcBody).onclick = (e) => shareItem(share, M, e.currentTarget);
    bumpPlays();
  };

  /* Memory match: six pairs of health icons */
  const MEM = ['i-heart', 'i-pill', 'i-apple', 'i-drop', 'i-brain', 'i-steth'];
  const playMemory = () => {
    const deck = [...MEM, ...MEM].sort(() => Math.random() - .5);
    openArc('Memory match', `<p class="arc-sub">Find the six pairs. <b id="memMoves">0 moves</b></p><div class="mem">${deck.map((k, i) => `<button class="mcard" data-k="${k}" aria-label="Card ${i + 1}"><span class="mf">${ico('i-help')}</span><span class="mb">${ico(k)}</span></button>`).join('')}</div>`, playMemory);
    let open = [], moves = 0, done = 0, lock = false;
    $('.mem', arcBody).addEventListener('click', e => {
      const c = e.target.closest('.mcard'); if (!c || lock || c.classList.contains('up')) return;
      c.classList.add('up'); open.push(c);
      if (open.length < 2) return;
      moves++; $('#memMoves').textContent = moves + ' moves';
      const [a, b] = open; open = [];
      if (a.dataset.k === b.dataset.k) { a.classList.add('ok'); b.classList.add('ok'); if (++done === MEM.length) setTimeout(() => winArc(`All pairs in ${moves} moves!`, `I matched all pairs in ${moves} moves on Medindia's Memory Match. Can you beat it?`), 350); }
      else { lock = true; setTimeout(() => { a.classList.remove('up'); b.classList.remove('up'); lock = false; }, 750); }
    });
  };

  /* Fact or myth: six quick claims */
  const MYTHS = [
    ['Cracking your knuckles causes arthritis.', false, 'Studies find no link. The pop is gas bubbles in the joint fluid.'],
    ['You lose most of your body heat through your head.', false, 'Your head loses heat like any other uncovered part of the body.'],
    ['Your heart beats about 1 lakh times a day.', true, 'At 70 beats a minute that is roughly 100,000 beats a day.'],
    ['Antibiotics cure the common cold.', false, 'Colds are caused by viruses. Antibiotics only work on bacteria.'],
    ['Sitting for long hours raises the risk of heart disease.', true, 'Long sitting is linked to heart disease and diabetes, even in people who exercise.'],
    ['Sugar makes children hyperactive.', false, 'Careful studies have not found this effect.'],
    ['Dentists advise brushing for two minutes, twice a day.', true, 'That is the standard advice from dental associations worldwide.'],
    ['Vitamin C stops you catching colds.', false, 'It may shorten a cold a little, but does not prevent colds in most people.'],
    ['Laughing can lower stress hormones.', true, 'A good laugh lowers cortisol and relaxes muscles for a while.'],
    ['You need to drink exactly 8 glasses of water a day.', false, 'Needs vary with weight, weather and activity. Food also gives you water.']
  ];
  const playMyth = () => {
    const set = MYTHS.slice().sort(() => Math.random() - .5).slice(0, 6); let i = 0, score = 0;
    openArc('Fact or myth?', '<div class="qbar"><i id="fmBar"></i></div><div id="fmBody" aria-live="polite"></div>', playMyth);
    const show = () => {
      $('#fmBar').style.width = (i / set.length * 100) + '%';
      if (i === set.length) return winArc(`You got ${score} of ${set.length} right`, `I scored ${score}/${set.length} on Medindia's Fact or Myth. Try it!`);
      const [q, truth, why] = set[i];
      $('#fmBody').innerHTML = `<p class="fm-q">“${esc(q)}”</p><div class="fm-btns"><button class="fm-b" data-a="1">${ico('i-check')} Fact</button><button class="fm-b myth" data-a="0">${ico('i-x')} Myth</button></div>`;
      $$('.fm-b', arcBody).forEach(b => b.onclick = () => {
        const ok = (b.dataset.a === '1') === truth; if (ok) score++;
        $('#fmBody').innerHTML = `<p class="fm-q">“${esc(q)}”</p><p class="fm-res ${ok ? 'ok' : 'no'}"><b>${ok ? 'Right!' : 'Not quite.'} It's a ${truth ? 'fact' : 'myth'}.</b> ${esc(why)}</p><button class="btn" id="fmNext">${i === set.length - 1 ? 'See score' : 'Next'} ${ico('i-arrow')}</button>`;
        $('#fmNext').onclick = () => { i++; show(); }; $('#fmNext').focus();
      });
    };
    show();
  };

  /* Word scramble: tap the letters in order */
  const WORDS = [['KIDNEY', 'Filters your blood'], ['INSULIN', 'Hormone that lowers blood sugar'], ['VITAMIN', 'You need small amounts every day'], ['PROTEIN', 'Builds and repairs muscle'], ['CALCIUM', 'Keeps bones strong'], ['LUNGS', 'Where oxygen enters your blood'], ['LIVER', 'Your largest internal organ'], ['FIBRE', 'Keeps digestion moving'], ['SPINE', 'Holds you upright'], ['PULSE', 'Your heartbeat, felt at the wrist']];
  const playScramble = () => {
    const set = WORDS.slice().sort(() => Math.random() - .5).slice(0, 5); let i = 0, score = 0;
    openArc('Word scramble', '<div class="qbar"><i id="wsBar"></i></div><div id="scBody" aria-live="polite"></div>', playScramble);
    const show = () => {
      $('#wsBar').style.width = (i / set.length * 100) + '%';
      if (i === set.length) return winArc(`${score} of ${set.length} words unscrambled`, `I unscrambled ${score}/${set.length} health words on Medindia. Your turn!`);
      const [w, clue] = set[i]; let mix; do { mix = w.split('').sort(() => Math.random() - .5); } while (mix.join('') === w);
      let ans = '';
      $('#scBody').innerHTML = `<p class="sc-clue">${ico('i-bulb')} ${clue}</p><div class="sc-ans" id="scAns">${w.split('').map(() => '<i></i>').join('')}</div><div class="sc-tiles">${mix.map((c, k) => `<button data-k="${k}">${c}</button>`).join('')}</div><div class="sc-act"><button class="btn line" id="scClr">Clear</button><button class="btn line" id="scSkip">Show answer</button></div>`;
      const slots = $$('#scAns i');
      const done = (ok) => { if (ok) score++; $('#scBody').insertAdjacentHTML('beforeend', `<p class="fm-res ${ok ? 'ok' : 'no'}"><b>${ok ? 'Nice!' : 'It was'} ${w}.</b></p>`); $$('.sc-tiles button, .sc-act button', arcBody).forEach(b => b.disabled = true); setTimeout(() => { if (arcM.hidden) return; i++; show(); }, 1300); };
      $$('.sc-tiles button', arcBody).forEach(b => b.onclick = () => {
        if (b.disabled) return; b.disabled = true; slots[ans.length].textContent = b.textContent; ans += b.textContent;
        if (ans.length === w.length) { if (ans === w) done(true); else { $('#scAns').classList.add('shake'); setTimeout(() => { $('#scAns').classList.remove('shake'); $('#scClr').click(); }, 500); } }
      });
      $('#scClr').onclick = () => { ans = ''; slots.forEach(s => s.textContent = ''); $$('.sc-tiles button', arcBody).forEach(b => b.disabled = false); };
      $('#scSkip').onclick = () => { slots.forEach((s, k) => s.textContent = w[k]); done(false); };
    };
    show();
  };

  /* Breathing break: four rounds of box breathing */
  const playBreathe = () => {
    let snd = store.get('mi-sound', true), running = false, step = 0;
    const sndLbl = () => `${ico('i-sound')}<span>Music ${snd ? 'on' : 'off'}</span>`;
    openArc('Breathing break', `<div class="br-box"><p class="arc-sub">Four rounds of box breathing. Tap the circle to begin, then follow it.</p>
      <div class="br"><svg class="br-fig" viewBox="0 0 200 200" fill="currentColor" aria-hidden="true"><circle cx="100" cy="38" r="17"/><path d="M76 64c8-6 40-6 48 0 10 8 14 30 16 52 2 16 10 24 22 30l-10 8c-16-4-30-14-34-30l-2 30H84l-2-30c-4 16-18 26-34 30l-10-8c12-6 20-14 22-30 2-22 6-44 16-52z"/><path d="M22 172c8-18 44-26 78-26s70 8 78 26c-6 10-40 14-78 14s-72-4-78-14z"/></svg>
      <button type="button" class="br-c" id="brC"><b id="brT">Tap to start</b></button></div>
      <p class="arc-sub" id="brN" aria-live="polite">Round 1 of 4</p>
      <div class="br-act"><button class="btn" id="brGo">Start</button><button type="button" class="br-snd" id="brSnd" aria-pressed="${snd}">${sndLbl()}</button></div></div>`, playBreathe);
    const PH = [['Breathe in', 'in'], ['Hold', 'hold'], ['Breathe out', 'out'], ['Hold', 'rest']];
    const tick = () => {
      if (step === 16) { clearInterval(breathT); running = false; brStop(); $('#brT').textContent = 'Well done'; $('#brC').className = 'br-c'; return winArc('You took a minute for yourself', 'I took a one-minute breathing break with Medindia. Try it.'); }
      const [t, c] = PH[step % 4]; $('#brT').textContent = t; $('#brC').className = 'br-c ' + c; $('#brN').textContent = `Round ${Math.floor(step / 4) + 1} of 4`;
      brA?.phase(c); step++;
    };
    const go = () => {
      if (running) return; running = true; $('#brGo').hidden = true;
      if (snd && !brA) brA = brSound();
      tick(); breathT = setInterval(tick, 4000);
    };
    $('#brGo').onclick = go; $('#brC').onclick = go;
    $('#brSnd').onclick = () => {
      snd = !snd; store.set('mi-sound', snd); const b = $('#brSnd'); b.setAttribute('aria-pressed', snd); b.innerHTML = sndLbl();
      if (!snd) brStop(); else if (running && !brA) brA = brSound();
    };
  };
  /* ---------- Daily treasure hunt: five gems hidden in the background, new spots every day ---------- */
  let seed = [...today].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  const hunt = store.get('mi-hunt', {});
  const H = hunt.d === today ? hunt : { d: today, found: [], days: hunt.days || 0 };
  const GEMS = ['news', 'hubs', 'learn', 'banner', 'watch', 'tools', 'consult', 'directories', 'play', 'reviews', 'trust', 'newsletter', 'more'].filter(id => document.getElementById(id)).sort(() => rnd() - .5).slice(0, 5);
  GEMS.forEach((id, i) => {
    const left = rnd() < .5, top = 22 + Math.round(rnd() * 60);
    document.getElementById(id).insertAdjacentHTML('beforeend', `<button class="gem${H.found.includes(i) ? ' got' : ''}" data-gem="${i}" style="${left ? 'left' : 'right'}:var(--gx);top:${top}%" aria-label="Hidden treasure">${ico('i-gem')}</button>`);
  });
  const huntUI = () => {
    const n = H.found.length;
    $('#arcHunt').innerHTML = `<span class="hp">${GEMS.map((_, i) => `<i class="${H.found.includes(i) ? 'on' : ''}">${ico('i-gem')}</i>`).join('')}</span><span>${n === GEMS.length ? 'All treasure found today. New gems tomorrow!' : `Treasure hunt: <b>${n} of ${GEMS.length}</b> gems found`}</span>${n < GEMS.length ? '<button data-play="hunt">Hint</button>' : ''}`;
  };
  const hintGem = () => {
    const g = $$('.gem:not(.got)')[0]; if (!g) return toast('You found every gem today!');
    window.__openAllSections?.(); g.scrollIntoView({ behavior: 'smooth', block: 'center' });
    g.classList.add('glow'); setTimeout(() => g.classList.remove('glow'), 6000);
  };
  document.addEventListener('click', e => {
    const g = e.target.closest('.gem'); if (!g || g.classList.contains('got')) return;
    const i = +g.dataset.gem; g.classList.add('got', 'burst'); H.found.push(i);
    if (H.found.length === GEMS.length) H.days = (H.days || 0) + 1;
    store.set('mi-hunt', H); huntUI();
    showNudge('i-gem', H.found.length === GEMS.length ? `All ${GEMS.length} gems found!` : `Treasure ${H.found.length} of ${GEMS.length}`, fact(), H.found.length === GEMS.length ? [['Share', (ev) => shareItem(`I found all ${GEMS.length} hidden gems on Medindia today!`, M, ev.currentTarget)], ['Play a game', playMyth]] : [['Next hint', hintGem], ['Keep looking']], true);
  });
  huntUI();

  /* ---------- Games band near the top: moving tiles, touch to stop ---------- */
  const ARC = [
    ['hunt', 'Treasure Hunt', '5 gems hidden in the page', 'i-gem', '#b86e00'],
    ['myth', 'Fact or Myth?', '6 quick health claims', 'i-help', '#c8102e'],
    ['memory', 'Memory Match', 'Six pairs of icons', 'i-grid', '#2c5aa0'],
    ['scramble', 'Word Scramble', 'Unscramble body words', 'i-shuffle', '#6b3fa0'],
    ['ws', 'Find the Words', 'Hidden health words', 'i-search', '#187681'],
    ['cw', 'Mini Crossword', 'Five clues', 'i-book', '#14305e'],
    ['game', 'Healthy or Not?', 'Eight foods, quick calls', 'i-apple', '#2f7d4f'],
    ['breathe', 'Breathing Break', 'One calm minute', 'i-wind', '#187681'],
    ['wheel', 'Wellness Wheel', 'Spin a daily challenge', 'i-star', '#b86e00'],
    ['heart', 'Catch the Heart', 'It runs. You catch.', 'i-heart', '#c8102e']
  ];
  const pick = ARC[1 + new Date().getDate() % (ARC.length - 1)][0];
  const arcTiles = ARC.map(([k, t, s, i, c]) => `<button class="atile" data-play="${k}" style="--c:${c}"><span class="arc-ico">${ico(i)}</span><span class="at"><b>${t}</b><small>${s}</small></span>${k === pick ? '<em>Today</em>' : ''}</button>`).join('');
  $('#arcRail').innerHTML = `<div class="mq" style="--dur:60s">${arcTiles}<span class="dup" inert aria-hidden="true" style="display:contents">${arcTiles}</span></div>`;
  holdable($('#arcRail'));
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-play]'); if (!g) return;
    ({ memory: playMemory, myth: playMyth, scramble: playScramble, breathe: playBreathe, hunt: hintGem })[g.dataset.play]?.();
  });

  /* ---------- Quick play: the raised heart in the phone bar, and the hearts between sections ---------- */
  const sheet = $('#playSheet');
  let psLast = null, psN = Math.floor(Math.random() * MYTHS.length);
  const psQuick = () => {
    const [q, truth, why] = MYTHS[psN++ % MYTHS.length];
    const head = `<span class="pill-k">Fact or myth?</span><p class="fm-q">“${esc(q)}”</p>`;
    $('#psQuick').innerHTML = head + `<div class="fm-btns"><button class="fm-b" data-a="1">${ico('i-check')} Fact</button><button class="fm-b myth" data-a="0">${ico('i-x')} Myth</button></div>`;
    $$('.fm-b', sheet).forEach(b => b.onclick = () => {
      const ok = (b.dataset.a === '1') === truth;
      $('#psQuick').innerHTML = head + `<p class="fm-res ${ok ? 'ok' : 'no'}"><b>${ok ? 'Right!' : 'Not quite.'} It's a ${truth ? 'fact' : 'myth'}.</b> ${esc(why)}</p><button class="btn line" id="psMore">Another one ${ico('i-arrow')}</button>`;
      $('#psMore').onclick = () => { psQuick(); $('.fm-b', sheet).focus(); }; $('#psMore').focus();
    });
  };
  $('#psGrid').innerHTML = ARC.map(([k, t, , i, c]) => `<button class="ps-g" data-play="${k}" style="--c:${c}"><span class="arc-ico">${ico(i)}</span><b>${t}</b></button>`).join('');
  // only these lock the page themselves; the game pop-ups do not, so the sheet must unlock when it hands over to one
  const anyDialog = () => $$('#viewer,#gs').some(d => !d.hidden);
  const openSheet = () => {
    psLast = document.activeElement; psQuick();
    sheet.hidden = false; document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => requestAnimationFrame(() => sheet.classList.add('show')));
    $('.fm-b', sheet).focus();
  };
  const closeSheet = (refocus) => {
    sheet.classList.remove('show');
    setTimeout(() => { sheet.hidden = true; if (!anyDialog()) document.body.style.overflow = ''; }, reduced() ? 0 : 220);
    if (refocus) psLast?.focus?.();
  };
  // a game tile closes the sheet; the page-wide [data-play] handlers then open the game itself
  sheet.addEventListener('click', e => { if (e.target.closest('[data-psclose]')) closeSheet(true); else if (e.target.closest('[data-play]')) closeSheet(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) closeSheet(true); });
  $('#bbPlay').addEventListener('click', openSheet);

  // the heart in each divider between sections is a real button: it pops, then quick play opens
  $$('main > section + section:not(#arcade)').forEach(s => s.insertAdjacentHTML('afterbegin', `<button class="sec-heart" aria-label="Quick game: fact or myth"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27.5S3.5 20 3.5 11.2A6.6 6.6 0 0 1 16 8.1a6.6 6.6 0 0 1 12.5 3.1C28.5 20 16 27.5 16 27.5Z"/><path class="pl" d="M16 12.4v8.2M11.9 16.5h8.2"/></svg></button>`));
  document.addEventListener('click', e => {
    const h = e.target.closest('.sec-heart'); if (!h) return;
    h.classList.remove('pop'); requestAnimationFrame(() => h.classList.add('pop'));
    setTimeout(openSheet, reduced() ? 0 : 280);
    setTimeout(() => h.classList.remove('pop'), 1400);
  });

  /* ---------- Ad slots: space is held in CSS so nothing jumps; an ad loads only when its slot is near ----------
     Fill in the AdSense publisher id and each slot's id to switch real ads on. Auto ads can run alongside. */
  const ADS = {
    client: '', // e.g. 'ca-pub-0000000000000000'
    slots: { 'home-after-news': '', 'home-after-quiz': '', 'home-after-tools': '', 'home-after-directories': '', 'home-before-newsletter': '', 'home-end': '' }
  };
  let adLib = false;
  const fillAd = (slot) => {
    const id = ADS.slots[slot.dataset.ad];
    if (!ADS.client || !id) { slot.classList.add('ad-demo'); return; } // prototype: shows the reserved space only
    if (!adLib) {
      adLib = true;
      const sc = document.createElement('script'); sc.async = true; sc.crossOrigin = 'anonymous';
      sc.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + ADS.client;
      document.head.appendChild(sc);
    }
    $('.ad-box', slot).innerHTML = `<ins class="adsbygoogle" style="display:block" data-ad-client="${ADS.client}" data-ad-slot="${id}" data-ad-format="${slot.classList.contains('ad-bb') ? 'horizontal' : 'auto'}" data-full-width-responsive="true"></ins>`;
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  };
  if ('IntersectionObserver' in window) {
    const aio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { aio.unobserve(en.target); fillAd(en.target); } }), { rootMargin: '600px 0px' });
    $$('.ad-slot').forEach(s => aio.observe(s));
  } else $$('.ad-slot').forEach(fillAd);
  // header "Games" button and the phone strip jump to the band
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-jump]'); if (!a) return; e.preventDefault();
    if (!$('#menu').hidden) $('[data-close-menu]')?.click();
    const t = document.getElementById(a.dataset.jump); t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    t.classList.remove('flash'); void t.offsetWidth; t.classList.add('flash');
  });
  $('#srTour').onclick = startTour;
  $('#menuTour').onclick = () => { $('[data-close-menu]')?.click(); setTimeout(startTour, 250); };

  /* ---------- Nudges: treasure hints, quick games and facts, now and then ---------- */
  const nudge = $('#nudge');
  let ngShown = 0, ngT;
  function showNudge(i, h, p, acts, force) {
    if (!force && (!arcM.hidden || !puz.hidden || !tip.hidden || !viewer.hidden || !$('#tour').hidden || !$('#welcome').hidden)) return false;
    $('#ngIco').innerHTML = ico(i); $('#ngH').textContent = h; $('#ngP').textContent = p;
    $('#ngAct').innerHTML = acts.map(([t], k) => `<button data-ng="${k}">${t}</button>`).join('');
    $$('#ngAct button').forEach((b, k) => b.onclick = (ev) => { hideNudge(); acts[k][1]?.(ev); });
    nudge.hidden = false; requestAnimationFrame(() => nudge.classList.add('show'));
    clearTimeout(ngT); ngT = setTimeout(hideNudge, 12000);
    return true;
  }
  function hideNudge() { nudge.classList.remove('show'); setTimeout(() => { nudge.hidden = true; }, 300); }
  $('#ngX').onclick = hideNudge;
  const NUDGES = [
    () => { const left = GEMS.length - H.found.length; return left ? ['i-gem', 'Treasure in the background', `${left} hidden ${left === 1 ? 'gem is' : 'gems are'} tucked into this page today. Each one holds a health fact.`, [['Give me a hint', hintGem], ['Later']]] : null; },
    () => ['i-help', 'Two-minute brain break', 'Fact or myth: six health claims. How many can you call right?', [['Play', playMyth], ['Not now']]],
    () => ['i-bulb', 'Did you know?', fact(), [['Another fact', () => setTimeout(() => showNudge('i-bulb', 'Did you know?', fact(), [['Thanks']], true), 350)], ['Thanks']]],
    () => ['i-grid', 'Memory match', 'Six pairs of health icons. Most people need about 12 moves.', [['Try it', playMemory], ['Later']]],
    () => ['i-wind', 'Feeling tense?', 'Take a one-minute breathing break, guided by a calm circle.', [['Breathe with me', playBreathe], ['Later']]]
  ];
  let ngI = 0;
  const nextNudge = () => {
    if (ngShown >= 5 || document.hidden) return setTimeout(nextNudge, 60000);
    let n = null, guard = 0; while (!n && guard++ < NUDGES.length) n = NUDGES[ngI++ % NUDGES.length]();
    if (n && showNudge(...n)) ngShown++;
    setTimeout(nextNudge, 140000);
  };
  setTimeout(nextNudge, 45000);
  // when the visitor switches tab, the tab title invites them back
  const baseTitle = document.title;
  document.addEventListener('visibilitychange', () => { document.title = document.hidden ? (H.found.length < GEMS.length ? 'Treasure is waiting… | Medindia' : 'Your daily brain break | Medindia') : baseTitle; });

  /* ---------- (i) Tap a medical term to see what it means ---------- */
  const TERMS = {
    HbA1c: ['HbA1c (glycated haemoglobin)', 'Shows your average blood sugar over the last 2–3 months. Below 5.7% is normal; 6.5% or more suggests diabetes.'],
    eGFR: ['eGFR (estimated glomerular filtration rate)', 'How well your kidneys filter blood, worked out from a creatinine blood test. 90 or above is normal.'],
    CKD: ['CKD (chronic kidney disease)', 'Kidney damage or weaker filtering that lasts three months or more. It is graded in five stages.'],
    dialysis: ['Dialysis', 'A treatment that filters the blood by machine when the kidneys can no longer do it well enough.'],
    BMI: ['BMI (body mass index)', 'Weight in kg divided by height in metres, squared. For Indian adults, 18.5–22.9 is the healthy range.'],
    PCOS: ['PCOS (polycystic ovary syndrome)', 'A common hormone condition that can cause irregular periods, acne, extra hair growth and weight gain.'],
    hypertension: ['Hypertension', 'Blood pressure that stays at 140/90 or higher. It often has no symptoms, so regular checks matter.'],
    cholesterol: ['Cholesterol', 'A fatty substance in the blood. Too much LDL, the "bad" cholesterol, can clog the arteries.'],
    COPD: ['COPD (chronic obstructive pulmonary disease)', 'A long-term lung disease that makes breathing hard, most often caused by smoking or smoke exposure.'],
    OCD: ['OCD (obsessive-compulsive disorder)', 'Unwanted repeated thoughts and urges to repeat actions, such as washing or checking, that take up time.'],
    dengue: ['Dengue', 'A viral fever spread by Aedes mosquitoes. Severe belly pain, vomiting or bleeding gums need urgent care.'],
    semaglutide: ['Semaglutide', 'A weekly injected medicine that lowers blood sugar and appetite, used for type 2 diabetes and weight loss.'],
    ombudsman: ['Insurance ombudsman', 'A free, independent official who settles complaints between you and your insurance company.'],
    SDG: ['SDGs (Sustainable Development Goals)', 'The United Nations goals for a fairer world by 2030. Goal 3 is good health and well-being.'],
    menopause: ['Menopause', 'When periods stop for good, usually between 45 and 55. Hot flushes and poor sleep are common.'],
    caregiving: ['Caregiving', 'Looking after someone who is ill, older or disabled. Carers need breaks and support too.'],
    metabolism: ['Metabolism', 'All the chemical processes that turn food into energy and keep your body running.']
  };
  const termKeys = Object.keys(TERMS);
  const termRe = new RegExp(`\\b(${termKeys.join('|')})\\b`, 'i');
  const usedTerms = new Set();
  const wrapTerms = (rootEl, repeat) => {
    const tw = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('a:not(.tile),button,h1,h2,label,script,style,.term,.mq,.rail,.dup,select,option,input,textarea,output,[aria-hidden="true"],.ghost,.term-pop,.share-float,nav') ? NodeFilter.FILTER_REJECT : termRe.test(n.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP });
    const nodes = []; while (tw.nextNode()) nodes.push(tw.currentNode);
    nodes.forEach(n => {
      const m = n.data.match(termRe); if (!m) return;
      const key = termKeys.find(k => k.toLowerCase() === m[1].toLowerCase());
      if (!repeat && usedTerms.has(key)) return; usedTerms.add(key);
      const after = n.splitText(m.index); after.splitText(m[1].length);
      const s = document.createElement('span'); s.className = 'term'; s.tabIndex = 0; s.setAttribute('role', 'button'); s.dataset.t = key; 
      s.innerHTML = `${esc(m[1])}<span class="sr-only"> (what does it mean?)</span><i aria-hidden="true">i</i>`; after.replaceWith(s);
    });
  };
  wrapTerms($('main'));
  // sections built later (as the visitor scrolls) get their terms marked too
  document.addEventListener('built', e => wrapTerms(e.target), true);

  // links that open a new tab say so: a small arrow people can see, and words a screen reader reads out
  const NEWTAB = '<svg class="newtab" viewBox="0 0 12 12" aria-hidden="true"><path d="M5 2H2v8h8V7M7 1.5h3.5V5M10.5 1.5 5.5 6.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="sr-only"> (opens in a new tab)</span>';
  const markNewTab = root => $$('a[target="_blank"]:not([data-nt])', root).forEach(a => {
    a.dataset.nt = '';
    const al = a.getAttribute('aria-label');
    if (al) a.setAttribute('aria-label', al + ' (opens in a new tab)');
    else if (a.textContent.trim()) a.insertAdjacentHTML('beforeend', NEWTAB);
  });
  markNewTab(document);
  document.addEventListener('built', e => markNewTab(e.target), true);
  const tPopEl = $('#termPop');
  const openTerm = (s) => {
    const [t, d] = TERMS[s.dataset.t]; $('#termT').textContent = t; $('#termD').textContent = d; $('#termL').href = SRCH + encodeURIComponent(s.dataset.t);
    tPopEl.hidden = false; const r = s.getBoundingClientRect(), w = tPopEl.offsetWidth, h = tPopEl.offsetHeight;
    tPopEl.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
    tPopEl.style.top = (r.bottom + h + 10 < innerHeight ? r.bottom + 8 : r.top - h - 8) + 'px';
  };
  document.addEventListener('click', e => {
    const s = e.target.closest('.term');
    if (s) { e.preventDefault(); e.stopPropagation(); openTerm(s); return; }
    if (!e.target.closest('#termPop')) tPopEl.hidden = true;
  }, true);
  document.addEventListener('keydown', e => { const s = e.target.closest?.('.term'); if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openTerm(s); } if (e.key === 'Escape') tPopEl.hidden = true; });
  addEventListener('scroll', () => { tPopEl.hidden = true; }, { passive: true });

  /* ==========================================================================
     v100 — moving H1, Google site search behind the lens, phone section dropdowns
     ========================================================================== */
  // moving H1: one line at a time; it sleeps when the hero is off-screen or the tab is hidden
  const hrSet = $('#hrSet');
  if (hrSet && !reduced()) {
    // only the first line is in the page source, so search engines see one clear H1
    hrSet.insertAdjacentHTML('beforeend', [['Health answers, ', 'reviewed by doctors'], ['Symptoms, drugs & nutrition, ', 'in one place'], ['Find doctors, hospitals & ', 'labs near you'], ['Free calculators for ', 'everyday health']].map(([a, b]) => `<span aria-hidden="true">${esc(a)}<em>${esc(b)}</em></span>`).join(''));
    const lines = $$(':scope > span', hrSet); let hi = 0, hVis = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { hVis = e.isIntersecting; }).observe(hrSet);
    setInterval(() => {
      if (!hVis || document.hidden) return;
      const cur = lines[hi]; hi = (hi + 1) % lines.length;
      cur.classList.remove('on'); cur.classList.add('off');
      setTimeout(() => cur.classList.remove('off'), 800);
      lines[hi].classList.add('on');
    }, 3800);
  }

  // Google site search (same search engine as medindia.net); its script loads only on the first tap
  const gs = $('#gs'), lensBtn = $('#lensBtn');
  let gsLoaded = false, gsFailed = false;
  // when Google's box can't work (page opened as a file, blocked, offline), a plain search field still does:
  // it opens Google limited to medindia.net in a new tab
  const gsFallback = (why) => {
    if (gsFailed) return; gsFailed = true;
    $('.gs-box', gs).innerHTML = `<form class="gs-fb" action="https://www.google.com/search" method="get" target="_blank" rel="noopener">
      <label for="gsFbQ" class="sr-only">Search Medindia with Google</label>
      <input type="hidden" name="as_sitesearch" value="medindia.net">
      <input id="gsFbQ" name="q" type="search" placeholder="Search Medindia…" autocomplete="off" required>
      <button class="btn" type="submit">${ico('i-search')}Search</button></form>`;
    $('#gsWait').hidden = false;
    $('#gsWait').innerHTML = `${why} Results open on Google in a new tab. Or <a href="${M}search-result.asp">use Medindia search</a>.`;
    $('.gs-fb', gs).addEventListener('submit', () => setTimeout(closeGs, 100));
    if (!gs.hidden) $('#gsFbQ').focus();
  };
  const gsReady = (tries = 0) => {
    if (gsFailed) return $('#gsFbQ')?.focus();
    const i = $('input.gsc-input', gs);
    if (i) { $('#gsWait').hidden = true; if (!gs.hidden) i.focus(); return; }
    if (tries < 60) setTimeout(() => gsReady(tries + 1), 150);
    else gsFallback('Google search is taking long to load.');
  };
  const openGs = () => {
    gs.hidden = false; document.body.style.overflow = 'hidden';
    if (gsLoaded) return gsReady();
    gsLoaded = true;
    // Google's box needs a web address (http/https); opened straight from a file it cannot reach its servers
    if (!/^https?:$/.test(location.protocol)) return gsFallback('Google search works once the page is on a website.');
    window.__gcse = { parsetags: 'onload', searchCallbacks: { web: { rendered: () => { const c = $('.gs-card', gs); if (c.scrollTop > 120) c.scrollTo({ top: 0, behavior: 'smooth' }); } } } };
    const s = document.createElement('script'); s.async = true;
    s.src = 'https://cse.google.com/cse.js?cx=006251122200401839306:xqepsetvscg';
    s.onerror = () => gsFallback('Google search could not load.');
    document.head.appendChild(s); gsReady();
  };
  function closeGs() { gs.hidden = true; document.body.style.overflow = ''; const sg = $('.gssb_c'); if (sg) sg.style.display = 'none'; lensBtn.focus({ preventScroll: true }); }
  lensBtn.addEventListener('click', openGs);
  gs.addEventListener('click', e => { if (e.target.closest('[data-gsclose]')) closeGs(); });
  // Escape: first closes Google's suggestion list if it is open, then the search box
  addEventListener('keydown', e => {
    if (e.key !== 'Escape' || gs.hidden) return;
    const sg = $('.gssb_c'); if (sg && getComputedStyle(sg).display !== 'none') { sg.style.display = 'none'; return; }
    closeGs();
  });

  // phones & tablets: a section chip opens everything inside it, right under the strip
  // the strip scrolls sideways: show where you are, and an arrow to the rest
  const mnav = $('.mnav');
  if (mnav) {
    const more = document.createElement('button'); more.type = 'button'; more.className = 'mnav-more'; more.setAttribute('aria-label', 'More sections'); more.innerHTML = ico('i-right'); mnav.append(more);
    more.addEventListener('click', () => mnav.scrollBy({ left: mnav.clientWidth * .7, behavior: reduced() ? 'auto' : 'smooth' }));
    const upd = () => {
      const max = mnav.scrollWidth - mnav.clientWidth;
      mnav.style.setProperty('--w', Math.min(1, mnav.clientWidth / mnav.scrollWidth).toFixed(3));
      mnav.style.setProperty('--p', max > 0 ? (mnav.scrollLeft / max).toFixed(3) : 0);
      mnav.classList.toggle('fits', max <= 1); mnav.classList.toggle('end', mnav.scrollLeft >= max - 4);
    };
    mnav.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
    // first visit only: slide the strip a little and back, so it is clear there is more
    if (!store.get('mi-nudge', false) && !reduced()) onLoad(() => setTimeout(() => {
      if (!mnav.offsetParent || mnav.scrollLeft > 0 || mnav.classList.contains('fits')) return;
      store.set('mi-nudge', true); mnav.scrollBy({ left: 90, behavior: 'smooth' }); setTimeout(() => mnav.scrollTo({ left: 0, behavior: 'smooth' }), 800);
    }, 1800));
  }
  const mnavP = $('#mnavPanel');
  const mnavLinks = $$('.mnav a[data-mega]');
  const closeMnav = () => { mnavP.hidden = true; mnavLinks.forEach(x => { x.classList.remove('open'); x.setAttribute('aria-expanded', 'false'); }); };
  mnavLinks.forEach(a => {
    a.setAttribute('aria-haspopup', 'true'); a.setAttribute('aria-expanded', 'false'); a.setAttribute('aria-controls', 'mnavPanel');
    a.addEventListener('click', e => {
      e.preventDefault();
      if (a.classList.contains('open')) return closeMnav();
      closeMnav(); a.classList.add('open'); a.setAttribute('aria-expanded', 'true');
      const [label, url] = MEGA[a.dataset.mega];
      mnavP.innerHTML = `<div class="mnp-top"><b>${esc(label)}</b><a class="more" href="${M + url}">Open all ${ico('i-arrow')}</a></div><div class="mnp-in">${groupsHTML(a.dataset.mega)}</div>`;
      mnavP.hidden = false; mnavP.scrollTop = 0;
      a.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    });
  });
  document.addEventListener('click', e => { if (!mnavP.hidden && !e.target.closest('.mnav, #mnavPanel')) closeMnav(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !mnavP.hidden) closeMnav(); });
  mqMobile.addEventListener('change', closeMnav);

  /* ---------- Daily tip notifications (switch lives in the heart pop-up) ---------- */
  const pushSw = $('#pushSw'), pushNote = $('#pushNote');
  const canPush = 'Notification' in window;
  const pushOn = () => canPush && Notification.permission === 'granted' && store.get('mi-push', false);
  // daily notification: a tip, a treasure invite, a fact or a game, in turn
  const PUSH = [() => ['Medindia: your health tip', TIPS[Math.floor(Math.random() * TIPS.length)]], () => ['Treasure is hidden on Medindia', 'Five new gems are tucked into the home page today. Each one holds a health fact.'], () => ['Did you know?', fact()], () => ['Two-minute brain break', 'Fact or Myth, Memory Match and Word Scramble are waiting on Medindia.']];
  const sendTip = () => { try { const k = store.get('mi-push-n', 0), [t, b] = PUSH[k % PUSH.length](); const n = new Notification(t, { body: b, icon: 'https://images.medindia.net/logos/logo.png', tag: 'mi-tip' }); n.onclick = () => { focus(); n.close(); }; store.set('mi-push-n', k + 1); store.set('mi-push-last', today); } catch (e) {} };
  const syncPush = () => {
    pushSw.setAttribute('aria-checked', pushOn());
    if (!canPush) { pushSw.disabled = true; pushNote.textContent = 'This browser does not support notifications'; }
    else if (Notification.permission === 'denied') pushNote.textContent = 'Notifications are blocked in your browser settings';
    else pushNote.textContent = pushOn() ? 'On: one tip a day on this device' : 'One gentle reminder a day on this device';
  };
  pushSw.addEventListener('click', async () => {
    if (!canPush) return;
    if (pushOn()) { store.set('mi-push', false); toast('Daily tip notifications are off'); return syncPush(); }
    const p = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
    if (p === 'granted') { store.set('mi-push', true); sendTip(); toast('Done! Here is your first tip.'); }
    else toast('Notifications were not allowed');
    syncPush();
  });
  syncPush();
  if (pushOn() && store.get('mi-push-last', '') !== today) setTimeout(sendTip, 60000);

  /* =================== Light DOM: moving-row copies arrive just before they are needed =================== */
  if ('IntersectionObserver' in window) {
    // watched per section: sections far down are not laid out yet (content-visibility), so the section is what has a size
    const held = new Map();
    $$('main .dup, #arcade .dup').forEach(d => {
      const box = d.parentElement; if (!box) return;
      const sec = box.closest('section') || box;
      if (!held.has(sec)) held.set(sec, []);
      const mark = document.createComment('dup'); d.replaceWith(mark); held.get(sec).push([mark, d, box]);
    });
    const dio = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      const sec = en.target, boxes = new Set();
      (held.get(sec) || []).forEach(([m, d, box]) => { m.replaceWith(d); boxes.add(box); });
      held.delete(sec); dio.unobserve(sec);
      boxes.forEach(box => {
        box.dispatchEvent(new Event('dups'));
        const rail = box.classList.contains('film') ? box : box.closest('.film'); rail && rail.dispatchEvent(new Event('dups'));
      });
    }), { rootMargin: '400px 0px' });
    held.forEach((_, sec) => dio.observe(sec));
  }

  /* =================== Entrance reveal =================== */
  if ('IntersectionObserver' in window && !reduced()) {
    const els = $$('.block .sec-head, .calc, .counter, .consult-copy, .dirs, .trust-row, .rev-card');
    els.forEach(el => el.classList.add('rv'));
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
  }
})();
