/* =========================================================
   Medindia redesign — round 4 additions
   Intro, ghost photography everywhere, moving rails (quick tools,
   news "movie", tools, launches, polls), games, databases,
   side favourites rail, click ripple, odd-grid balancing.
   Depends on window.MI exposed by app.js.
   ========================================================= */
(() => {
  'use strict';
  const M = window.MI;
  if (!M) return;
  const { $, $$, icon, store, toast, pic, favBtn, shareBtn, motionOK, WS } = M;
  const root = document.documentElement;
  const CI = 'https://www.medindia.net/patients/calculators/images/300_250/';
  const esc = (s) => String(s).replace(/"/g, '&quot;');

  /* ---------------- 1. Page-load intro (~3 s, once per visit) ---------------- */
  const intro = $('#intro');
  if (root.classList.contains('intro-on') && intro) {
    try { sessionStorage.setItem('mi-intro', '1'); } catch (e) {}
    const end = () => { intro.classList.add('out'); root.classList.remove('intro-on'); setTimeout(() => intro.remove(), 900); };
    const t = setTimeout(end, 2900);
    $('#introSkip').onclick = () => { clearTimeout(t); end(); };
    // a soft heartbeat + rising chime, synthesised (no audio file). Browsers block sound
    // until the visitor interacts, so if it's blocked we offer a one-tap "sound" button.
    const chime = (ctx) => {
      const now = ctx.currentTime, out = ctx.createGain(); out.gain.value = .16; out.connect(ctx.destination);
      const beat = (t0, f) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(f * .6, t0 + .18); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.9, t0 + .02); g.gain.exponentialRampToValueAtTime(.001, t0 + .25); o.connect(g).connect(out); o.start(t0); o.stop(t0 + .3); };
      beat(now + .35, 90); beat(now + .55, 70); beat(now + 1.15, 90); beat(now + 1.35, 70);
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => { const o = ctx.createOscillator(), g = ctx.createGain(), t0 = now + 1.5 + i * .14; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.35, t0 + .04); g.gain.exponentialRampToValueAtTime(.001, t0 + 1.3); o.connect(g).connect(out); o.start(t0); o.stop(t0 + 1.4); });
    };
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        const ctx = new AC();
        const play = () => ctx.resume().then(() => { chime(ctx); $('#introSound').hidden = true; });
        if (ctx.state === 'running') chime(ctx);
        else { ctx.resume().then(() => ctx.state === 'running' ? chime(ctx) : ($('#introSound').hidden = false)).catch(() => ($('#introSound').hidden = false)); setTimeout(() => { if (ctx.state !== 'running') $('#introSound').hidden = false; }, 200); }
        $('#introSound').onclick = play;
      }
    } catch (e) {}
  } else if (intro) intro.remove();

  /* ---------------- 2. Ghost photography in every light section ---------------- */
  const ghostPool = ['go-green-eat-better-nature-healthy-eating.jpg', 'lemon-blueberries-oranges-fruit-nutrition-comparison.jpg', 'how-old-is-your-body-age-fitness-tests.jpg', 'diwali-family-love-togetherness-festival.jpg', 'chai-biscuits-breakfast-daily-health-effects.jpg', 'daytime-nap-brain-health-benefits.jpg', 'how-much-cheese-is-safe-to-eat.jpg', 'working-12-hours-a-day-brain-health-effects.jpg', 'newspaper-wrapped-food-safety-fssai-warning.jpg'];
  $$('main > section.block').forEach((sec, n) => {
    if (sec.classList.contains('band-ink') || sec.querySelector(':scope > .ghost')) return;
    const g = document.createElement('div');
    g.className = 'ghost ghost-auto ' + (n % 2 ? 'g-left' : 'g-right');
    g.setAttribute('aria-hidden', 'true');
    const pick = [0, 1, 2].map(k => ghostPool[(n * 2 + k) % ghostPool.length]);
    g.innerHTML = pick.map(f => `<img src="${WS + f}" alt="" loading="lazy" decoding="async">`).join('');
    sec.prepend(g);
    const imgs = $$('img', g); let k = 0; imgs[0].classList.add('on');
    if (motionOK()) setInterval(() => { imgs[k].classList.remove('on'); k = (k + 1) % imgs.length; imgs[k].classList.add('on'); }, 6500 + n * 700);
  });

  /* ---------------- 3. Most-used tools: two slowly moving rows ---------------- */
  const qtools = [
    ['BMI Calculator', 'i-scale', 'brand', '#tools'], ['Symptom Checker', 'i-thermo', 'accent', '#directories'], ['Find a Doctor', 'i-steth', 'leaf', '#directories'],
    ['Drug Info', 'i-pill', 'plum', '#directories'], ['Consult Online', 'i-video', 'brand', '#consult'], ['Due Date', 'i-baby', 'sun', '#tools'],
    ['Dengue Check', 'i-bug', 'accent', '#tools'], ['Ask Medi', 'i-sparkle', 'leaf', 'chat'], ['Calorie Counter', 'i-apple', 'leaf', '#directories'],
    ['Biological Age', 'i-hourglass', 'plum', '#tools'], ['Diabetes Risk', 'i-drop', 'brand', '#tools'], ['Heart Risk', 'i-heart', 'accent', '#tools'],
    ['Nutrition Facts', 'i-apple', 'sun', '#directories'], ['Find Hospital', 'i-hospital', 'leaf', '#directories'], ['Lab Tests', 'i-test', 'plum', '#directories'],
    ['Insurance', 'i-umbrella', 'brand', '#directories']
  ];
  const qt = ([t, i, c, h], dup) => `<a class="qt" href="${h === 'chat' ? '#' : h}"${h === 'chat' ? ' data-chat' : ''}${dup ? ' tabindex="-1" aria-hidden="true"' : ''}><span class="qi" style="background:var(--${c}-soft);color:var(--${c === 'sun' ? 'ink' : c})">${icon(i)}</span>${t}</a>`;
  const qA = qtools.slice(0, 8), qB = qtools.slice(8);
  $('#quickGrid').outerHTML = `<div class="quick-rows" id="quickGrid">${[qA, qB].map((row, r) => `<div class="qrow${r ? ' back' : ''}">${row.map(x => qt(x)).join('')}${row.map(x => qt(x, true)).join('')}</div>`).join('')}</div>`;
  document.addEventListener('click', (e) => { const a = e.target.closest('[data-chat]'); if (a) { e.preventDefault(); M.toggleChat(true); } });

  /* ---------------- 4. News, reports, articles play like a film ---------------- */
  Object.entries(M.feeds).forEach(([k, list]) => {
    const box = $(`[data-feed="${k}"]`); if (!box) return;
    box.innerHTML = `
      <article class="card news-lead movie" data-id="${k}0">
        <div class="actions">${favBtn()}${shareBtn()}</div>
        <div class="media">${list.map((n, i) => `<div class="art ${n.art} frame${i ? '' : ' on'}">${pic(n.img)}</div>`).join('')}<span class="now">${icon('i-play')} Now showing</span></div>
        <div class="body"><span class="tag lead-tag"></span><h3><a href="#" class="lead-t"></a></h3><p class="lead-d"></p><ul class="pts lead-pts"></ul>
          <div class="foot">${icon('i-shield')} Medically reviewed · <span class="lead-ago"></span></div>
          <a href="#" class="btn btn-primary btn-sm lead-read">Read story ${icon('i-arrow')}</a></div>
        <div class="upnext" aria-label="More headlines"><b>More headlines</b><div class="upnext-mask"><div class="upnext-track">${(() => { const all = Object.values(M.feeds).flat().filter(n => !list.includes(n)); const h = all.map(n => `<a href="#">${icon('i-arrow-up-right')}${n.t}</a>`).join(''); return h + h.replace(/<a /g, '<a tabindex="-1" aria-hidden="true" '); })()}</div></div></div>
      </article>
      <div class="news-list playlist" role="list">${list.map((n, i) => `
        <article class="news-row${i ? '' : ' on'}" role="listitem" data-id="${k}${i}" data-i="${i}">
          <span class="thumb art ${n.art}">${pic(n.img)}</span>
          <div><span class="cat">${n.c}</span><h3><a href="#">${n.t}</a></h3><small style="color:var(--muted)">${n.ago}</small></div>
          ${favBtn()}<i class="prog"></i>
        </article>`).join('')}
        <a href="#" class="view-all" style="align-self:flex-end;margin-top:.3rem">View all ${icon('i-arrow')}</a>
      </div>`;
    const lead = $('.news-lead', box), rows = $$('.news-row', box), frames = $$('.frame', box);
    let cur = 0, timer;
    const show = (i) => {
      cur = i; const n = list[i];
      frames.forEach((f, j) => f.classList.toggle('on', j === i));
      rows.forEach((r, j) => { r.classList.toggle('on', j === i); const p = $('.prog', r); p.style.animation = 'none'; void p.offsetWidth; p.style.animation = ''; });
      const body = $('.body', lead); body.classList.remove('swap'); void body.offsetWidth; body.classList.add('swap');
      $('.lead-tag', lead).textContent = n.c; $('.lead-t', lead).textContent = n.t;
      $('.lead-d', lead).textContent = n.d || 'Read the full story, reviewed by our medical team, with what it means for you and your family.';
      $('.lead-pts', lead).innerHTML = (n.pts || []).map(x => `<li>${icon('i-check-c')}${x}</li>`).join('');
      $('.lead-ago', lead).textContent = n.ago; lead.dataset.id = k + i; M.updateSavedUI();
      clearTimeout(timer); if (motionOK()) timer = setTimeout(() => show((cur + 1) % list.length), 6500);
    };
    rows.forEach((r, i) => r.addEventListener('click', (e) => { if (e.target.closest('.fav')) return; e.preventDefault(); show(i); }));
    box.addEventListener('mouseenter', () => { clearTimeout(timer); box.classList.add('hold'); });
    box.addEventListener('mouseleave', () => { box.classList.remove('hold'); show(cur); });
    show(0);
  });

  /* ---------------- 5. Tools & calculators: moving rails (live counter stays still) ---------------- */
  const tools = [
    ['Biological Age Test', 'Is your body older than your birthday?', CI + 'biological-age-calculator.jpg', 'i-hourglass', 'New'],
    ['Drug Side Effects by Country', 'Reports, data and how each country tracks them', CI + 'drug-side-effects-by-country.jpg', 'i-globe', 'New'],
    ['Conception Date Calculator', 'Work back from your due date', CI + 'conception-date-calculator.jpg', 'i-cal'],
    ['Dengue Symptom Checker & Risk Assessment', 'Know the warning signs early', CI + 'dengue-symptom-checker.jpg', 'i-bug', 'Seasonal'],
    ['Calorie Calculator', 'Daily calories for your goal', '', 'i-apple'], ['Ovulation Calculator', 'Your most fertile days', '', 'i-cal'],
    ['Diabetes Risk Calculator', 'Your 10-year risk in 2 minutes', '', 'i-drop'], ['Heart Attack Risk', 'Know your numbers', '', 'i-heart'],
    ['Ideal Weight Calculator', 'A healthy range for your height', '', 'i-scale'], ['Pregnancy Due Date', 'Week-by-week timeline', '', 'i-baby'],
    ['Waist-Hip Ratio', 'A better clue than BMI alone', '', 'i-activity'], ['Child Growth Chart', 'Height and weight percentiles', '', 'i-baby'],
    ['Body Fat Calculator', 'Estimate from simple measurements', '', 'i-scale'], ['Sleep Calculator', 'When to sleep to wake fresh', '', 'i-moon']
  ];
  const tints = ['brand', 'leaf', 'accent', 'plum', 'sun'];
  const toolCard = ([t, s, img, i, badge], n, dup) => `
    <article class="tcard" data-id="tool${n}"${dup ? ' aria-hidden="true"' : ''}>
      <div class="tmedia ${img ? '' : 'tint-' + tints[n % tints.length]}">${img ? pic(img) : `<span class="tbig">${icon(i)}</span>`}<span class="ti">${icon(i)}</span>${badge ? `<span class="tbadge">${badge}</span>` : ''}</div>
      <div class="tbody"><h3><a href="#"${dup ? ' tabindex="-1"' : ''}>${t}</a></h3><span>${s}</span></div>
      <div class="actions">${favBtn()}${shareBtn()}</div>
    </article>`;
  const tA = tools.slice(0, 7), tB = tools.slice(7);
  $('#toolRails').innerHTML = [tA, tB].map((row, r) => `<div class="trow${r ? ' back' : ''}">${row.map((x, j) => toolCard(x, r * 7 + j)).join('')}${row.map((x, j) => toolCard(x, r * 7 + j, true)).join('')}</div>`).join('');

  /* ---------------- 6. Polls & surveys carousel ---------------- */
  // demo seed counts — replace with live results from the polling backend
  const polls = [
    { q: 'Which Breast Pump Would You Choose?', o: ['Wearable Pump', 'Double Electric', 'Manual Pump', 'Still Deciding'], c: [41, 54, 20, 26], tag: 'Poll' },
    { q: 'How many hours do you sleep on a work night?', o: ['Under 5', '5–6 hours', '7–8 hours', 'More than 8'], c: [18, 47, 52, 9], tag: 'Poll' },
    { q: 'Where do you look first for health information?', o: ['Search engine', 'My doctor', 'Health websites', 'Family & friends'], c: [44, 31, 38, 15], tag: 'Survey' },
    { q: 'How often do you check your blood pressure?', o: ['Every month', 'Once a year', 'Only when unwell', 'Never'], c: [22, 35, 40, 19], tag: 'Survey' }
  ];
  const myVotes = store.get('mi-polls', {});
  let pi = 0, pollT;
  const poll = $('#poll');
  poll.insertAdjacentHTML('beforeend', `<div class="poll-nav"><button class="icon-btn" id="pPrev" aria-label="Previous poll">${icon('i-left')}</button><div class="poll-dots" id="pDots">${polls.map(() => '<i></i>').join('')}</div><button class="icon-btn" id="pNext" aria-label="Next poll">${icon('i-right')}</button></div>`);
  function renderPoll2(i, dir = 1) {
    pi = (i + polls.length) % polls.length; const P = polls[pi], mine = myVotes[pi];
    const counts = P.c.map((v, j) => v + (mine === j ? 1 : 0)), tot = counts.reduce((a, b) => a + b, 0);
    $('.tag', poll).textContent = P.tag; $('#pollQ').textContent = P.q;
    $('#pollOpts').innerHTML = P.o.map((o, j) => { const pc = Math.round(counts[j] / tot * 100); return `<button class="poll-opt ${mine === j ? 'mine' : ''}" data-pv="${j}" ${mine !== undefined ? 'disabled' : ''}><i style="width:${mine !== undefined ? pc : 0}%"></i><span>${mine === j ? '✓ ' : ''}${o}</span>${mine !== undefined ? `<span class="pc">${pc}%</span>` : ''}</button>`; }).join('');
    $('#pollNote').textContent = mine !== undefined ? 'Thanks — your answer is counted.' : 'Tap an option. Your answer is anonymous.';
    $$('#pDots i').forEach((d, j) => d.classList.toggle('on', j === pi));
    poll.classList.remove('slide-l', 'slide-r'); void poll.offsetWidth; poll.classList.add(dir > 0 ? 'slide-l' : 'slide-r');
    $$('[data-pv]', poll).forEach(b => b.onclick = () => { myVotes[pi] = +b.dataset.pv; store.set('mi-polls', myVotes); renderPoll2(pi, 0); toast('Vote counted'); });
    clearTimeout(pollT); if (motionOK()) pollT = setTimeout(() => renderPoll2(pi + 1), 9000);
  }
  $('#pPrev').onclick = () => renderPoll2(pi - 1, -1);
  $('#pNext').onclick = () => renderPoll2(pi + 1, 1);
  poll.addEventListener('mouseenter', () => clearTimeout(pollT));
  poll.addEventListener('mouseleave', () => renderPoll2(pi, 0));
  renderPoll2(0, 0);

  /* ---------------- 7. Just launched rail + games ---------------- */
  const launches = [
    ['Spin the Wellness Wheel', 'A daily healthy challenge in one spin', M.IMG + 'wellness-wheel/og-wellness-wheel.png', 'New', '#play'],
    ['Biological Age Test', 'Find out how old your body really is', CI + 'biological-age-calculator.jpg', 'New', '#tools'],
    ['Drug Side Effects by Country', 'Global reporting data, explained', CI + 'drug-side-effects-by-country.jpg', 'New', '#tools'],
    ['Mastering Diabetes — free eBook', 'A complete guide to self-care', M.MI + 'images/common/ebook/1920_500/mastering-diabetes.png', 'Free', '#'],
    ['Live World Births & Deaths Counter', 'Watch the world change, live', CI + 'live-births-and-deaths-counter.jpg', 'Live', '#tools'],
    ['Dengue Symptom Checker', 'Seasonal risk check in 2 minutes', CI + 'dengue-symptom-checker.jpg', 'Updated', '#tools'],
    ['Healthy or Not? — food game', 'Test your food sense in 8 rounds', '', 'Game', 'game']
  ];
  const launchCard = ([t, s, img, b, h], n, dup) => `
    <article class="launch" data-id="launch${n}"${dup ? ' aria-hidden="true"' : ''}>
      <div class="lmedia ${img ? '' : 'tint-sun'}">${img ? pic(img) : `<span class="tbig">${icon('i-apple')}</span>`}<span class="lbadge b-${b.toLowerCase()}">${b}</span></div>
      <div class="lbody"><h3><a href="${h === 'game' ? '#' : h}"${h === 'game' ? ' data-game' : ''}${dup ? ' tabindex="-1"' : ''}>${t}</a></h3><span>${s}</span></div>
      <div class="actions">${favBtn()}${shareBtn()}</div>
    </article>`;
  $('#launchTrack').innerHTML = launches.map((x, n) => launchCard(x, n)).join('') + launches.map((x, n) => launchCard(x, n, true)).join('');

  const games = [
    ['Healthy or Not?', 'Eight foods. Can you tell which ones are good for you?', 'i-apple', 'leaf', 'game'],
    ['Spin the Wellness Wheel', 'One small healthy challenge a day. Build a streak.', 'i-wheel', 'brand', 'wheel'],
    ['Catch the Heart', 'A little heart runs across the page. Catch it for a tip!', 'i-heart', 'accent', 'heart'],
    ['Daily Heart Quiz', 'Five questions with answers explained by doctors.', 'i-bulb', 'plum', 'quiz']
  ];
  $('#gamesGrid').innerHTML = games.map(([t, d, i, c, a], n) => `
    <button class="game reveal d${n}" data-play="${a}">
      <span class="gi" style="background:var(--${c}-soft);color:var(--${c})">${icon(i)}</span>
      <b>${t}</b><span>${d}</span><em>Play ${icon('i-arrow')}</em>
    </button>`).join('');
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-play], [data-game]'); if (!g) return;
    e.preventDefault();
    const a = g.dataset.play || 'game';
    if (a === 'game') openGame();
    if (a === 'wheel') $('#play').scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (a === 'heart') { M.runHeart(); toast('Look out — the heart is running! Catch it.'); }
    if (a === 'quiz') { $('#t-quiz').click(); $('#news').scrollIntoView({ behavior: 'smooth' }); }
  });

  // Healthy or Not? mini-game
  const foods = [
    ['Roasted chana', '🫘', true, 'High in protein and fibre — a great evening snack.'],
    ['Packaged fruit juice', '🧃', false, 'Most have added sugar and no fibre. Eat the whole fruit instead.'],
    ['Curd / dahi', '🥣', true, 'Probiotics support your gut and digestion.'],
    ['Samosa', '🥟', false, 'Deep-fried refined flour. Fine occasionally, not every day.'],
    ['Sprouts salad', '🥗', true, 'Packed with vitamins, fibre and plant protein.'],
    ['Diet soda', '🥤', false, 'Zero calories, but water or buttermilk is a better habit.'],
    ['Coconut water', '🥥', true, 'Natural electrolytes — good after sweating.'],
    ['Biscuits with chai', '🍪', false, 'Refined flour, sugar and fat add up quickly.'],
    ['Ragi dosa', '🫓', true, 'Millet rich in calcium and fibre.'],
    ['Instant noodles', '🍜', false, 'Very high in salt, low in nutrients.'],
    ['Guava', '🍐', true, 'More vitamin C than an orange, and lots of fibre.'],
    ['Fried chips', '🍟', false, 'High in salt and fat, easy to over-eat.']
  ];
  const gm = $('#gameModal');
  let round = 0, score = 0, deck = [];
  function openGame() {
    deck = foods.slice().sort(() => Math.random() - .5).slice(0, 8); round = 0; score = 0;
    gm.classList.add('open'); gm.setAttribute('aria-hidden', 'false'); gameRound();
  }
  function closeGame() { gm.classList.remove('open'); gm.setAttribute('aria-hidden', 'true'); }
  function gameRound() {
    $('#gameRound').textContent = `${Math.min(round + 1, 8)} / 8`; $('#gameScore').textContent = `Score ${score}`;
    $('#gameBar').style.width = (round / 8 * 100) + '%';
    if (round >= 8) {
      $('#gameBody').innerHTML = `<div class="g-end"><div class="g-emoji">${score >= 6 ? '🏆' : '💪'}</div><h3>You scored ${score} / 8</h3><p>${score >= 6 ? 'Food-smart! Share it and challenge a friend.' : 'Good start — every swap counts.'}</p><div class="g-btns"><button class="btn btn-primary" id="gShare">${icon('i-share')} Share score</button><button class="btn btn-ghost" id="gAgain">${icon('i-refresh')} Play again</button></div></div>`;
      $('#gShare').onclick = () => M.shareNative(`I scored ${score}/8 on Medindia's Healthy or Not? game!`);
      $('#gAgain').onclick = openGame; return;
    }
    const [name, emo, ok, why] = deck[round];
    $('#gameBody').innerHTML = `<div class="g-card" id="gCard"><div class="g-emoji">${emo}</div><h3>${name}</h3></div>
      <div class="g-btns"><button class="btn btn-primary" data-a="1">${icon('i-check')} Healthy</button><button class="btn btn-ghost" data-a="0">${icon('i-x')} Not so much</button></div><p class="g-why" id="gWhy"></p>`;
    $$('[data-a]', gm).forEach(b => b.onclick = () => {
      const right = (b.dataset.a === '1') === ok; if (right) score++;
      $('#gCard').classList.add(b.dataset.a === '1' ? 'fly-r' : 'fly-l');
      $$('[data-a]', gm).forEach(x => x.disabled = true);
      $('#gWhy').innerHTML = `<b>${right ? 'Correct!' : 'Not quite.'}</b> ${why} <button class="btn btn-primary btn-sm" id="gNext" style="display:flex;margin-top:.7rem">${round === 7 ? 'See score' : 'Next'} ${icon('i-arrow')}</button>`;
      $('#gameScore').textContent = `Score ${score}`;
      $('#gNext').onclick = () => { round++; gameRound(); }; $('#gNext').focus();
    });
  }
  $$('[data-gclose]').forEach(b => b.onclick = closeGame);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeGame(); });

  /* ---------------- 8. Databases ---------------- */
  const dbs = [
    ['Nutrition Facts Database', 'Calories, protein, vitamins and minerals for everyday Indian and global foods.', 'i-apple', 'leaf', 'Search a food, e.g. ragi', ['Banana', 'Paneer', 'Ragi', 'Brown rice']],
    ['Drug Database', 'Brands, prices, dosage, side effects and interactions.', 'i-pill', 'brand', 'Search a medicine', ['Paracetamol', 'Metformin', 'Atorvastatin']],
    ['Symptoms Database', 'What a symptom could mean, and when to see a doctor.', 'i-thermo', 'accent', 'Search a symptom', ['Headache', 'Chest pain', 'Fatigue']],
    ['Health Insurance Database', 'Compare plans, cover, waiting periods and claims.', 'i-umbrella', 'plum', 'Search plans or insurers', ['Family floater', 'Senior citizen', 'Critical illness']]
  ];
  $('#dbGrid').innerHTML = dbs.map(([t, d, i, c, ph, ex], n) => `
    <form class="db-card reveal d${n}" style="--c:var(--${c});--cs:var(--${c}-soft)" onsubmit="event.preventDefault();MI.toast('Searching the ${t}…')">
      <span class="dbi">${icon(i)}</span>
      <h3>${t}</h3><p>${d}</p>
      <label class="db-search"><span class="sr-only">${ph}</span>${icon('i-search')}<input placeholder="${esc(ph)}"><button class="icon-btn" aria-label="Search">${icon('i-arrow')}</button></label>
      <div class="db-ex">${ex.map(x => `<button type="button" class="chip" onclick="this.form.querySelector('input').value='${x}';MI.toast('Looking up ${x}…')">${x}</button>`).join('')}</div>
    </form>`).join('');

  /* ---------------- 9. Side rail: favourites ---------------- */
  const pageId = 'page-home';
  const syncRail = () => {
    const s = M.getSaved(), on = s.some(x => x.id === pageId);
    $('#railFav').setAttribute('aria-pressed', on); $('#railFav').classList.toggle('on', on);
    $('#railCount').hidden = !s.length; $('#railCount').textContent = s.length;
  };
  $('#railFav').onclick = () => {
    const s = M.getSaved(), on = s.some(x => x.id === pageId);
    M.setSaved(on ? s.filter(x => x.id !== pageId) : [{ id: pageId, t: 'Medindia — Home', art: 'art-1' }, ...s]);
    toast(on ? 'Removed from favourites' : 'Page added to favourites'); syncRail();
  };
  $('#railSaved').onclick = () => M.openDrawer('savedDrawer');
  new MutationObserver(syncRail).observe($('#savedCount'), { childList: true, attributes: true, characterData: true, subtree: true });
  syncRail();

  /* ---------------- 10. Click ripple (mild feedback everywhere) ---------------- */
  const rippleSel = '.btn, .chip, .qt, .icon-btn, [role="tab"], .card, .tile, .dir, .db-card, .game, .sb, .reel, .launch, .tcard, .explore, .news-row, .poll-opt, .az button, .ring';
  document.addEventListener('pointerdown', (e) => {
    if (!motionOK()) return;
    const el = e.target.closest(rippleSel); if (!el) return;
    const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
    const s = document.createElement('span'); s.className = 'ripple';
    Object.assign(s.style, { width: d + 'px', height: d + 'px', left: (e.clientX - r.left - d / 2) + 'px', top: (e.clientY - r.top - d / 2) + 'px' });
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.classList.add('has-ripple'); el.appendChild(s); setTimeout(() => s.remove(), 650);
  });

  /* ---------------- 11. Balance odd-numbered grids (no empty holes) ---------------- */
  const gridSel = '.dir-grid, .explore-grid, .db-grid, .games-grid, .pillars, .nl-grid, .mini-cards, .tips-grid, .trust-stats, .more-grid';
  function balance() {
    $$(gridSel).forEach(g => {
      const kids = [...g.children].filter(k => getComputedStyle(k).display !== 'none');
      kids.forEach(k => k.style.gridColumn = '');
      const cols = getComputedStyle(g).gridTemplateColumns.split(' ').filter(Boolean).length;
      const rem = kids.length % cols;
      if (cols > 1 && rem) kids[kids.length - 1].style.gridColumn = `span ${cols - rem + 1}`;
    });
  }
  balance(); addEventListener('resize', () => { clearTimeout(balance.t); balance.t = setTimeout(balance, 150); });

  /* ---------------- 12. Reveal anything rendered after app.js set up its observer ---------------- */
  const io2 = new IntersectionObserver((ents) => ents.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io2.unobserve(e.target); } }), { rootMargin: '0px 0px -5% 0px', threshold: .05 });
  $$('.reveal:not(.in)').forEach(el => io2.observe(el));

  /* ---------------- 13. Phone: condition hubs glide slowly sideways ---------------- */
  const glide = (el, ms) => {
    let t, paused = false;
    const step = () => {
      if (!paused && matchMedia('(max-width: 720px)').matches && motionOK() && el.scrollWidth > el.clientWidth + 4) {
        const card = el.firstElementChild, w = card ? card.getBoundingClientRect().width + 12 : el.clientWidth * .7;
        if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) el.scrollTo({ left: 0, behavior: 'smooth' });
        else el.scrollBy({ left: w, behavior: 'smooth' });
      }
      t = setTimeout(step, ms);
    };
    ['touchstart', 'pointerdown', 'mouseenter'].forEach(ev => el.addEventListener(ev, () => { paused = true; }, { passive: true }));
    ['touchend', 'mouseleave'].forEach(ev => el.addEventListener(ev, () => { setTimeout(() => { paused = false; }, 4000); }, { passive: true }));
    t = setTimeout(step, ms);
  };
  glide($('.bento'), 3200);
  glide($('#dirGrid'), 3600);

  M.updateSavedUI();
})();
