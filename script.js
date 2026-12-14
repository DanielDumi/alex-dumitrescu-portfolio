(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const fmt = (t) => { t = Math.max(0, t | 0); return `${(t / 60) | 0}:${String(t % 60).padStart(2, '0')}`; };
  const fill = (i) => i.style.setProperty('--p', `${(i.value - i.min) / ((i.max - i.min) || 1) * 100}%`);
  const ICON = {
    play: '<path class="i-play" d="M8 5.5v13l10.5-6.5z"/><path class="i-pause" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/>',
    mute: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path class="i-wave" d="M15 9a4.2 4.2 0 0 1 0 6M17.5 6.5a7.8 7.8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path class="i-x" d="M15.5 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    full: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="1.9"/>',
  };

  /* only one thing makes sound at a time */
  const hushOthers = (me) => {
    $$('video').forEach((v) => {
      if (v === me) return;
      if (v.id === 'pv') { if (!v.muted) $('#snd').click(); }
      else if (!v.paused && !v.muted) v.pause();
    });
  };

  /* ---------- hero: the edit suite ---------- */
  const ads = [
    ['H1_547', 'Number', "You logged 547 trades. Do you know what they're telling you?", 'Opens on the animated trade counter from the promo.'],
    ['H2_question', 'Question', 'Which setup is losing you money?', 'Opens on the question being typed into the AI coach.'],
    ['H3_overload', 'Pain', "Spreadsheets. Screenshots. Notes. Still no idea what's working?", 'Opens on a storm of app screens, frozen just before the drop.'],
    ['H4_ai_judge', 'UGC', "I let AI judge my last trade. It didn't go easy on me.", "Opens on Vision AI grading a real chart, in a creator's voice."],
  ];
  const body = [[6, 8, 'Logo on the drop'], [8, 13.5, 'Equity, calendar'], [13.5, 19, 'Coach finds −22R'], [19, 23, 'Vision AI'], [23, 26, 'Psych coach'], [26, 30, 'Button', 1]];
  const LEN = 30;
  const g = $('#grid'), pv = $('#pv'), snd = $('#snd'), mon = $('.monitor');

  $('#ruler').innerHTML = [0, 6, 12, 18, 24, 30].map((s) => `<span style="left:${s / LEN * 100}%">00:${String(s).padStart(2, '0')}</span>`).join('')
    + Array.from({ length: 29 }, (_, i) => `<i style="left:${(i + 1) / LEN * 100}%"></i>`).join('');
  g.insertAdjacentHTML('beforeend',
    ads.map((a, i) => `<div class="tn">V${i + 1}</div><div class="lane lane--op"><button class="clip op" type="button" data-i="${i}" aria-pressed="${i === 0}">${a[1]}</button></div>`).join('')
    + `<div class="tn">Body</div><div class="lane lane--body">${body.map(([a, b, t, c]) => `<div class="clip${c ? ' cta' : ''}" style="left:${a / LEN * 100}%;width:${(b - a) / LEN * 100}%" title="${t}">${t}</div>`).join('')}</div><div class="ph" id="ph" aria-hidden="true"></div>`);
  const ph = $('#ph'), tc = $('#tc');
  let cur = 0;

  const show = (i) => {
    cur = i;
    const a = ads[i];
    $('#hq').textContent = a[2];
    $('#hd').textContent = a[3];
    $('#mtag').textContent = `V${i + 1} · ${a[1]}`;
    const dl = $('#dl');
    dl.href = `ads-full/NexTrade_9x16_${a[0]}.mp4`;
    $$('.op', g).forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
    $$('.lane--op', g).forEach((l, k) => l.classList.toggle('is-dim', k !== i));
  };
  show(0);
  $$('.op', g).forEach((b) => b.addEventListener('click', () => {
    const i = +b.dataset.i;
    if (i === cur) { pv.currentTime = 0; pv.play().catch(() => {}); return; }
    show(i);
    const m = pv.muted;
    pv.src = `v/nx-${ads[i][0]}.mp4`;
    pv.poster = `img/p-nx-${ads[i][0]}.webp`;
    pv.muted = m;
    pv.play().catch(() => {});
  }));

  snd.addEventListener('click', () => {
    pv.muted = !pv.muted;
    if (!pv.muted) { hushOthers(pv); pv.currentTime = 0; pv.play().catch(() => {}); }
    snd.textContent = pv.muted ? 'Sound on' : 'Mute';
    snd.setAttribute('aria-pressed', String(!pv.muted));
  });
  pv.addEventListener('click', () => (pv.paused ? pv.play().catch(() => {}) : pv.pause()));
  $('#safe').addEventListener('click', (e) => {
    const on = mon.classList.toggle('is-safe');
    e.currentTarget.setAttribute('aria-pressed', String(on));
  });

  // the playhead: draws from the video, and drags the video when you grab it
  const laneBox = () => { const l = $('.lane', g); return { x: l.offsetLeft, w: l.clientWidth }; };
  const tick = () => {
    const t = pv.currentTime || 0;
    const { x, w } = laneBox();
    ph.style.transform = `translateX(${x - 1 + w * Math.min(t, LEN) / LEN}px)`;
    const f = Math.floor((t % 1) * 30);
    tc.textContent = `00:00:${String(Math.floor(t)).padStart(2, '0')}:${String(f).padStart(2, '0')}`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  let scrubbing = false, wasPaused = true;
  const scrubTo = (e) => {
    const r = $('.lane', g).getBoundingClientRect();
    const k = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    pv.currentTime = k * LEN;
  };
  g.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.op')) return;
    const r = $('.lane', g).getBoundingClientRect();
    if (e.clientX < r.left - 4) return;
    scrubbing = true; wasPaused = pv.paused; pv.pause();
    g.setPointerCapture(e.pointerId);
    scrubTo(e);
  });
  g.addEventListener('pointermove', (e) => { if (scrubbing) scrubTo(e); });
  const endScrub = () => { if (!scrubbing) return; scrubbing = false; if (!wasPaused) pv.play().catch(() => {}); };
  g.addEventListener('pointerup', endScrub);
  g.addEventListener('pointercancel', endScrub);

  /* ---------- the player, for every other video ---------- */
  $$('[data-player]').forEach((vp) => {
    const v = $('video', vp);
    v.removeAttribute('controls');
    vp.insertAdjacentHTML('beforeend', `
      <button class="vp__big glass" type="button" aria-label="Play ${v.getAttribute('aria-label') || 'video'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg></button>
      <span class="vp__badge" aria-hidden="true">Preview, muted</span>
      <div class="vp__bar glass" role="group" aria-label="Video controls">
        <button class="vb vb--play" type="button" aria-label="Play"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON.play}</svg></button>
        <span class="vp__time">0:00</span>
        <input class="vp__seek" type="range" min="0" max="100" step="0.05" value="0" aria-label="Seek">
        <button class="vb vb--mute" type="button" aria-label="Mute"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON.mute}</svg></button>
        <button class="vb vb--full" type="button" aria-label="Full screen"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON.full}</svg></button>
      </div>`);
    const seek = $('.vp__seek', vp), time = $('.vp__time', vp);
    let started = false, idleT;

    const start = () => {
      started = true;
      vp.classList.remove('is-preview');
      vp.classList.add('is-on');
      v.muted = false; vp.classList.remove('is-muted');
      if (v.dataset.previewing) { v.currentTime = 0; delete v.dataset.previewing; }
      v.play().catch(() => {});
    };
    const toggle = () => (!started ? start() : v.paused ? v.play().catch(() => {}) : v.pause());
    $('.vp__big', vp).addEventListener('click', start);
    $('.vb--play', vp).addEventListener('click', toggle);
    v.addEventListener('click', toggle);
    $('.vb--mute', vp).addEventListener('click', () => { v.muted = !v.muted; vp.classList.toggle('is-muted', v.muted); });
    $('.vb--full', vp).addEventListener('click', () => {
      if (document.fullscreenElement) return document.exitFullscreen();
      if (vp.requestFullscreen) vp.requestFullscreen().catch(() => {});
      else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
    });
    v.addEventListener('loadedmetadata', () => { seek.max = v.duration; });
    v.addEventListener('timeupdate', () => {
      if (!started) return;
      seek.value = v.currentTime; fill(seek);
      time.textContent = `${fmt(v.currentTime)} / ${fmt(v.duration || 0)}`;
    });
    seek.addEventListener('input', () => { v.currentTime = +seek.value; fill(seek); });
    v.addEventListener('play', () => { vp.classList.add('is-playing'); $('.vb--play', vp).setAttribute('aria-label', 'Pause'); if (started && !v.muted) hushOthers(v); idle(); });
    v.addEventListener('pause', () => { vp.classList.remove('is-playing', 'is-idle'); $('.vb--play', vp).setAttribute('aria-label', 'Play'); });
    v.addEventListener('volumechange', () => { if (started && !v.muted && !v.paused) hushOthers(v); });
    const idle = () => {
      vp.classList.remove('is-idle'); clearTimeout(idleT);
      if (!v.paused) idleT = setTimeout(() => vp.classList.add('is-idle'), 2200);
    };
    ['pointermove', 'pointerdown', 'focusin', 'keydown'].forEach((ev) => vp.addEventListener(ev, idle));
    vp.addEventListener('keydown', (e) => {
      if (!started || e.target.matches('input')) return;
      if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); }
      if (e.key === 'ArrowRight') v.currentTime += 5;
      if (e.key === 'ArrowLeft') v.currentTime -= 5;
    });

    // music-video cards play a silent preview while you hover them
    if ('preview' in vp.dataset) {
      vp.addEventListener('pointerenter', () => {
        if (started || !fine.matches || reduce.matches) return;
        v.muted = true; v.dataset.previewing = 1;
        vp.classList.add('is-preview');
        v.play().catch(() => {});
      });
      vp.addEventListener('pointerleave', () => {
        if (started || !v.dataset.previewing) return;
        v.pause(); vp.classList.remove('is-preview');
      });
    }
  });

  /* ---------- motion transfer: a muted loop while it is on screen ---------- */
  const mt = $('.mt__vid video');
  new IntersectionObserver(([e]) => {
    if (reduce.matches) return;
    if (e.isIntersecting) { mt.preload = 'auto'; mt.play().catch(() => {}); } else mt.pause();
  }, { threshold: .4 }).observe(mt);

  /* ---------- the before / after ---------- */
  const ba = $('#ba'), range = $('.ba__range', ba);
  const setX = () => ba.style.setProperty('--x', `${range.value}%`);
  const dragTo = (e) => { const r = ba.getBoundingClientRect(); range.value = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)); setX(); };
  ba.addEventListener('pointerdown', (e) => {
    e.preventDefault(); range.focus({ preventScroll: true });
    ba.setPointerCapture(e.pointerId); dragTo(e);
    const move = (ev) => dragTo(ev);
    const up = () => { ba.removeEventListener('pointermove', move); ba.removeEventListener('pointerup', up); ba.removeEventListener('pointercancel', up); };
    ba.addEventListener('pointermove', move); ba.addEventListener('pointerup', up); ba.addEventListener('pointercancel', up);
  });
  range.addEventListener('input', setX);

  /* ---------- references ---------- */
  $('#refs').innerHTML = [1, 2, 6, 9, 12, 13].map((n) => `<img src="img/ref-${n}.webp" alt="Reference image ${n}" loading="lazy" decoding="async">`).join('');

  /* ---------- workflow ---------- */
  const steps = [['Plan', 'Pick the format and plan every shot from the script, timed to the music.'], ['Images first', 'Cast, sets, product and storyboard, all approved as stills before any video.'], ['Video', 'Animate the approved frames. Check product shape, faces, hands, lip sync, morphing and stray text.'], ['Fix cheap', 'Trim, cover or patch before re-rolling. At most three re-rolls, each with the fault written into the prompt.'], ['Cut', 'The agent cuts on the beat or the words, with captions, music, end card and four openers.'], ['QC', 'A contact sheet for every version, the 9:16 safe zone, loudness and every join.'], ['Deliver', 'Named files in the launch folder. Minor revisions back the same day.'], ['Learn', 'What the results and the notes say goes into the next brief.']];
  $('#steps').innerHTML = steps.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('');

  /* ---------- cost ---------- */
  const cost = [['TWO SIDES music video', 'Two 45 s renders; the flaw patched for free', 360], ['Look and motion tests', 'Ten GPT Image stills, four Hailuo clips', 57.5], ['Chrome Heart, Alter', 'Rendered on free generations', 0], ['Motion transfer test', 'Free Genjutsu run', 0], ['NexTrade ad, 4 openers', 'Real screen recordings, nothing generated', 0]];
  const bars = $('#bars');
  bars.innerHTML = cost.map(([a, b, c]) => {
    const w = c / 360 * 100, out = w < 22;
    return `<div class="cost__row"><div><b>${a}</b><small>${b}</small></div><div class="track"><div class="fill" style="--w:${w}%"></div><em class="${out ? 'out' : ''}" style="${out ? `left:calc(${w}% + 12px)` : ''}">${c} credits</em></div></div>`;
  }).join('');
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { bars.classList.add('is-in'); o.disconnect(); } }, { threshold: .3 }).observe(bars);
  const week = [['1', 'product promo, 2 min 25 s'], ['3', 'music videos, 45 s each'], ['1', 'anime re-cut'], ['4', 'ad versions, 9:16'], ['2', 'websites']];
  $('#week').innerHTML = week.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('');

  /* ---------- nav: mark the section you are in ---------- */
  const nav = $('#nav');
  let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - lastY) > 6) { nav.classList.toggle('is-away', y > lastY && y > innerHeight * .5); lastY = y; }
  }, { passive: true });
  nav.addEventListener('focusin', () => nav.classList.remove('is-away'));
  const links = $$('.nav a[href^="#"]:not(.nav__name)');
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => a.setAttribute('aria-current', String(a.getAttribute('href') === `#${e.target.id}`)));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['ads', 'music', 'workflow', 'cost', 'contact'].forEach((id) => io.observe(document.getElementById(id)));

  /* ---------- contact ---------- */
  const cp = $('#copy');
  cp.addEventListener('click', () => navigator.clipboard.writeText('danieldumi14@yahoo.com').then(() => { cp.textContent = 'Email copied'; setTimeout(() => (cp.textContent = 'Copy email'), 2500); }, () => { cp.textContent = 'danieldumi14@yahoo.com'; }));
})();
