/**
 * Floating Music Box & Bacaan al-Quran Player (Zero-Dependency WebPWA Module)
 * Uses host theme CSS variables (--bg-surface, --bg-elevated, --gold, --emerald, etc.)
 * and automatically pauses when Arabic TTS playback dispatches `pwa:pause-music`.
 */
(function () {
  'use strict';

  const TRACKS = [
    {
      id: 'lau-kana',
      category: 'music',
      title: 'Lau K\u0101na Bainan\u0101 al-\u1e24ab\u012bb',
      subtitle: 'Alunan Selawat \u00b7 Syahdu & Menenangkan',
      src: './audio/lau-kana-bainana-al-habib.mp3',
    },
    {
      id: 'ya-habibal',
      category: 'music',
      title: 'Y\u0101 \u1e24ab\u012bbal Qalb\u012b (Flute)',
      subtitle: 'Instrumental Seruling \u00b7 Tenang & Mendalam',
      src: './audio/ya-habibal-qalbi-flute.mp3',
    },
    {
      id: 'fetih-1453',
      category: 'music',
      title: 'Fetih 1453 \u00b7 Sultan al-Fateh',
      subtitle: 'Soundtrack Instrumental \u00b7 Semangat & Perjuangan',
      src: './audio/fetih-1453-soundtrack.mp3',
    },
    {
      id: 'baqarah-25m',
      category: 'quran',
      title: 'Surah al-Baqarah (0\u201325 Minit)',
      subtitle: 'Syeikh Mishary Rashid al-Afasy \u00b7 Bacaan al-Quran',
      src: './audio/surah-al-baqarah-25m.mp3',
    },
  ];

  const appScope = (window.PWA_MUSIC_SCOPE || location.pathname.replace(/[^a-z0-9]/gi, '_') || 'pwa').slice(-36);
  const LS_KEY = 'pwa_music_box_v1_' + appScope;
  const LS_BQ_TIME = 'pwa_baqarah_time_v1_' + appScope;

  function loadPref() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return { trackId: TRACKS[0].id, vol: 0.55, loopMode: 'playlist' };
      const p = JSON.parse(raw);
      return {
        trackId: TRACKS.some((t) => t.id === p.trackId) ? p.trackId : TRACKS[0].id,
        vol: typeof p.vol === 'number' && p.vol >= 0 && p.vol <= 1 ? p.vol : 0.55,
        loopMode: p.loopMode === 'single' ? 'single' : 'playlist',
      };
    } catch (_) {
      return { trackId: TRACKS[0].id, vol: 0.55, loopMode: 'playlist' };
    }
  }

  function savePref(pref) {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(pref));
    } catch (_) {}
  }

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function injectStyles() {
    if (document.getElementById('pwa-music-box-style')) return;
    const style = document.createElement('style');
    style.id = 'pwa-music-box-style';
    style.textContent = `
      .pwa-mbox-root {
        position: fixed;
        bottom: 14px;
        left: 14px;
        z-index: 950;
        max-width: calc(100vw - 28px);
        font-family: var(--font-sans, 'Plus Jakarta Sans', system-ui, sans-serif);
      }
      @media print {
        .pwa-mbox-root { display: none !important; }
      }
      .pwa-mbox-panel {
        width: 338px;
        max-width: calc(100vw - 28px);
        margin-bottom: 10px;
        border-radius: 18px;
        overflow: hidden;
        background: var(--bg-surface, rgba(24, 34, 48, 0.96));
        border: 1px solid var(--border-strong, rgba(223, 186, 99, 0.42));
        color: var(--text-main, #f8fafc);
        box-shadow: var(--shadow-lg, 0 24px 52px rgba(0, 0, 0, 0.48));
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
      }
      .pwa-mbox-panel[hidden] { display: none; }
      .pwa-mbox-crown {
        height: 3px;
        width: 100%;
        background: linear-gradient(90deg, var(--emerald, #3ecf9b), var(--gold, #dfba63), var(--emerald, #3ecf9b));
      }
      .pwa-mbox-head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 8px;
        padding: 12px 14px 10px;
        border-bottom: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.12));
      }
      .pwa-mbox-meta { min-width: 0; flex: 1; }
      .pwa-mbox-cat-row {
        display: flex;
        align-items: center;
        gap: 7px;
      }
      .pwa-mbox-badge {
        display: inline-block;
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        border: 1px solid var(--border-strong, rgba(223, 186, 99, 0.35));
        background: rgba(223, 186, 99, 0.14);
        color: var(--gold, #dfba63);
      }
      .pwa-mbox-badge.is-quran {
        border-color: rgba(16, 185, 129, 0.42);
        background: rgba(16, 185, 129, 0.16);
        color: #34d399;
      }
      html[data-theme="light"] .pwa-mbox-badge.is-quran,
      html[data-theme="sepia"] .pwa-mbox-badge.is-quran {
        color: #065f46;
        background: rgba(5, 150, 105, 0.12);
      }
      .pwa-mbox-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--gold, #dfba63);
        flex-shrink: 0;
      }
      .pwa-mbox-dot.is-playing {
        background: #10b981;
        box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.28);
      }
      .pwa-mbox-title {
        margin: 5px 0 1px;
        font-size: 0.9rem;
        font-weight: 700;
        color: var(--text-main);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pwa-mbox-sub {
        margin: 0;
        font-size: 0.72rem;
        color: var(--text-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pwa-mbox-icon-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        border-radius: 9px;
        border: 1px solid var(--border-subtle);
        background: var(--bg-elevated, rgba(255, 255, 255, 0.06));
        color: var(--text-secondary);
        cursor: pointer;
        flex-shrink: 0;
      }
      .pwa-mbox-icon-btn:hover {
        border-color: var(--gold);
        color: var(--gold);
      }
      .pwa-mbox-seek-wrap {
        padding: 10px 14px 4px;
      }
      .pwa-mbox-range {
        width: 100%;
        cursor: pointer;
        accent-color: var(--gold, #dfba63);
      }
      .pwa-mbox-times {
        display: flex;
        justify-content: space-between;
        font-size: 0.68rem;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--text-muted);
        margin-top: 2px;
      }
      .pwa-mbox-controls {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 8px 14px;
      }
      .pwa-mbox-transport {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .pwa-mbox-play-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 34px;
        padding: 0 14px;
        border-radius: 10px;
        border: 1px solid var(--gold, #dfba63);
        background: linear-gradient(135deg, rgba(223, 186, 99, 0.28), rgba(16, 185, 129, 0.22));
        color: var(--text-main);
        font-size: 0.78rem;
        font-weight: 700;
        cursor: pointer;
      }
      .pwa-mbox-play-btn:hover {
        filter: brightness(1.1);
      }
      .pwa-mbox-loop-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 5px 9px;
        border-radius: 8px;
        border: 1px solid var(--border-subtle);
        background: var(--bg-elevated);
        color: var(--text-secondary);
        font-size: 0.69rem;
        font-weight: 700;
        cursor: pointer;
      }
      .pwa-mbox-loop-btn.is-single {
        border-color: var(--gold);
        color: var(--gold);
        background: rgba(223, 186, 99, 0.14);
      }
      .pwa-mbox-vol-row {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 4px 14px 10px;
        border-bottom: 1px solid var(--border-subtle);
      }
      .pwa-mbox-vol-pct {
        width: 34px;
        text-align: right;
        font-size: 0.69rem;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--text-muted);
      }
      .pwa-mbox-err {
        margin: 0;
        padding: 6px 14px;
        font-size: 0.72rem;
        color: #fb7185;
        background: rgba(225, 29, 72, 0.12);
      }
      .pwa-mbox-err[hidden] { display: none; }
      .pwa-mbox-list-wrap {
        max-height: 204px;
        overflow-y: auto;
        padding: 8px 10px 10px;
      }
      .pwa-mbox-list-hdr {
        font-size: 0.66rem;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--text-muted);
        padding: 2px 6px 6px;
      }
      .pwa-mbox-track-btn {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 7px 9px;
        margin-bottom: 4px;
        border-radius: 10px;
        border: 1px solid transparent;
        background: transparent;
        color: var(--text-main);
        text-align: left;
        cursor: pointer;
      }
      .pwa-mbox-track-btn:hover {
        background: var(--bg-elevated);
        border-color: var(--border-subtle);
      }
      .pwa-mbox-track-btn.is-active {
        background: rgba(223, 186, 99, 0.15);
        border-color: var(--border-strong, var(--gold));
      }
      .pwa-mbox-tinfo { min-width: 0; flex: 1; }
      .pwa-mbox-tname {
        font-size: 0.77rem;
        font-weight: 700;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pwa-mbox-tsub {
        font-size: 0.67rem;
        color: var(--text-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pwa-mbox-ttag {
        flex-shrink: 0;
        font-size: 9px;
        font-weight: 800;
        text-transform: uppercase;
        padding: 2px 6px;
        border-radius: 999px;
        background: rgba(223, 186, 99, 0.16);
        color: var(--gold);
      }
      .pwa-mbox-ttag.is-quran {
        background: rgba(16, 185, 129, 0.16);
        color: #34d399;
      }
      html[data-theme="light"] .pwa-mbox-ttag.is-quran,
      html[data-theme="sepia"] .pwa-mbox-ttag.is-quran {
        color: #065f46;
      }
      .pwa-mbox-pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 8px 14px;
        border-radius: 999px;
        border: 1px solid var(--border-strong, rgba(223, 186, 99, 0.48));
        background: var(--bg-surface, rgba(22, 34, 46, 0.94));
        color: var(--text-main, #f8fafc);
        font-size: 0.78rem;
        font-weight: 700;
        cursor: pointer;
        box-shadow: var(--shadow-lg, 0 12px 28px rgba(0, 0, 0, 0.4));
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        transition: transform 0.15s ease, border-color 0.15s ease;
      }
      .pwa-mbox-pill:hover {
        transform: translateY(-1px);
        border-color: var(--gold);
      }
      .pwa-mbox-pill-label {
        max-width: 190px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    `;
    document.head.appendChild(style);
  }

  function initMusicBox() {
    if (document.getElementById('pwaMusicBoxRoot')) return;
    injectStyles();

    const pref = loadPref();
    let trackIdx = Math.max(0, TRACKS.findIndex((t) => t.id === pref.trackId));
    let vol = pref.vol;
    let muted = false;
    let loopMode = pref.loopMode;
    let isOpen = false;
    let isPlaying = false;
    let lastSavedTime = 0;

    const root = document.createElement('div');
    root.id = 'pwaMusicBoxRoot';
    root.className = 'pwa-mbox-root';
    root.setAttribute('role', 'region');
    root.setAttribute('aria-label', 'Music Box dan Bacaan al-Quran');

    root.innerHTML = `
      <audio id="pwaMboxAudio" preload="none"></audio>
      <div class="pwa-mbox-panel" id="pwaMboxPanel" hidden>
        <div class="pwa-mbox-crown"></div>
        <div class="pwa-mbox-head">
          <div class="pwa-mbox-meta">
            <div class="pwa-mbox-cat-row">
              <span class="pwa-mbox-badge" id="pwaMboxCatBadge">Music Box</span>
              <span class="pwa-mbox-dot" id="pwaMboxPanelDot" aria-hidden="true"></span>
            </div>
            <h4 class="pwa-mbox-title" id="pwaMboxTitle"></h4>
            <p class="pwa-mbox-sub" id="pwaMboxSub"></p>
          </div>
          <button type="button" class="pwa-mbox-icon-btn" id="pwaMboxCloseBtn" aria-label="Kecilkan Music Box" title="Kecilkan">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </button>
        </div>
        <div class="pwa-mbox-seek-wrap">
          <input type="range" class="pwa-mbox-range" id="pwaMboxSeek" min="0" max="100" step="1" value="0" aria-label="Kedudukan masa audio">
          <div class="pwa-mbox-times">
            <span id="pwaMboxCurTime">00:00</span>
            <span id="pwaMboxDurTime">--:--</span>
          </div>
        </div>
        <div class="pwa-mbox-controls">
          <div class="pwa-mbox-transport">
            <button type="button" class="pwa-mbox-icon-btn" id="pwaMboxPrevBtn" aria-label="Trek sebelumnya" title="Trek sebelumnya">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/></svg>
            </button>
            <button type="button" class="pwa-mbox-play-btn" id="pwaMboxPlayBtn" aria-label="Mainkan audio">
              <span id="pwaMboxPlayIcon"></span>
              <span id="pwaMboxPlayText">Mainkan</span>
            </button>
            <button type="button" class="pwa-mbox-icon-btn" id="pwaMboxNextBtn" aria-label="Trek seterusnya" title="Trek seterusnya">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>
            </button>
          </div>
          <button type="button" class="pwa-mbox-loop-btn" id="pwaMboxLoopBtn" title="Tukar mod ulangan">Giliran</button>
        </div>
        <div class="pwa-mbox-vol-row">
          <button type="button" class="pwa-mbox-icon-btn" id="pwaMboxMuteBtn" aria-label="Bisu / Nyahbisu" title="Bisu / Nyahbisu"></button>
          <input type="range" class="pwa-mbox-range" id="pwaMboxVol" min="0" max="1" step="0.02" value="0.55" aria-label="Kelantangan audio">
          <span class="pwa-mbox-vol-pct" id="pwaMboxVolPct">55%</span>
        </div>
        <p class="pwa-mbox-err" id="pwaMboxErr" hidden></p>
        <div class="pwa-mbox-list-wrap">
          <div class="pwa-mbox-list-hdr">Senarai Trek (${TRACKS.length})</div>
          <div id="pwaMboxList"></div>
        </div>
      </div>
      <button type="button" class="pwa-mbox-pill" id="pwaMboxTogglePill" title="Buka Music Box &amp; Bacaan al-Quran" aria-expanded="false">
        <span class="pwa-mbox-dot" id="pwaMboxPillDot" aria-hidden="true"></span>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--gold, #dfba63)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
        <span class="pwa-mbox-pill-label" id="pwaMboxPillLabel">Music Box &amp; al-Quran</span>
      </button>
    `;
    document.body.appendChild(root);

    const audio = document.getElementById('pwaMboxAudio');
    const panel = document.getElementById('pwaMboxPanel');
    const togglePill = document.getElementById('pwaMboxTogglePill');
    const pillLabel = document.getElementById('pwaMboxPillLabel');
    const pillDot = document.getElementById('pwaMboxPillDot');
    const panelDot = document.getElementById('pwaMboxPanelDot');
    const closeBtn = document.getElementById('pwaMboxCloseBtn');
    const catBadge = document.getElementById('pwaMboxCatBadge');
    const titleEl = document.getElementById('pwaMboxTitle');
    const subEl = document.getElementById('pwaMboxSub');
    const seekEl = document.getElementById('pwaMboxSeek');
    const curTimeEl = document.getElementById('pwaMboxCurTime');
    const durTimeEl = document.getElementById('pwaMboxDurTime');
    const prevBtn = document.getElementById('pwaMboxPrevBtn');
    const playBtn = document.getElementById('pwaMboxPlayBtn');
    const playIconEl = document.getElementById('pwaMboxPlayIcon');
    const playTextEl = document.getElementById('pwaMboxPlayText');
    const nextBtn = document.getElementById('pwaMboxNextBtn');
    const loopBtn = document.getElementById('pwaMboxLoopBtn');
    const muteBtn = document.getElementById('pwaMboxMuteBtn');
    const volEl = document.getElementById('pwaMboxVol');
    const volPctEl = document.getElementById('pwaMboxVolPct');
    const errEl = document.getElementById('pwaMboxErr');
    const listEl = document.getElementById('pwaMboxList');

    const ICON_PLAY = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
    const ICON_PAUSE = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
    const ICON_VOL = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
    const ICON_MUTE = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';

    function setError(msg) {
      if (!msg) {
        errEl.hidden = true;
        errEl.textContent = '';
      } else {
        errEl.hidden = false;
        errEl.textContent = msg;
      }
    }

    function renderPlaylist() {
      listEl.innerHTML = '';
      TRACKS.forEach((t, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pwa-mbox-track-btn' + (idx === trackIdx ? ' is-active' : '');
        btn.innerHTML = `
          <div class="pwa-mbox-tinfo">
            <div class="pwa-mbox-tname">${idx + 1}. ${t.title}</div>
            <div class="pwa-mbox-tsub">${t.subtitle}</div>
          </div>
          <span class="pwa-mbox-ttag ${t.category === 'quran' ? 'is-quran' : ''}">${t.category === 'quran' ? 'Quran' : 'Muzik'}</span>
        `;
        btn.addEventListener('click', () => playTrackIndex(idx, true));
        listEl.appendChild(btn);
      });
    }

    function syncUI() {
      const track = TRACKS[trackIdx];
      catBadge.textContent = track.category === 'quran' ? 'Bacaan al-Quran' : 'Music Box';
      catBadge.classList.toggle('is-quran', track.category === 'quran');
      titleEl.textContent = track.title;
      subEl.textContent = track.subtitle;
      pillLabel.textContent = isPlaying ? track.title : 'Music Box & al-Quran';

      pillDot.classList.toggle('is-playing', isPlaying);
      panelDot.classList.toggle('is-playing', isPlaying);
      playIconEl.innerHTML = isPlaying ? ICON_PAUSE : ICON_PLAY;
      playTextEl.textContent = isPlaying ? 'Jeda' : 'Mainkan';
      playBtn.setAttribute('aria-label', isPlaying ? 'Jeda audio' : 'Mainkan audio');

      loopBtn.textContent = loopMode === 'single' ? 'Ulang 1 Trek' : 'Giliran';
      loopBtn.classList.toggle('is-single', loopMode === 'single');
      loopBtn.title = loopMode === 'single' ? 'Mod Ulang 1 Trek' : 'Mod Main Giliran Senarai';

      const effVol = muted ? 0 : vol;
      audio.volume = effVol;
      volEl.value = String(effVol);
      volPctEl.textContent = Math.round(effVol * 100) + '%';
      muteBtn.innerHTML = muted || vol === 0 ? ICON_MUTE : ICON_VOL;

      panel.hidden = !isOpen;
      togglePill.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      renderPlaylist();
      savePref({ trackId: track.id, vol, loopMode });
    }

    function playTrackIndex(nextIdx, autoPlay) {
      trackIdx = (nextIdx + TRACKS.length) % TRACKS.length;
      setError('');
      seekEl.value = '0';
      curTimeEl.textContent = '00:00';
      durTimeEl.textContent = '--:--';
      audio.src = TRACKS[trackIdx].src;
      audio.load();
      syncUI();
      if (autoPlay) {
        audio.play().catch(() => {
          isPlaying = false;
          syncUI();
          setError('Audio tidak dapat dimainkan secara automatik. Tekan Mainkan.');
        });
      }
    }

    togglePill.addEventListener('click', () => {
      isOpen = !isOpen;
      syncUI();
    });
    closeBtn.addEventListener('click', () => {
      isOpen = false;
      syncUI();
    });
    playBtn.addEventListener('click', () => {
      setError('');
      if (!audio.paused) {
        audio.pause();
        return;
      }
      if (!audio.getAttribute('src')) {
        audio.src = TRACKS[trackIdx].src;
        audio.load();
      }
      audio.play().catch(() => {
        isPlaying = false;
        syncUI();
        setError('Gagal memainkan audio. Pastikan fail audio tersedia.');
      });
    });
    prevBtn.addEventListener('click', () => playTrackIndex(trackIdx - 1, true));
    nextBtn.addEventListener('click', () => playTrackIndex(trackIdx + 1, true));
    loopBtn.addEventListener('click', () => {
      loopMode = loopMode === 'single' ? 'playlist' : 'single';
      syncUI();
    });
    muteBtn.addEventListener('click', () => {
      muted = !muted;
      syncUI();
    });
    volEl.addEventListener('input', (e) => {
      muted = false;
      vol = Number(e.target.value);
      syncUI();
    });
    seekEl.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      if (Number.isFinite(val)) {
        audio.currentTime = val;
        curTimeEl.textContent = fmtTime(val);
      }
    });

    audio.addEventListener('play', () => {
      isPlaying = true;
      syncUI();
    });
    audio.addEventListener('pause', () => {
      isPlaying = false;
      syncUI();
    });
    audio.addEventListener('ended', () => {
      if (loopMode === 'single') {
        audio.currentTime = 0;
        audio.play().catch(() => {
          isPlaying = false;
          syncUI();
        });
      } else {
        playTrackIndex(trackIdx + 1, true);
      }
    });
    audio.addEventListener('loadedmetadata', () => {
      const dur = Number.isFinite(audio.duration) ? audio.duration : 0;
      seekEl.max = String(dur > 0 ? Math.floor(dur) : 100);
      durTimeEl.textContent = dur > 0 ? fmtTime(dur) : '--:--';
      if (TRACKS[trackIdx].id === 'baqarah-25m') {
        try {
          const saved = Number(localStorage.getItem(LS_BQ_TIME) || '0');
          if (saved > 2 && dur > 0 && saved < dur - 5) {
            audio.currentTime = saved;
            seekEl.value = String(Math.floor(saved));
            curTimeEl.textContent = fmtTime(saved);
          }
        } catch (_) {}
      }
    });
    audio.addEventListener('timeupdate', () => {
      const cur = audio.currentTime || 0;
      seekEl.value = String(Math.floor(cur));
      curTimeEl.textContent = fmtTime(cur);
      if (TRACKS[trackIdx].id === 'baqarah-25m') {
        const now = Date.now();
        if (now - lastSavedTime > 4000) {
          lastSavedTime = now;
          try {
            localStorage.setItem(LS_BQ_TIME, String(Math.floor(cur)));
          } catch (_) {}
        }
      }
    });
    audio.addEventListener('error', () => {
      isPlaying = false;
      syncUI();
      setError('Fail audio tidak dijumpai atau sambungan terganggu.');
    });

    window.addEventListener('pwa:pause-music', () => {
      if (!audio.paused) audio.pause();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) {
        isOpen = false;
        syncUI();
      }
    });

    syncUI();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMusicBox);
  } else {
    initMusicBox();
  }
})();
