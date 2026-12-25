/* ==========================================================================
   SYARAH USUL 20 (AL-USUL AL-'ISYRIN) — BILINGUAL PWA ENGINE (app.js)
   Matan: Imam Hasan al-Banna | Syarah: Prof. Dr. 'Abd al-Karim Zaydan
   ========================================================================== */

(function () {
  'use strict';

  const ICONS = {
    sun: '<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    compass: '<svg class="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    play: '<svg class="ui-icon" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    stop: '<svg class="ui-icon" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>',
    volume: '<svg class="ui-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
    copy: '<svg class="ui-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    home: '<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    arrowUp: '<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>'
  };

  const BOOKS = {
    usul20: {
      id: 'usul20',
      shortLabel: 'Usul 20',
      brandName: 'Syarah Usul 20',
      brandSub: 'شَرْحُ الْأُصُولِ الْعِشْرِينَ • ḤASAN AL-BANNĀ & DR. ‘ABD AL-KARĪM ZAYDĀN',
      pageTitle: 'Syarah Usul 20 Dwibahasa | Ḥasan al-Bannā & Dr. ‘Abd al-Karīm Zaydān',
      heroBadge: 'TAPAK UTAMA · EDISI DWIBAHASA · PIAWAIAN JAKIM–DBP',
      cover: './images/cover-book.png',
      coverAlt: 'Kulit Buku Syarah al-Uṣūl al-‘Isyrīn',
      spotlightIcon: ICONS.compass,
      spotlightBtn: '20 Usul Teras',
      spotlightTitle: '20 Usul Kefahaman Islam (al-Uṣūl al-‘Isyrīn)',
      highlightStat: '20 Prinsip Kefahaman Islam',
      infoSubtitle: 'Peta konsep kesyumulan Islam (Usul 1), neraca sumber hukum & ijtihad (Usul 2–10), pemurnian ibadat & adab (Usul 11–15), serta akal, ilmu & batas takfīr (Usul 16–20).',
      archiveSubtitle: 'Himpunan nas al-Quran dan hadis sahih yang dirujuk dalam syarahan Dr. ‘Abd al-Karīm Zaydān, profil tokoh ilmuwan, serta senarai rujukan muktabar.',
      data: window.USUL20_DATA || { chapters: [], quotes: [] },
      extras: window.USUL20_EXTRAS || { infographics: [], modules: [], glossary: [], scholars: [], references: [], bibliography: [] },
      quizGroups: window.USUL20_QUIZ_GROUPS || [],
      quizList: window.USUL20_QUIZ || [],
      lastReadKey: 'usul20_last_read',
      quizKey: 'usul20_quiz_v1',
      commentaryLabel: 'Syarahan Dr. ‘Abd al-Karīm Zaydān',
      subSummaryTag: 'Mukadimah + Usul 1–20',
      askHybridDesc: 'Mengutamakan petikan Syarah Usul 20 (Matan al-Bannā & Syarah Dr. Zaydān), diikuti huraian lanjutan oleh AI secara berlabel.',
      askStrictDesc: 'Menjawab 100% hanya berdasarkan petikan yang ditemui dalam data Syarah Usul 20 (Dr. Zaydān) tanpa tambahan luar.',
      samplePrompts: [
        'Apakah makna kesyumulan Islam dalam Usul Pertama?',
        'Apakah perbezaan antara bidaah hakiki dengan bidaah idafiyah menurut Usul 11 dan 12?',
        'Mengapakah amalan hati lebih utama daripada amalan anggota dalam Usul 17?',
        'Bilakah seseorang Muslim tidak boleh dikafirkan menurut Usul ke-20?'
      ]
    },
    fahmul_islam: {
      id: 'fahmul_islam',
      shortLabel: 'Fahm al-Islām',
      brandName: 'Fahm al-Islām (Usul 20)',
      brandSub: 'فَهْمُ الْإِسْلَامِ فِي ظِلَالِ الْأُصُولِ الْعِشْرِينَ • SYEIKH JUM‘AH AMĪN',
      pageTitle: 'Fahmu al-Islām fī Ẓilāl al-Uṣūl al-‘Isyrīn | Syeikh Jum‘ah Amīn',
      heroBadge: 'BUKU 2 · LENGKAP 20/20 USUL & KHĀTIMAH · PIAWAIAN JAKIM–DBP',
      cover: './images/cover-book.png',
      coverAlt: 'Kulit Buku Fahmu al-Islām fī Ẓilāl al-Uṣūl al-‘Isyrīn',
      spotlightIcon: ICONS.compass,
      spotlightBtn: '20 Usul Teras',
      spotlightTitle: 'Fahmu al-Islām fī Ẓilāl al-Uṣūl al-‘Isyrīn (Syeikh Jum‘ah Amīn)',
      highlightStat: 'Lengkap 20 Usul & 113 Nota Kaki',
      infoSubtitle: 'Pemetaan lengkap syarahan Al-Ustādh Jum‘ah Amīn ‘Abd al-‘Azīz merangkumi Dedikasi, Mukadimah, Usul 1–20, Khātimah & Bibliografi.',
      archiveSubtitle: 'Himpunan nas al-Quran dan hadis sahih yang dipetik oleh Syeikh Jum‘ah Amīn (Usul 1–20), tokoh rujukan utama, serta bibliografi lengkap kitab asal.',
      data: window.FAHM_DATA || { chapters: [], quotes: [] },
      extras: window.FAHM_EXTRAS || { infographics: [], modules: [], glossary: [], scholars: [], references: [], bibliography: [] },
      quizGroups: window.FAHM_QUIZ_GROUPS || [],
      quizList: window.FAHM_QUIZ || [],
      lastReadKey: 'fahm_last_read',
      quizKey: 'fahm_quiz_v3',
      commentaryLabel: 'Syarahan Syeikh Jum‘ah Amīn',
      subSummaryTag: 'Dedikasi, Mukadimah, Usul 1–20, Penutup & Bibliografi',
      askHybridDesc: 'Mengutamakan petikan lengkap Fahmu al-Islām fī Ẓilāl al-Uṣūl al-‘Isyrīn (Usul 1–20, Syeikh Jum‘ah Amīn), diikuti huraian lanjutan oleh AI secara berlabel.',
      askStrictDesc: 'Menjawab 100% hanya berdasarkan petikan yang ditemui dalam data Fahmu al-Islām (Usul 1–20, Syeikh Jum‘ah Amīn) tanpa tambahan luar.',
      samplePrompts: [
        'Apakah fokus utama Dedikasi dan Mukadimah Syeikh Jum‘ah Amīn dalam Fahmu al-Islām?',
        'Mengapakah amal hati lebih utama daripada amal anggota dalam Usul 17?',
        'Bagaimanakah Usul 19 menyelaraskan antara nas syarak dengan fakta sains moden?',
        'Apakah garis pemisah antara kufur dan iman dalam Usul 20 menurut Syeikh Jum‘ah Amīn?'
      ]
    }
  };

  const STORAGE_KEYS = {
    theme: 'usul20_theme',
    langMode: 'usul20_lang_mode',
    readDepth: 'usul20_read_depth',
    tasykil: 'usul20_tasykil',
    arFont: 'usul20_ar_font',
    fontScale: 'usul20_font_scale',
    activeBook: 'usul20_active_book'
  };

  const initialBookId = BOOKS[localStorage.getItem(STORAGE_KEYS.activeBook)] ? localStorage.getItem(STORAGE_KEYS.activeBook) : 'usul20';

  const state = {
    bookId: initialBookId,
    chapIdx: 0,
    subIdx: 0,
    mode: 'layer1',
    langMode: ['bilingual', 'melayu', 'arab'].includes(localStorage.getItem(STORAGE_KEYS.langMode))
      ? localStorage.getItem(STORAGE_KEYS.langMode)
      : 'bilingual',
    readDepth: localStorage.getItem(STORAGE_KEYS.readDepth) === 'summary' ? 'summary' : 'full',
    showTasykil: localStorage.getItem(STORAGE_KEYS.tasykil) !== 'off',
    arFont: localStorage.getItem(STORAGE_KEYS.arFont) === 'almarai' ? 'almarai' : 'amiri',
    fontScale: parseFloat(localStorage.getItem(STORAGE_KEYS.fontScale) || '1') || 1,
    theme: ['light', 'sepia', 'dark'].includes(localStorage.getItem(STORAGE_KEYS.theme))
      ? localStorage.getItem(STORAGE_KEYS.theme)
      : 'dark',
    sidebarFilter: '',
    glossaryCat: 'Semua',
    glossaryFilter: '',
    archiveTab: 'references',
    ttsRate: 0.95,
    ttsPlayingAll: false,
    ttsPlayingCardIdx: -1,
    ttsSessionId: 0
  };

  let DATA = BOOKS[state.bookId].data;
  let EXTRAS = BOOKS[state.bookId].extras;
  let QUIZ_GROUPS = BOOKS[state.bookId].quizGroups;
  let QUIZ_LIST = BOOKS[state.bookId].quizList;

  function loadQuizStateForBook(bookId) {
    const key = BOOKS[bookId].quizKey;
    try {
      const saved = JSON.parse(localStorage.getItem(key) || 'null');
      if (saved && typeof saved === 'object') {
        return {
          activeGroup: saved.activeGroup || 'g1',
          answers: saved.answers || {},
          checked: saved.checked || {},
          schemaOpen: saved.schemaOpen || {}
        };
      }
    } catch (_) {}
    return { activeGroup: 'g1', answers: {}, checked: {}, schemaOpen: {} };
  }

  let quizState = loadQuizStateForBook(state.bookId);
  let pendingUnlockGroup = null;

  const askState = {
    bookScope: 'both',
    answerMode: 'hybrid',
    question: '',
    loading: false,
    answer: '',
    usedMode: '',
    error: '',
    model: '',
    sources: []
  };

  const topHeader = document.getElementById('topHeader');
  const appSidebar = document.getElementById('appSidebar');
  const sidebarBackdrop = document.getElementById('sidebarBackdrop');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const tocContainer = document.getElementById('tocContainer');
  const readerShell = document.getElementById('readerShell');
  const searchInput = document.getElementById('searchInput');
  const btnClearSearch = document.getElementById('btnClearSearch');
  const lastReadBox = document.getElementById('lastReadBox');
  const themeToggle = document.getElementById('themeToggle');

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripTasykil(txt) {
    return String(txt || '').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '');
  }

  function formatAr(txt) {
    return state.showTasykil ? String(txt || '') : stripTasykil(txt);
  }

  function formatMsRich(txt) {
    return esc(txt)
      .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  }

  function saveQuizState() {
    try {
      localStorage.setItem(BOOKS[state.bookId].quizKey, JSON.stringify(quizState));
    } catch (_) {}
  }

  function syncBookChrome() {
    const book = BOOKS[state.bookId];
    document.documentElement.setAttribute('data-book', state.bookId);
    document.title = book.pageTitle;
    const bName = document.querySelector('.brand-name');
    const bSub = document.querySelector('.brand-title .sub');
    if (bName) bName.textContent = book.brandName;
    if (bSub) bSub.textContent = book.brandSub;

    document.querySelectorAll('.risalah-tab').forEach((tab) => {
      tab.setAttribute('aria-selected', tab.dataset.book === state.bookId ? 'true' : 'false');
    });

    const spotBtn = document.getElementById('btnHeaderSpotlight');
    if (spotBtn) {
      spotBtn.title = book.spotlightTitle;
      const span = spotBtn.querySelector('span');
      if (span) span.textContent = book.spotlightBtn;
    }

    const gTabSpan = document.querySelector('#modeTabGlossary span');
    if (gTabSpan) gTabSpan.textContent = `Glosari (${(EXTRAS.glossary || []).length})`;
    const qTabSpan = document.querySelector('#modeTabQuiz span');
    if (qTabSpan) qTabSpan.textContent = `Kuiz (${QUIZ_LIST.length})`;
  }

  function switchBook(bookId, chapIdx = 0, subIdx = 0, mode = 'layer1', opts = {}) {
    if (!BOOKS[bookId]) return;
    stopTTS();
    state.bookId = bookId;
    try { localStorage.setItem(STORAGE_KEYS.activeBook, bookId); } catch (_) {}

    const book = BOOKS[bookId];
    DATA = book.data;
    EXTRAS = book.extras;
    QUIZ_GROUPS = book.quizGroups;
    QUIZ_LIST = book.quizList;
    quizState = loadQuizStateForBook(bookId);

    if (!opts?.preserveAsk) {
      askState.answer = '';
      askState.error = '';
      askState.sources = [];
      askState.usedMode = '';
      askState.model = '';
    }

    state.glossaryCat = 'Semua';
    state.glossaryFilter = '';
    state.archiveTab = 'references';
    state.sidebarFilter = '';
    if (searchInput) searchInput.value = '';
    if (btnClearSearch) btnClearSearch.style.display = 'none';

    syncBookChrome();
    jumpToSubtopic(chapIdx, subIdx, mode, { scrollTarget: (chapIdx === 0 && subIdx === 0) ? 'top' : 'content' });
  }

  function applyThemeAndFonts() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.style.setProperty('--font-scale', String(state.fontScale));
    document.documentElement.style.setProperty(
      '--ar-font',
      state.arFont === 'almarai'
        ? "'Almarai', 'Traditional Arabic', sans-serif"
        : "'Amiri', 'Traditional Arabic', serif"
    );
    if (themeToggle) {
      themeToggle.innerHTML = state.theme === 'dark' ? ICONS.sun : ICONS.moon;
      themeToggle.title = state.theme === 'dark' ? 'Tukar ke Mod Terang' : 'Tukar ke Mod Gelap';
    }
    const sepiaBtn = document.getElementById('btnSepiaTheme');
    if (sepiaBtn) {
      const isSepia = state.theme === 'sepia';
      sepiaBtn.classList.toggle('active', isSepia);
      sepiaBtn.setAttribute('aria-pressed', isSepia ? 'true' : 'false');
      sepiaBtn.title = isSepia ? 'Kembali ke Mod Terang' : 'Mod Sepia (Kertas Manuskrip Klasik)';
    }
    const headerTasykilBtn = document.getElementById('btnHeaderTasykil');
    if (headerTasykilBtn) {
      headerTasykilBtn.classList.toggle('active', state.showTasykil);
      headerTasykilBtn.setAttribute('aria-pressed', state.showTasykil ? 'true' : 'false');
      headerTasykilBtn.title = state.showTasykil
        ? 'Tasykil Teks Arab: HIDUP (klik untuk padam)'
        : 'Tasykil Teks Arab: PADAM (klik untuk hidupkan)';
      const span = headerTasykilBtn.querySelector('span');
      if (span) span.textContent = state.showTasykil ? 'تَشْكِيل' : 'تشكيل';
    }
  }

  function toggleTasykilState() {
    state.showTasykil = !state.showTasykil;
    localStorage.setItem(STORAGE_KEYS.tasykil, state.showTasykil ? 'on' : 'off');
    applyThemeAndFonts();
    renderMain();
  }

  function updateReadingProgress() {
    const bar = document.getElementById('readingProgressFill');
    if (!bar) return;
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    bar.style.width = `${pct.toFixed(1)}%`;
  }

  function syncHeaderHeightVar() {
    if (!topHeader) return;
    const h = Math.ceil(topHeader.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--header-h', `${h}px`);
  }

  function setupResizeObserver() {
    syncHeaderHeightVar();
    if (typeof ResizeObserver !== 'undefined' && topHeader) {
      const ro = new ResizeObserver(syncHeaderHeightVar);
      ro.observe(topHeader);
    }
    window.addEventListener('resize', syncHeaderHeightVar);
  }

  function closeSidebar() {
    appSidebar?.classList.remove('open');
    sidebarBackdrop?.classList.remove('show');
  }

  function openSidebar() {
    appSidebar?.classList.add('open');
    sidebarBackdrop?.classList.add('show');
  }

  // ==================== TTS (WEB SPEECH ARABIC) ====================
  function stopTTS() {
    state.ttsSessionId += 1;
    state.ttsPlayingAll = false;
    state.ttsPlayingCardIdx = -1;
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    document.querySelectorAll('.btn-speak-ar.playing').forEach((el) => el.classList.remove('playing'));
    const allBtn = document.getElementById('btnTtsPlayAll');
    if (allBtn) {
      allBtn.classList.remove('speaking');
      allBtn.innerHTML = `${ICONS.play}<span>Dengar Arab</span>`;
    }
  }

  function isArabicVoice(v) {
    if (!v) return false;
    const lang = String(v.lang || '').replace('_', '-').toLowerCase();
    const name = String(v.name || '').toLowerCase();
    return lang.startsWith('ar') || /\b(arabic|arab|naayf|hamed|salma|tariq|maged|laila|zariyah)\b/.test(name) || /عرب/.test(name);
  }

  function getArabicVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = (window.speechSynthesis.getVoices() || []).filter(isArabicVoice);
    if (!voices.length) return null;
    return voices.find((v) => /naayf|hamed|salma|maged|tariq|google|natural/i.test(v.name || '')) || voices[0];
  }

  function splitArabicTtsChunks(text, maxLen = 155) {
    const clean = String(text || '').replace(/\[\d+\]/g, ' ').replace(/[﴿﴾۝]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];
    const parts = clean.split(/(?<=[.،؛!؟:\n])\s+/);
    const out = [];
    let buf = '';
    for (const p of parts) {
      if (!p) continue;
      if ((buf ? `${buf} ${p}` : p).length <= maxLen) {
        buf = buf ? `${buf} ${p}` : p;
      } else {
        if (buf) { out.push(buf); buf = ''; }
        if (p.length <= maxLen) { buf = p; }
        else {
          for (const w of p.split(/\s+/)) {
            if ((buf ? `${buf} ${w}` : w).length <= maxLen) buf = buf ? `${buf} ${w}` : w;
            else { if (buf) out.push(buf); buf = w; }
          }
        }
      }
    }
    if (buf) out.push(buf);
    return out;
  }

  function speakArabicText(text, cardIdx = -1, onEnd = null) {
    try { window.dispatchEvent(new CustomEvent('pwa:pause-music')); } catch (_) {}
    if (!('speechSynthesis' in window)) {
      alert('Pelayar anda tidak menyokong bacaan suara Arab.');
      return;
    }
    const sid = state.ttsSessionId;
    if (cardIdx >= 0) {
      state.ttsPlayingCardIdx = cardIdx;
      document.querySelectorAll('.btn-speak-ar').forEach((b) => {
        b.classList.toggle('playing', Number(b.dataset.idx) === cardIdx);
      });
    }
    const voice = getArabicVoice();
    const chunks = splitArabicTtsChunks(text, 155);
    if (!chunks.length) {
      if (onEnd) onEnd();
      return;
    }
    let ci = 0;
    const speakChunk = () => {
      if (sid !== state.ttsSessionId) return;
      if (ci >= chunks.length) {
        if (onEnd) onEnd();
        return;
      }
      const utt = new SpeechSynthesisUtterance(chunks[ci++]);
      utt.lang = (voice && voice.lang) ? voice.lang : 'ar-SA';
      utt.rate = state.ttsRate;
      if (voice) utt.voice = voice;
      utt.onend = () => { if (sid === state.ttsSessionId) speakChunk(); };
      utt.onerror = (ev) => {
        const ec = ev && ev.error ? String(ev.error) : '';
        if (ec === 'canceled' || ec === 'interrupted') return;
        stopTTS();
        alert('Suara Arab gagal dimainkan. Sila guna pelayar Chrome, Firefox atau Edge dengan pek suara Arabic dipasang.');
      };
      window.speechSynthesis.speak(utt);
    };
    speakChunk();
  }

  function playAllArabicInSubtopic() {
    if (state.ttsPlayingAll) {
      stopTTS();
      return;
    }
    const sub = DATA.chapters[state.chapIdx]?.subtopics[state.subIdx];
    if (!sub || !sub.arabic_items?.length) return;
    stopTTS();
    const sid = state.ttsSessionId;
    state.ttsPlayingAll = true;
    const allBtn = document.getElementById('btnTtsPlayAll');
    if (allBtn) {
      allBtn.classList.add('speaking');
      allBtn.innerHTML = `${ICONS.stop}<span>Henti Bacaan</span>`;
    }
    let idx = 0;
    const step = () => {
      if (!state.ttsPlayingAll || state.ttsSessionId !== sid) return;
      if (idx >= sub.arabic_items.length) {
        stopTTS();
        return;
      }
      const txt = sub.arabic_items[idx].text;
      const currentIdx = idx;
      idx += 1;
      speakArabicText(txt, currentIdx, step);
    };
    step();
  }

  // ==================== SIDEBAR & NAVIGATION ====================
  function renderLastRead() {
    if (!lastReadBox) return;
    try {
      const lr = JSON.parse(localStorage.getItem(BOOKS[state.bookId].lastReadKey) || 'null');
      if (lr && DATA.chapters[lr.chapIdx]?.subtopics[lr.subIdx]) {
        const sub = DATA.chapters[lr.chapIdx].subtopics[lr.subIdx];
        lastReadBox.style.display = 'block';
        lastReadBox.innerHTML = `<span>Sambung Bacaan</span><strong>${esc(sub.title)} (${esc(sub.page_range)})</strong>`;
        lastReadBox.onclick = () => {
          jumpToSubtopic(lr.chapIdx, lr.subIdx, 'layer1');
          closeSidebar();
        };
      } else {
        lastReadBox.style.display = 'none';
      }
    } catch (_) {
      lastReadBox.style.display = 'none';
    }
  }

  function renderSidebar() {
    if (!tocContainer) return;
    const q = normalizeSearchText(state.sidebarFilter);
    let html = '';

    DATA.chapters.forEach((ch, ci) => {
      const matchedSubs = ch.subtopics
        .map((sub, si) => ({ sub, si }))
        .filter(({ sub }) => {
          if (!q) return true;
          return (
            normalizeSearchText(ch.title).includes(q) ||
            normalizeSearchText(sub.title).includes(q) ||
            normalizeSearchText(sub.title_ar).includes(q) ||
            sub.malay_items.some((m) => normalizeSearchText(m.text).includes(q))
          );
        });

      if (!matchedSubs.length) return;

      const isActiveChap = ci === state.chapIdx && state.mode === 'layer1';
      html += `<div class="toc-chapter">
        <button class="toc-chapter-btn ${isActiveChap ? 'active' : ''}" type="button" data-chap="${ci}">
          <span class="toc-chap-num">${esc(ch.number)}</span>
          <span class="toc-chap-title">${esc(ch.title)}</span>
        </button>
        <div class="toc-sub-list">`;

      matchedSubs.forEach(({ sub, si }) => {
        const active = ci === state.chapIdx && si === state.subIdx && state.mode === 'layer1';
        html += `<button class="toc-sub-btn ${active ? 'active' : ''}" type="button" data-chap="${ci}" data-sub="${si}">
          <span>${esc(sub.title)}</span>
          <span class="toc-pages">${esc(sub.page_range)}</span>
        </button>`;
      });

      html += `</div></div>`;
    });

    tocContainer.innerHTML = html || `<div class="search-meta">Tiada bab sepadan dengan "${esc(state.sidebarFilter)}".</div>`;

    tocContainer.querySelectorAll('.toc-chapter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ci = Number(btn.dataset.chap);
        jumpToSubtopic(ci, 0, 'layer1');
        closeSidebar();
      });
    });

    tocContainer.querySelectorAll('.toc-sub-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ci = Number(btn.dataset.chap);
        const si = Number(btn.dataset.sub);
        jumpToSubtopic(ci, si, 'layer1');
        closeSidebar();
      });
    });
  }

  function updateModeTabs() {
    document.querySelectorAll('.risalah-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        if (tab.dataset.book !== state.bookId) {
          switchBook(tab.dataset.book, 0, 0, 'layer1');
        }
      });
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const nextBook = state.bookId === 'usul20' ? 'fahmul_islam' : 'usul20';
          switchBook(nextBook, 0, 0, 'layer1');
          document.querySelector(`.risalah-tab[data-book="${nextBook}"]`)?.focus();
        }
      });
    });

    document.querySelectorAll('.mode-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.mode === state.mode);
    });
  }

  function jumpToSubtopic(chapIdx, subIdx, mode = 'layer1', opts = {}) {
    stopTTS();
    state.chapIdx = Math.max(0, Math.min(DATA.chapters.length - 1, chapIdx));
    const maxSub = (DATA.chapters[state.chapIdx]?.subtopics.length || 1) - 1;
    state.subIdx = Math.max(0, Math.min(maxSub, subIdx));
    state.mode = mode;

    try {
      localStorage.setItem(
        BOOKS[state.bookId].lastReadKey,
        JSON.stringify({ chapIdx: state.chapIdx, subIdx: state.subIdx })
      );
    } catch (_) {}

    updateModeTabs();
    renderLastRead();
    renderSidebar();
    renderMain();

    tocContainer?.querySelector('.toc-sub-btn.active')?.scrollIntoView({ block: 'nearest' });

    const scrollTarget = opts.scrollTarget || 'content';
    const contentStart = document.getElementById('readerContentStart');
    if (scrollTarget === 'content' && mode === 'layer1' && contentStart) {
      contentStart.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function setMode(mode) {
    stopTTS();
    state.mode = mode;
    updateModeTabs();
    renderSidebar();
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== VIEW 1: LAYER 1 (FULL BILINGUAL READER) ====================
  function renderHeroBanner() {
    const book = BOOKS[state.bookId];
    const chapCount = (DATA.chapters || []).length;
    const subCount = (DATA.chapters || []).reduce((acc, c) => acc + (c.subtopics || []).length, 0);
    const totalItems = DATA.total_items || (DATA.chapters || []).reduce(
      (acc, c) => acc + (c.subtopics || []).reduce((a2, s) => a2 + (s.arabic_items || []).length, 0),
      0
    );
    const harakatVal = Number(DATA.harakat_pct || 75);
    const harakatLabel = harakatVal >= 75
      ? `Tasykil Penuh ${harakatVal}%`
      : `Tasykil Sumber ${harakatVal}% (Fasa 1)`;
    const editionNoteHtml = DATA.edition_note
      ? `<div class="hero-edition-note">📘 ${esc(DATA.edition_note)}</div>`
      : '';
    return `<section class="hero-cover-card">
      <div class="hero-cover-bg" aria-hidden="true"></div>
      <img src="${esc(book.cover)}" alt="${esc(book.coverAlt)}" class="hero-cover-img">
      <div>
        <div class="hero-meta-badge">${esc(book.heroBadge)}</div>
        <h1 class="hero-title">${esc(DATA.title_ms || book.brandName)}</h1>
        <div class="hero-title-ar" dir="rtl" lang="ar">${esc(formatAr(DATA.title_ar || ''))}</div>
        <div style="font-size:0.9rem;color:var(--text-secondary);">Matan: <strong>${esc(DATA.author || '')}</strong> · Syarah: <strong>${esc(DATA.commentator || '')}</strong></div>
        <div class="hero-stats-row">
          <span class="stat-pill">${chapCount} Bab &amp; ${subCount} Subtopik (${esc(book.subSummaryTag || '')})</span>
          <span class="stat-pill">${totalItems} Perenggan Dwibahasa</span>
          <span class="stat-pill">${harakatLabel}</span>
          <span class="stat-pill">${esc(book.highlightStat)}</span>
        </div>
        ${editionNoteHtml}
        <div class="hero-switch-bar">
          <span style="font-size:0.82rem;color:var(--text-muted);">Terus ke Prinsip Pertama atau Ikhtisar Kandungan:</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="chip-btn active" id="btnHeroStartUsul1" type="button">Mula Usul 1 →</button>
            <button class="chip-btn" id="btnHeroOpen20Usul" type="button">${esc(book.spotlightBtn)}</button>
            <button class="chip-btn hero-peradaban-btn" id="btnHeroPeradaban" type="button">UM · KN · PBI</button>
          </div>
        </div>
        <p class="hero-credit-line">Suntingan dan susunan web-PWA oleh <strong>@Nagieb.SY</strong></p>
      </div>
    </section>${renderFloatingDock()}`;
  }

  function renderFloatingDock() {
    const chaps = DATA.chapters || [];
    if (!chaps.length) return '';
    let flatIdx = 0;
    let totalSubs = 0;
    const flatSubs = [];
    chaps.forEach((ch, ci) => {
      (ch.subtopics || []).forEach((sub, si) => {
        if (ci === state.chapIdx && si === state.subIdx) flatIdx = totalSubs;
        flatSubs.push({ ci, si, ch, sub });
        totalSubs += 1;
      });
    });
    const pct = totalSubs ? Math.max(4, Math.round(((flatIdx + 1) / totalSubs) * 100)) : 0;
    const curSub = chaps[state.chapIdx]?.subtopics[state.subIdx];

    const pickIndexes = totalSubs <= 3
      ? flatSubs.map((_, idx) => idx)
      : [0, Math.min(totalSubs - 1, 1), Math.max(0, totalSubs - 1)];
    const seen = new Set();
    const tiles = [];
    pickIndexes.forEach((idx) => {
      if (seen.has(idx) || !flatSubs[idx]) return;
      seen.add(idx);
      const entry = flatSubs[idx];
      tiles.push(entry);
    });
    if (tiles.length < 3) {
      flatSubs.forEach((entry) => {
        const key = `${entry.ci}-${entry.si}`;
        if (tiles.length < 3 && !tiles.some((t) => `${t.ci}-${t.si}` === key)) {
          tiles.push(entry);
        }
      });
    }

    return `<section class="floating-dock-shell" aria-label="Pintas Bab &amp; Kemajuan Bacaan">
      <div class="floating-dock">
        <div class="dock-lead">
          <div class="dock-session">${esc(curSub?.title || BOOKS[state.bookId].brandName)}</div>
          <div class="dock-sub">Kedudukan ${flatIdx + 1} daripada ${totalSubs} segmen · ${pct}% naskhah</div>
          <div class="progress-track" aria-hidden="true"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="dock-tiles">
          ${tiles.map((t) => `<button class="dock-tile" type="button" data-chap="${t.ci}" data-sub="${t.si}">
            <span class="dock-tile-num">${esc(t.ch.number)}</span>
            <span class="dock-tile-title">${esc(t.sub.title)}</span>
            <span class="dock-tile-badge">${esc(t.sub.page_range || 'Buka segmen')}</span>
          </button>`).join('')}
        </div>
      </div>
    </section>`;
  }

  function renderReaderToolbar(hasSummary) {
    const langBtns = [
      { id: 'bilingual', label: 'M/A Dwibahasa' },
      { id: 'melayu', label: 'BM Melayu' },
      { id: 'arab', label: 'BA Arab' }
    ];
    const depthBtns = [
      { id: 'full', label: 'Penuh' },
      { id: 'summary', label: 'Ringkasan' }
    ];
    return `<div class="reader-toolbar" id="readerContentStart">
      <div class="toolbar-group">
        <div class="seg-control" role="group" aria-label="Mod Bahasa">
          ${langBtns.map((b) => `<button class="seg-btn ${state.langMode === b.id ? 'active' : ''}" data-lang="${b.id}" type="button">${b.label}</button>`).join('')}
        </div>
        ${hasSummary ? `<div class="seg-control seg-depth" role="group" aria-label="Mod Paparan Subtajuk">
          ${depthBtns.map((b) => `<button class="seg-btn ${state.readDepth === b.id ? 'active' : ''}" data-depth="${b.id}" type="button">${b.label}</button>`).join('')}
        </div>` : ''}
        <button class="tool-pill ${state.showTasykil ? 'active' : ''}" id="btnToggleTasykil" type="button">
          Tasykil: ${state.showTasykil ? 'HIDUP' : 'PADAM'}
        </button>
        <button class="tool-pill" id="btnToggleArFont" type="button">
          Fon: ${state.arFont === 'amiri' ? 'Amiri' : 'Almarai'}
        </button>
      </div>
      <div class="toolbar-group">
        <button class="tool-pill tool-pill-tts" id="btnTtsPlayAll" type="button">${ICONS.play}<span>Dengar Arab</span></button>
        <button class="tool-pill" id="btnSubUsrahCopy" type="button">${ICONS.copy}<span>Salin Teks Usrah</span></button>
      </div>
    </div>`;
  }

  function renderSubSummaryMarkup(sub, { mode, itemCount, fnCount }) {
    const pts = sub?.summary_points || [];
    if (!pts.length) return '';
    const listHtml = pts
      .map((p, idx) => `<li><span class="sum-idx">${idx + 1}</span><span class="sum-copy">${formatMsRich(p)}</span></li>`)
      .join('');
    if (mode === 'panel') {
      return `<section class="sub-summary-panel" aria-labelledby="subSummaryPanelHeading">
        <div class="sub-summary-panel-top">
          <span class="badge-tag">Mod Ringkasan · ${pts.length} Intipati Teras</span>
          <span class="sub-summary-meta-pill">${itemCount} perenggan teks penuh · ${fnCount} nota dalil</span>
        </div>
        <h3 id="subSummaryPanelHeading" class="sub-summary-heading">Ringkasan &amp; Intipati: ${esc(sub.title)}</h3>
        <ol class="sub-summary-list">${listHtml}</ol>
        <div class="sub-summary-panel-actions">
          <button class="btn-primary-emerald" id="btnSwitchFullFromPanel" type="button">Baca Teks Penuh →</button>
          <button class="btn-outline" id="btnOpenAllModules" type="button">Semua Ringkasan &amp; Modul</button>
        </div>
      </section>`;
    }
    return `<details class="sub-summary-card" id="subSummaryEnd" open>
      <summary class="sub-summary-trigger">
        <span class="sub-summary-trigger-text">Ringkasan &amp; Intipati Subtajuk (${pts.length})</span>
        <span class="sub-summary-trigger-badge">Akhir Bahagian</span>
      </summary>
      <div class="sub-summary-content">
        <h3 class="sub-summary-heading">Intipati Utama: ${esc(sub.title)}</h3>
        <ol class="sub-summary-list">${listHtml}</ol>
        <div class="sub-summary-inline-actions">
          <button class="chip-btn" id="btnFocusSummaryMode" type="button">Paparan Ringkasan Sahaja</button>
          <button class="chip-btn" id="btnOpenAllModulesInline" type="button">Lihat Semua di Ringkasan &amp; Modul</button>
        </div>
      </div>
    </details>`;
  }

  function setReadDepth(depth) {
    state.readDepth = depth === 'summary' ? 'summary' : 'full';
    localStorage.setItem(STORAGE_KEYS.readDepth, state.readDepth);
    if (state.readDepth === 'summary') stopTTS();
    renderReaderView();
  }

  function getPrevNextCoords() {
    const flat = [];
    DATA.chapters.forEach((ch, ci) => {
      ch.subtopics.forEach((_, si) => flat.push({ ci, si, title: ch.subtopics[si].title }));
    });
    const curIdx = flat.findIndex((x) => x.ci === state.chapIdx && x.si === state.subIdx);
    return {
      prev: curIdx > 0 ? flat[curIdx - 1] : null,
      next: curIdx >= 0 && curIdx < flat.length - 1 ? flat[curIdx + 1] : null
    };
  }

  function renderReaderView() {
    const chap = DATA.chapters[state.chapIdx];
    const sub = chap?.subtopics[state.subIdx];
    if (!chap || !sub) {
      readerShell.innerHTML = '<div class="info-card">Kandungan tidak ditemui.</div>';
      return;
    }

    const showHero = state.chapIdx === 0 && state.subIdx === 0;
    const gridClass =
      state.langMode === 'melayu' ? 'only-bm' : state.langMode === 'arab' ? 'only-ar' : '';

    const book = BOOKS[state.bookId];
    const kindLabel = {
      heading: 'Tajuk Usul',
      subheading: 'Subtopik / Rukun',
      quote: 'Matan Imām Ḥasan al-Bannā',
      paragraph: book?.commentaryLabel || 'Syarahan Dr. ‘Abd al-Karīm Zaydān'
    };

    const arItems = sub.arabic_items || [];
    const msItems = sub.malay_items || [];
    const count = Math.max(arItems.length, msItems.length);
    const fnCount = (sub.footnotes || []).length;
    const summaryPoints = sub.summary_points || [];
    const hasSummary = summaryPoints.length > 0;
    const isSummaryMode = hasSummary && state.readDepth === 'summary';

    let itemsHtml = '';
    if (!isSummaryMode) {
      for (let i = 0; i < count; i += 1) {
        const arObj = arItems[i] || { kind: 'paragraph', text: '' };
        const msObj = msItems[i] || { kind: arObj.kind, text: '' };
        const kind = msObj.kind || arObj.kind || 'paragraph';

        itemsHtml += `<article class="reader-card kind-${esc(kind)}">
          <div class="card-meta-bar">
            <span class="card-kind-tag">${esc(kindLabel[kind] || 'Perenggan')}</span>
            ${arObj.text ? `<button class="btn-speak-ar" type="button" data-idx="${i}" title="Dengar sebutan Arab perenggan ini">${ICONS.volume}<span>Dengar</span></button>` : ''}
          </div>
          <div class="bilingual-grid ${gridClass}">
            ${state.langMode !== 'arab' ? `<div class="text-ms">${formatMsRich(msObj.text)}</div>` : ''}
            ${state.langMode !== 'melayu' ? `<div class="text-ar" dir="rtl" lang="ar">${esc(formatAr(arObj.text))}</div>` : ''}
          </div>
        </article>`;
      }
    }

    const summaryHtml = hasSummary
      ? renderSubSummaryMarkup(sub, {
          mode: isSummaryMode ? 'panel' : 'inline',
          itemCount: count,
          fnCount
        })
      : '';

    let fnHtml = '';
    if (!isSummaryMode && sub.footnotes && sub.footnotes.length) {
      fnHtml = `<section class="footnotes-box">
        <h3>Nota Dalil &amp; Rujukan (${sub.footnotes.length})</h3>
        ${sub.footnotes.map((fn) => {
          const fnAr = fn.ar || fn.text || '';
          const fnMs = fn.ms || '';
          return `<div class="fn-item">
          ${state.langMode !== 'melayu' && fnAr ? `<div class="fn-ar" dir="rtl">${esc(formatAr(fnAr))}</div>` : ''}
          ${state.langMode !== 'arab' && fnMs ? `<div class="fn-ms">${formatMsRich(fnMs)}</div>` : ''}
        </div>`;
        }).join('')}
      </section>`;
    }

    const headActionsHtml = hasSummary
      ? `<div class="sub-head-meta-row">
          ${isSummaryMode
            ? `<button class="sub-depth-chip active-chip" type="button" data-set-depth="full">📖 Buka Teks Penuh (${count} Perenggan)</button>`
            : `<button class="sub-depth-chip" type="button" data-set-depth="summary">⚡ Mod Ringkasan (${summaryPoints.length} Intipati)</button>
               <button class="sub-depth-chip" type="button" id="btnScrollToEndSummary">↓ Ringkasan di Akhir</button>`}
        </div>`
      : '';

    const { prev, next } = getPrevNextCoords();
    const navHtml = `<div class="reader-footer-nav">
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        ${prev ? `<button class="btn-outline" id="btnPrevSub" type="button">← ${esc(prev.title)}</button>` : ''}
        <button class="btn-home-segment" id="btnSegmentHome" type="button">${ICONS.home}<span>Halaman Utama</span></button>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <button class="btn-outline" id="btnGoSummaryThis" type="button">Intisari &amp; Kuiz</button>
        ${next ? `<button class="btn-primary-emerald" id="btnNextSub" type="button">${esc(next.title)} →</button>` : ''}
      </div>
    </div>`;

    readerShell.innerHTML =
      (showHero ? renderHeroBanner() : '') +
      renderReaderToolbar(hasSummary) +
      `<section class="subtopic-head-card">
        <div class="chap-eyebrow">${esc(chap.number)} • ${esc(chap.title)} • ${esc(sub.page_range)}</div>
        <h2 class="subtopic-title-ms">${esc(sub.title)}</h2>
        <div class="subtopic-title-ar" dir="rtl">${esc(formatAr(sub.title_ar))}</div>
        ${headActionsHtml}
      </section>` +
      (isSummaryMode ? summaryHtml : `<div class="reader-body">${itemsHtml}</div>${summaryHtml}`) +
      fnHtml +
      navHtml;

    readerShell.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.langMode = btn.dataset.lang;
        localStorage.setItem(STORAGE_KEYS.langMode, state.langMode);
        renderReaderView();
      });
    });

    readerShell.querySelectorAll('[data-depth], [data-set-depth]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setReadDepth(btn.dataset.depth || btn.dataset.setDepth);
      });
    });

    document.getElementById('btnSwitchFullFromPanel')?.addEventListener('click', () => {
      setReadDepth('full');
      document.getElementById('readerContentStart')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('btnFocusSummaryMode')?.addEventListener('click', () => {
      setReadDepth('summary');
      document.getElementById('readerContentStart')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('btnScrollToEndSummary')?.addEventListener('click', () => {
      const el = document.getElementById('subSummaryEnd');
      if (el) {
        el.open = true;
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    document.getElementById('btnOpenAllModules')?.addEventListener('click', () => setMode('layer2'));
    document.getElementById('btnOpenAllModulesInline')?.addEventListener('click', () => setMode('layer2'));

    document.getElementById('btnToggleTasykil')?.addEventListener('click', toggleTasykilState);

    document.getElementById('btnToggleArFont')?.addEventListener('click', () => {
      state.arFont = state.arFont === 'amiri' ? 'almarai' : 'amiri';
      localStorage.setItem(STORAGE_KEYS.arFont, state.arFont);
      applyThemeAndFonts();
      renderReaderView();
    });

    document.getElementById('btnTtsPlayAll')?.addEventListener('click', playAllArabicInSubtopic);
    document.getElementById('btnSubUsrahCopy')?.addEventListener('click', openUsrahModal);

    readerShell.querySelectorAll('.btn-speak-ar').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.idx);
        const alreadyPlaying = btn.classList.contains('playing');
        stopTTS();
        if (!alreadyPlaying && arItems[i]?.text) {
          speakArabicText(arItems[i].text, i, () => stopTTS());
        }
      });
    });

    document.getElementById('btnPrevSub')?.addEventListener('click', () => prev && jumpToSubtopic(prev.ci, prev.si, 'layer1'));
    document.getElementById('btnNextSub')?.addEventListener('click', () => next && jumpToSubtopic(next.ci, next.si, 'layer1'));
    document.getElementById('btnSegmentHome')?.addEventListener('click', () => jumpToSubtopic(0, 0, 'layer1', { scrollTarget: 'top' }));
    document.getElementById('btnGoSummaryThis')?.addEventListener('click', () => setMode('quiz'));
    document.getElementById('btnHeroStartUsul1')?.addEventListener('click', () => jumpToSubtopic(1, 0, 'layer1'));
    document.getElementById('btnHeroOpen20Usul')?.addEventListener('click', openSpotlightModal);
    document.getElementById('btnHeroPeradaban')?.addEventListener('click', openPeradabanModal);
    readerShell.querySelectorAll('.dock-tile').forEach((btn) => {
      btn.addEventListener('click', () => jumpToSubtopic(Number(btn.dataset.chap), Number(btn.dataset.sub), 'layer1'));
    });
  }

  // ==================== VIEW 2: SUMMARY & MODULES ====================
  function renderLayer2Summary() {
    const chapCount = (DATA.chapters || []).length;
    const subCount = (DATA.chapters || []).reduce((acc, c) => acc + (c.subtopics || []).length, 0);
    const modCount = (EXTRAS.modules || []).length;
    const chapCards = DATA.chapters.map((ch, ci) => {
      const subsHtml = ch.subtopics.map((sub, si) => {
        const pts = (sub.summary_points || []).map((p) => `<li>${formatMsRich(p)}</li>`).join('');
        return `<div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border-subtle);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <strong style="color:var(--gold-soft);">${esc(sub.title)}</strong>
            <button class="chip-btn" type="button" data-jump-c="${ci}" data-jump-s="${si}">Baca Teks →</button>
          </div>
          <ul style="margin:6px 0 0 18px;padding:0;font-size:0.88rem;color:var(--text-secondary);">${pts}</ul>
        </div>`;
      }).join('');
      return `<div class="info-card">
        <span class="badge-tag">${esc(ch.number)}</span>
        <h3 style="margin:4px 0 0;">${esc(ch.title)}</h3>
        <div class="text-ar" style="font-size:1.15rem;line-height:1.6;">${esc(formatAr(ch.title_ar))}</div>
        ${subsHtml}
      </div>`;
    }).join('');

    const modCards = (EXTRAS.modules || []).map((m) => `
      <div class="info-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="badge-tag">${esc(m.num)} · ${esc(m.level)}</span>
          <span style="font-size:0.78rem;color:var(--text-muted);">${esc(m.duration)}</span>
        </div>
        <h3 style="margin:4px 0;">${esc(m.title)}</h3>
        <p style="margin:0;font-size:0.88rem;color:var(--text-secondary);">${esc(m.summary)}</p>
        <ul style="margin:4px 0 6px 18px;padding:0;font-size:0.84rem;color:var(--text-muted);">
          ${(m.objectives || []).map((o) => `<li>${esc(o)}</li>`).join('')}
        </ul>
        <button class="btn-outline" type="button" data-jump-c="${m.chapIdx}" data-jump-s="${m.subIdx}">Buka Bahagian Berkaitan →</button>
      </div>
    `).join('');

    readerShell.innerHTML = `
      <div class="section-banner">
        <h2>Ringkasan Eksekutif &amp; ${modCount} Modul Pengajian Usul 20</h2>
        <p style="margin:0;color:var(--text-secondary);">Himpunan inti pati bagi kesemua ${chapCount} bab dan ${subCount} subtopik bersama silibus pengajian berstruktur ${modCount} modul (${esc(DATA.title)}).</p>
      </div>
      <h3 style="color:var(--gold-soft);margin:8px 0 12px;">${modCount} Modul Usrah &amp; Tadabbur al-Uṣūl al-‘Isyrīn</h3>
      <div class="card-grid-2" style="margin-bottom:26px;">${modCards}</div>
      <h3 style="color:var(--gold-soft);margin:8px 0 12px;">Ringkasan Terperinci Mengikut Bab &amp; Usul</h3>
      <div style="display:flex;flex-direction:column;gap:14px;">${chapCards}</div>
    `;

    readerShell.querySelectorAll('[data-jump-c]').forEach((btn) => {
      btn.addEventListener('click', () => jumpToSubtopic(Number(btn.dataset.jumpC), Number(btn.dataset.jumpS), 'layer1'));
    });
  }

  // ==================== VIEW 3: LAYER 3 (MUTIARA HIKMAH) ====================
  function renderLayer3Quotes() {
    const quotes = DATA.quotes || [];
    const html = quotes.map((q) => `
      <div class="info-card" style="border-left:3px solid var(--gold);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span class="badge-tag">Hikmah #${esc(q.id)} · ${esc(q.topic)}</span>
        </div>
        ${q.arabic ? `<div class="text-ar" dir="rtl" style="font-size:1.25rem;line-height:1.9;">${esc(formatAr(q.arabic))}</div>` : ''}
        <p style="margin:0;font-size:0.93rem;">${esc(q.text)}</p>
        <div style="font-size:0.83rem;color:var(--emerald);background:rgba(62,207,155,0.07);padding:9px 12px;border-radius:8px;">
          <strong>Pengajaran:</strong> ${esc(q.lesson)}
        </div>
      </div>
    `).join('');

    readerShell.innerHTML = `
      <div class="section-banner">
        <h2>${quotes.length} Mutiara Hikmah &amp; Kaedah Kefahaman Usul 20</h2>
        <p style="margin:0;color:var(--text-secondary);">Petikan hikmah dan kaedah syariah terpilih dalam bahasa Arab dan Bahasa Melayu daripada <em>${esc(DATA.title)}</em> (${esc(DATA.author)} &amp; ${esc(DATA.commentator)}).</p>
      </div>
      <div class="card-grid-2">${html}</div>
    `;
  }

  // ==================== VIEW 4: INFOGRAPHICS ====================
  function renderInfographicsView() {
    const book = BOOKS[state.bookId];
    const infos = EXTRAS.infographics || [];
    const html = infos.map((inf) => {
      const panelsHtml = (inf.panels || []).length
        ? `<div class="infographic-panels-grid">
            ${inf.panels.map((pn) => `
              <div class="panel-node-card tone-${esc(pn.tone || 'emerald')}">
                <div class="panel-node-title">${esc(pn.tag)}</div>
                <ul class="panel-node-list">
                  ${(pn.points || []).map((pt) => `<li>${esc(pt)}</li>`).join('')}
                </ul>
              </div>
            `).join('')}
          </div>`
        : '';

      return `
      <div class="info-card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
          <span class="badge-tag">INFOGRAFIK INTERAKTIF</span>
          <button class="chip-btn" type="button" data-jump-c="${inf.chapIdx}" data-jump-s="${inf.subIdx}">Baca Huraian →</button>
        </div>
        <h3 style="margin:4px 0 2px;">${esc(inf.title)}</h3>
        <div style="font-size:0.84rem;color:var(--gold);margin-bottom:6px;">${esc(inf.subtitle)}</div>
        <div class="svg-wrapper">
          <img src="${esc(inf.file)}" alt="${esc(inf.title)}">
        </div>
        ${panelsHtml}
        <p style="margin:4px 0 0;font-size:0.87rem;color:var(--text-secondary);">${esc(inf.summary)}</p>
      </div>`;
    }).join('');

    readerShell.innerHTML = `
      <div class="section-banner">
        <h2>Peta Konsep &amp; Infografik Usul 20 (${infos.length} Rajah)</h2>
        <p style="margin:0;color:var(--text-secondary);">${esc(book.infoSubtitle)}</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:18px;">${html}</div>
    `;

    readerShell.querySelectorAll('[data-jump-c]').forEach((btn) => {
      btn.addEventListener('click', () => jumpToSubtopic(Number(btn.dataset.jumpC), Number(btn.dataset.jumpS), 'layer1'));
    });
  }

  // ==================== VIEW 5: GLOSSARY ====================
  function renderGlossaryView() {
    const list = EXTRAS.glossary || [];
    const cats = ['Semua', ...Array.from(new Set(list.map((g) => g.cat)))];
    const q = normalizeSearchText(state.glossaryFilter);

    const filtered = list.filter((g) => {
      const matchCat = state.glossaryCat === 'Semua' || g.cat === state.glossaryCat;
      const matchQ = !q || normalizeSearchText(g.term).includes(q) || normalizeSearchText(g.arab).includes(q) || normalizeSearchText(g.def).includes(q);
      return matchCat && matchQ;
    });

    readerShell.innerHTML = `
      <div class="section-banner">
        <h2>Glosari Istilah Ilmiah Usul 20 (${list.length} Entri)</h2>
        <p style="margin:0;color:var(--text-secondary);">Kamus dwibahasa istilah teras akidah, usul fiqh, bidaah, dan manhaj kefahaman Islam berpandukan transliterasi JAKIM–DBP.</p>
      </div>
      <div class="filter-row">
        <input class="filter-input" id="glossarySearchInput" type="text" placeholder="Cari istilah glosari (cth: al-syumūl, bidaah, takfīr)..." value="${esc(state.glossaryFilter)}">
        ${cats.map((c) => `<button class="chip-btn ${state.glossaryCat === c ? 'active' : ''}" data-gcat="${esc(c)}" type="button">${esc(c)}</button>`).join('')}
      </div>
      <div class="card-grid-2">
        ${filtered.map((g) => `
          <div class="info-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <strong style="font-size:1.05rem;color:var(--gold-soft);">${esc(g.term)}</strong>
              <span class="badge-tag">${esc(g.cat)}</span>
            </div>
            <div class="text-ar" dir="rtl" style="font-size:1.3rem;line-height:1.5;">${esc(formatAr(g.arab))}</div>
            <p style="margin:0;font-size:0.88rem;color:var(--text-secondary);">${esc(g.def)}</p>
          </div>
        `).join('') || '<div class="info-card">Tiada istilah sepadan ditemui.</div>'}
      </div>
    `;

    document.getElementById('glossarySearchInput')?.addEventListener('input', (ev) => {
      state.glossaryFilter = ev.target.value;
      renderMain();
      const inp = document.getElementById('glossarySearchInput');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    });

    readerShell.querySelectorAll('[data-gcat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.glossaryCat = btn.dataset.gcat;
        renderMain();
      });
    });
  }

  // ==================== VIEW 6: ARCHIVE ====================
  function renderArchiveView() {
    const tabs = [
      { id: 'references', label: `Indeks Dalil Al-Quran & Hadis (${(EXTRAS.references || []).length})` },
      { id: 'scholars', label: `Tokoh & Pengarang (${(EXTRAS.scholars || []).length})` },
      { id: 'bibliography', label: `Bibliografi & Sumber Rujukan` }
    ];

    let bodyHtml = '';
    if (state.archiveTab === 'references') {
      bodyHtml = `<div class="card-grid-2">
        ${(EXTRAS.references || []).map((r) => `
          <div class="info-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge-tag">${esc(r.type)}</span>
              <strong style="font-size:0.85rem;color:var(--gold-soft);">${esc(r.source)}</strong>
            </div>
            <div class="text-ar" dir="rtl" style="font-size:1.22rem;line-height:1.85;">${esc(formatAr(r.text))}</div>
            <p style="margin:0;font-size:0.87rem;color:var(--text-secondary);">${esc(r.meaning)}</p>
            <div>
              <button class="btn-outline" type="button" data-jump-c="${r.chapIdx}" data-jump-s="${r.subIdx}">Lihat Konteks dalam Buku →</button>
            </div>
          </div>
        `).join('')}
      </div>`;
    } else if (state.archiveTab === 'scholars') {
      bodyHtml = `<div class="card-grid-2">
        ${(EXTRAS.scholars || []).map((s) => `
          <div class="info-card">
            <span class="badge-tag">${esc(s.era)}</span>
            <h3 style="margin:4px 0 0;color:var(--gold-soft);">${esc(s.name)}</h3>
            <div class="text-ar" dir="rtl" style="font-size:1.2rem;line-height:1.5;">${esc(formatAr(s.arab))}</div>
            <div style="font-size:0.82rem;color:var(--emerald);font-weight:700;">${esc(s.role)}</div>
            <p style="margin:0;font-size:0.87rem;color:var(--text-secondary);">${esc(s.contribution)}</p>
          </div>
        `).join('')}
      </div>`;
    } else {
      bodyHtml = `<div style="display:flex;flex-direction:column;gap:14px;">
        ${(EXTRAS.bibliography || []).map((grp) => `
          <div class="info-card">
            <h3 style="margin:0 0 6px;color:var(--gold-soft);">${esc(grp.category)}</h3>
            <ul style="margin:0 0 0 18px;padding:0;color:var(--text-secondary);font-size:0.9rem;">
              ${(grp.items || []).map((it) => `<li style="margin-bottom:6px;">${esc(it)}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>`;
    }

    const book = BOOKS[state.bookId];
    readerShell.innerHTML = `
      <div class="section-banner">
        <h2>Arkib Dalil, Tokoh Sarjana &amp; Bibliografi Buku</h2>
        <p style="margin:0;color:var(--text-secondary);">${esc(book.archiveSubtitle)}</p>
      </div>
      <div class="subtabs-row">
        ${tabs.map((t) => `<button class="chip-btn ${state.archiveTab === t.id ? 'active' : ''}" data-atab="${t.id}" type="button">${t.label}</button>`).join('')}
      </div>
      ${bodyHtml}
    `;

    readerShell.querySelectorAll('[data-atab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.archiveTab = btn.dataset.atab;
        renderMain();
      });
    });

    readerShell.querySelectorAll('[data-jump-c]').forEach((btn) => {
      btn.addEventListener('click', () => jumpToSubtopic(Number(btn.dataset.jumpC), Number(btn.dataset.jumpS), 'layer1'));
    });
  }

  // ==================== VIEW 7: 5-TYPE INTERACTIVE QUIZ ====================
  function isQuestionCorrect(q) {
    const ans = quizState.answers[q.id];
    if (ans == null) return false;
    if (q.type === 'single' || q.type === 'tf') return ans === q.answer;
    if (q.type === 'multi') {
      if (!Array.isArray(ans)) return false;
      return [...ans].sort().join(',') === [...q.answer].sort().join(',');
    }
    if (q.type === 'fill') {
      const clean = String(ans).trim().toLowerCase();
      return (q.answers || []).some((x) => x.toLowerCase() === clean);
    }
    if (q.type === 'match') {
      return (q.pairs || []).every((p, idx) => ans[idx] === p.right);
    }
    return false;
  }

  function renderQuizView() {
    const gid = quizState.activeGroup;
    const questions = QUIZ_LIST.filter((q) => q.group === gid);
    const showSchema = Boolean(quizState.schemaOpen[gid]);

    const groupCards = QUIZ_GROUPS.map((g) => `
      <button class="quiz-group-card ${g.id === gid ? 'active' : ''}" data-qgroup="${esc(g.id)}" type="button">
        <div style="font-size:0.74rem;color:var(--gold);font-weight:800;">${esc(g.range)}</div>
        <div style="font-weight:700;font-size:0.9rem;margin:2px 0;">${esc(g.title)}</div>
        <div style="font-size:0.78rem;color:var(--text-muted);">${esc(g.desc)}</div>
      </button>
    `).join('');

    const totalCorrect = questions.filter((q) => quizState.checked[q.id] && isQuestionCorrect(q)).length;
    const totalAnswered = questions.filter((q) => quizState.checked[q.id]).length;

    const qHtml = questions.map((q, idx) => {
      const checked = Boolean(quizState.checked[q.id]) || showSchema;
      const userAns = quizState.answers[q.id];
      let body = '';

      if (q.type === 'single') {
        body = (q.options || []).map((opt, oi) => {
          let cls = 'quiz-opt-btn';
          if (userAns === oi) cls += ' selected';
          if (checked) {
            if (oi === q.answer) cls += ' correct';
            else if (userAns === oi) cls += ' wrong';
          }
          return `<button class="${cls}" type="button" data-qopt="${esc(q.id)}" data-oi="${oi}">${esc(opt)}</button>`;
        }).join('');
      } else if (q.type === 'tf') {
        body = [true, false].map((val) => {
          let cls = 'quiz-opt-btn';
          if (userAns === val) cls += ' selected';
          if (checked) {
            if (val === q.answer) cls += ' correct';
            else if (userAns === val) cls += ' wrong';
          }
          return `<button class="${cls}" type="button" data-qtf="${esc(q.id)}" data-val="${val}">${val ? 'Benar / Tepat' : 'Palsu / Tidak Tepat'}</button>`;
        }).join('');
      } else if (q.type === 'multi') {
        const picked = Array.isArray(userAns) ? userAns : [];
        body = `<div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:4px;">Pilih semua jawapan yang betul:</div>` +
          (q.options || []).map((opt, oi) => {
            let cls = 'quiz-opt-btn';
            if (picked.includes(oi)) cls += ' selected';
            if (checked) {
              if ((q.answer || []).includes(oi)) cls += ' correct';
              else if (picked.includes(oi)) cls += ' wrong';
            }
            return `<button class="${cls}" type="button" data-qmulti="${esc(q.id)}" data-oi="${oi}">${picked.includes(oi) ? '☑' : '☐'} ${esc(opt)}</button>`;
          }).join('');
      } else if (q.type === 'fill') {
        body = `<input class="quiz-fill-input" type="text" data-qfill="${esc(q.id)}" placeholder="Taip istilah jawapan di sini..." value="${esc(userAns || '')}">`;
        if (checked) {
          body += `<div style="margin-top:6px;font-size:0.85rem;color:var(--emerald);">Jawapan tepat: <strong>${esc(q.displayAnswer)}</strong></div>`;
        }
      } else if (q.type === 'match') {
        const currentMap = (userAns && typeof userAns === 'object') ? userAns : {};
        const rights = (q.pairs || []).map((p) => p.right);
        body = (q.pairs || []).map((p, pi) => `
          <div class="quiz-match-row">
            <div style="font-weight:600;font-size:0.88rem;">${esc(p.left)}</div>
            <select data-qmatch="${esc(q.id)}" data-pi="${pi}">
              <option value="">-- Pilih padanan --</option>
              ${rights.map((r) => `<option value="${esc(r)}" ${currentMap[pi] === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}
            </select>
          </div>
        `).join('');
      }

      const statusBadge = checked
        ? (isQuestionCorrect(q)
            ? `<span class="badge-tag" style="border-color:#10B981;color:#34D399;">✓ Tepat</span>`
            : showSchema
              ? `<span class="badge-tag">Skema Terbuka</span>`
              : `<span class="badge-tag" style="border-color:#F43F5E;color:#FB7185;">✗ Semak Huraian</span>`)
        : `<span class="badge-tag">${esc(q.type.toUpperCase())}</span>`;

      return `<div class="quiz-question-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
          <strong style="color:var(--gold);">Soalan ${idx + 1}</strong>
          ${statusBadge}
        </div>
        <div style="font-weight:600;margin-bottom:8px;">${esc(q.question)}</div>
        ${body}
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button class="chip-btn" type="button" data-qcheck="${esc(q.id)}">Semak Jawapan</button>
          <button class="chip-btn" type="button" data-jump-c="${q.refChap}" data-jump-s="${q.refSub}">Rujuk Teks Buku →</button>
        </div>
        ${checked ? `<div class="quiz-explanation"><strong>Huraian:</strong> ${esc(q.explanation)}</div>` : ''}
      </div>`;
    }).join('');

    readerShell.innerHTML = `
      <div class="section-banner">
        <h2>Kuiz Penilaian Interaktif (${QUIZ_LIST.length} Soalan · 5 Format)</h2>
        <p style="margin:0;color:var(--text-secondary);">Mengandungi ${QUIZ_GROUPS.length} bahagian soalan objektif, benar/palsu, aneka pilihan, padanan, dan isi tempat kosong bagi <em>${esc(DATA.title)}</em>. Skor bahagian ini: <strong>${totalCorrect}/${questions.length}</strong> (Disemak: ${totalAnswered}).</p>
      </div>
      <div class="quiz-group-tabs">${groupCards}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
        <button class="btn-outline" id="btnToggleQuizSchema" type="button">${showSchema ? 'Tutup Skema Jawapan' : 'Buka Skema Jawapan'}</button>
        <button class="btn-outline" id="btnResetQuizGroup" type="button">Set Semula Bahagian Ini</button>
      </div>
      ${qHtml}
    `;

    readerShell.querySelectorAll('[data-qgroup]').forEach((b) => {
      b.addEventListener('click', () => {
        quizState.activeGroup = b.dataset.qgroup;
        saveQuizState();
        renderMain();
      });
    });

    readerShell.querySelectorAll('[data-qopt]').forEach((b) => {
      b.addEventListener('click', () => {
        quizState.answers[b.dataset.qopt] = Number(b.dataset.oi);
        saveQuizState();
        renderMain();
      });
    });

    readerShell.querySelectorAll('[data-qtf]').forEach((b) => {
      b.addEventListener('click', () => {
        quizState.answers[b.dataset.qtf] = b.dataset.val === 'true';
        saveQuizState();
        renderMain();
      });
    });

    readerShell.querySelectorAll('[data-qmulti]').forEach((b) => {
      b.addEventListener('click', () => {
        const qid = b.dataset.qmulti;
        const oi = Number(b.dataset.oi);
        const cur = Array.isArray(quizState.answers[qid]) ? [...quizState.answers[qid]] : [];
        const pos = cur.indexOf(oi);
        if (pos >= 0) cur.splice(pos, 1);
        else cur.push(oi);
        quizState.answers[qid] = cur;
        saveQuizState();
        renderMain();
      });
    });

    readerShell.querySelectorAll('[data-qfill]').forEach((inp) => {
      inp.addEventListener('input', () => {
        quizState.answers[inp.dataset.qfill] = inp.value;
        saveQuizState();
      });
    });

    readerShell.querySelectorAll('[data-qmatch]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const qid = sel.dataset.qmatch;
        const pi = Number(sel.dataset.pi);
        const cur = (quizState.answers[qid] && typeof quizState.answers[qid] === 'object') ? { ...quizState.answers[qid] } : {};
        cur[pi] = sel.value;
        quizState.answers[qid] = cur;
        saveQuizState();
      });
    });

    readerShell.querySelectorAll('[data-qcheck]').forEach((b) => {
      b.addEventListener('click', () => {
        quizState.checked[b.dataset.qcheck] = true;
        saveQuizState();
        renderMain();
      });
    });

    readerShell.querySelectorAll('[data-jump-c]').forEach((b) => {
      b.addEventListener('click', () => jumpToSubtopic(Number(b.dataset.jumpC), Number(b.dataset.jumpS), 'layer1'));
    });

    document.getElementById('btnToggleQuizSchema')?.addEventListener('click', () => {
      if (quizState.schemaOpen[gid]) {
        quizState.schemaOpen[gid] = false;
        saveQuizState();
        renderMain();
      } else {
        pendingUnlockGroup = gid;
        openModal('modalQuizLock');
      }
    });

    document.getElementById('btnResetQuizGroup')?.addEventListener('click', () => {
      questions.forEach((q) => {
        delete quizState.answers[q.id];
        delete quizState.checked[q.id];
      });
      quizState.schemaOpen[gid] = false;
      saveQuizState();
      renderMain();
    });
  }

  // ==================== VIEW 8: TANYA BUKU (AI) ====================
  const ASK_STOPWORDS = new Set([
    'apa', 'apakah', 'siapa', 'siapakah', 'bila', 'bilakah', 'mana', 'manakah',
    'bagaimana', 'bagaimanakah', 'mengapa', 'kenapa', 'adakah', 'berapakah',
    'yang', 'dan', 'atau', 'serta', 'di', 'ke', 'dari', 'daripada', 'kepada',
    'pada', 'dalam', 'untuk', 'bagi', 'dengan', 'oleh', 'tentang', 'mengenai',
    'adalah', 'ialah', 'merupakan', 'iaitu', 'yakni', 'ini', 'itu', 'tersebut',
    'saya', 'aku', 'kita', 'kami', 'anda', 'kamu', 'mereka', 'beliau', 'dia',
    'boleh', 'dapat', 'ada', 'tiada', 'tidak', 'bukan', 'sila', 'tolong',
    'terangkan', 'jelaskan', 'nyatakan', 'huraikan', 'ceritakan', 'sebutkan',
    'maksud', 'erti', 'definisi', 'apalah'
  ]);

  function normalizeSearchText(raw) {
    return stripTasykil(String(raw || '').toLowerCase())
      .replace(/[āàáâ]/g, 'a')
      .replace(/[īìíî]/g, 'i')
      .replace(/[ūùúû]/g, 'u')
      .replace(/ṣ/g, 's')
      .replace(/ḍ/g, 'd')
      .replace(/ṭ/g, 't')
      .replace(/ẓ/g, 'z')
      .replace(/ḥ/g, 'h')
      .replace(/[‘’'`´]/g, '')
      .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function extractSearchTokens(query) {
    const norm = normalizeSearchText(query);
    if (!norm) return [];
    const tokens = norm.split(/\s+/).filter((t) => (t.length >= 2 || /^\d+$/.test(t)) && !ASK_STOPWORDS.has(t));
    if (tokens.length > 0) return Array.from(new Set(tokens));
    return Array.from(new Set(norm.split(/\s+/).filter((t) => t.length >= 2 || /^\d+$/.test(t))));
  }

  function scoreTokensAgainstText(tokens, normPhrase, textNorm, weight, phraseWeight = 0) {
    let s = 0;
    let hits = 0;
    if (phraseWeight && normPhrase.length >= 4 && textNorm.includes(normPhrase)) {
      s += phraseWeight;
    }
    for (const tok of tokens) {
      if (textNorm.includes(tok)) {
        s += weight;
        hits += 1;
      }
    }
    return { score: s, hits };
  }

  function retrieveRelevantPassages(query, scope = askState.bookScope) {
    const tokens = extractSearchTokens(query);
    const normPhrase = normalizeSearchText(query);
    if (!tokens.length && normPhrase.length < 2) return [];

    const targetBookIds = scope === 'both'
      ? ['usul20', 'fahmul_islam']
      : (BOOKS[scope] ? [scope] : [state.bookId]);

    const perBookCandidates = [];
    const glossaryMatches = [];

    for (const bid of targetBookIds) {
      const book = BOOKS[bid];
      if (!book) continue;
      const prefix = bid === 'fahmul_islam' ? 'FAHM' : 'U20';
      const authorShort = bid === 'fahmul_islam' ? 'Jum‘ah Amīn' : 'Dr. Zaydān';
      const extras = book.extras || {};
      const subBoostMap = new Map();
      const bookCandidates = [];

      const addSubBoost = (key, extraScore, extraText) => {
        if (!key) return;
        const prev = subBoostMap.get(key) || { score: 0, texts: [] };
        prev.score += extraScore;
        if (extraText) prev.texts.push(extraText);
        subBoostMap.set(key, prev);
      };

      (extras.modules || []).forEach((m) => {
        const mText = `${m.num || ''} ${m.title || ''} ${m.summary || ''} ${(m.objectives || []).join(' ')}`;
        const mRes = scoreTokensAgainstText(tokens, normPhrase, normalizeSearchText(mText), 4, 8);
        if (mRes.score > 0 && Number.isInteger(m.chapIdx) && Number.isInteger(m.subIdx)) {
          addSubBoost(`idx:${m.chapIdx}:${m.subIdx}`, mRes.score, `${m.num}: ${m.title} — ${m.summary || ''}`);
        }
      });

      (extras.glossary || []).forEach((g) => {
        const gText = `${g.term || ''} ${g.arab || ''} ${g.cat || ''} ${g.def || ''}`;
        const gRes = scoreTokensAgainstText(tokens, normPhrase, normalizeSearchText(gText), 5, 12);
        if (gRes.score > 0) {
          glossaryMatches.push({
            bookId: bid,
            prefix,
            authorShort,
            score: gRes.score + gRes.hits * 2,
            term: g.term,
            arab: g.arab || '',
            def: g.def || ''
          });
        }
      });

      (book.data?.chapters || []).forEach((ch, ci) => {
        const chTitleNorm = normalizeSearchText(`${ch.number || ''} ${ch.title || ''} ${ch.title_ar || ''}`);
        (ch.subtopics || []).forEach((sub, si) => {
          const subTitleNorm = normalizeSearchText(`${sub.title || ''} ${sub.title_ar || ''}`);
          const summaryNorm = normalizeSearchText((sub.summary_points || []).join(' '));
          const footnoteNorm = normalizeSearchText((sub.footnotes || []).map((f) => `${f.ms || ''} ${f.ar || ''}`).join(' '));
          const msTexts = (sub.malay_items || []).map((it) => it?.text || '').filter(Boolean);
          const arTexts = (sub.arabic_items || []).map((it) => it?.text || '').filter(Boolean);
          const bodyNorm = normalizeSearchText(`${msTexts.join(' ')} ${arTexts.join(' ')}`);

          let score = 0;
          let matchedTokens = 0;

          if (normPhrase.length >= 4) {
            if (subTitleNorm.includes(normPhrase)) score += 16;
            if (summaryNorm.includes(normPhrase)) score += 10;
            if (bodyNorm.includes(normPhrase)) score += 10;
          }

          for (const tok of tokens) {
            let hitThisTok = false;
            if (subTitleNorm.includes(tok)) { score += 8; hitThisTok = true; }
            if (chTitleNorm.includes(tok)) { score += 4; hitThisTok = true; }
            if (summaryNorm.includes(tok)) { score += 5; hitThisTok = true; }
            if (footnoteNorm.includes(tok)) { score += 3; hitThisTok = true; }
            if (bodyNorm.includes(tok)) {
              const occurrences = Math.min(4, bodyNorm.split(tok).length - 1);
              score += 2 + occurrences;
              hitThisTok = true;
            }
            if (hitThisTok) matchedTokens += 1;
          }

          const boostByIdx = subBoostMap.get(`idx:${ci}:${si}`);
          score += boostByIdx?.score || 0;
          if (score <= 0) return;
          score += matchedTokens * 3;

          const scoredParas = msTexts.map((txt, idx) => {
            const pNorm = normalizeSearchText(`${txt} ${arTexts[idx] || ''}`);
            let pScore = 0;
            for (const tok of tokens) if (pNorm.includes(tok)) pScore += 1;
            return { idx, txt, pScore };
          });

          const topParas = scoredParas
            .filter((p) => p.pScore > 0)
            .sort((a, b) => b.pScore - a.pScore || a.idx - b.idx)
            .slice(0, 6)
            .sort((a, b) => a.idx - b.idx)
            .map((p) => p.txt);

          const summaryBlock = (sub.summary_points || []).length ? `Inti Pati: ${(sub.summary_points || []).join(' ')}` : '';
          const fullExcerpt = [summaryBlock, ...(topParas.length ? topParas : msTexts.slice(0, 4)), ...(boostByIdx?.texts || [])]
            .filter(Boolean).join('\n').slice(0, 2300);
          const snippetSource = topParas[0] || msTexts[0] || sub.summary_points?.[0] || '';

          bookCandidates.push({
            bookId: bid,
            targetMode: 'layer1',
            ci,
            si,
            score,
            ref: `${prefix} • ${ch.number} • ${sub.title}`,
            tag: `[${prefix} · ${authorShort}] ${ch.number} • ${sub.title}`,
            snippet: snippetSource.slice(0, 175) + (snippetSource.length > 175 ? '...' : ''),
            text: fullExcerpt
          });
        });
      });

      bookCandidates.sort((a, b) => b.score - a.score);
      perBookCandidates.push(bookCandidates.slice(0, targetBookIds.length > 1 ? 3 : 5));
    }

    const results = perBookCandidates.flat().sort((a, b) => b.score - a.score).slice(0, 6);

    if (glossaryMatches.length) {
      glossaryMatches.sort((a, b) => b.score - a.score);
      const topGloss = glossaryMatches.slice(0, 4);
      const gLead = topGloss[0];
      results.push({
        bookId: gLead.bookId,
        targetMode: 'glossary',
        ci: 0,
        si: 0,
        score: gLead.score,
        ref: `${gLead.prefix} • Glosari Istilah`,
        tag: `[${gLead.prefix} · ${gLead.authorShort}] Glosari (${topGloss.map((g) => g.term).join(', ')})`,
        snippet: `${gLead.term} (${gLead.arab}): ${gLead.def}`.slice(0, 175),
        text: topGloss.map((g) => `[${g.prefix}] ${g.term} (${g.arab}): ${g.def}`).join('\n')
      });
    }

    return results;
  }

  function formatAskAnswerHtml(rawText) {
    const safe = esc(rawText);
    const withFormatting = safe
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\n]+)\*/g, '<em>$1</em>')
      .replace(/\[((?:U20|FAHM)\s*[•·][^\]\n]+)\]/g, '<span class="ask-cite-tag">[$1]</span>');
    return withFormatting.split(/\n{2,}/).map((para) => `<p>${para.replace(/\n/g, '<br>')}</p>`).join('');
  }

  async function submitAskQuestion() {
    const q = String(askState.question || '').trim();
    if (q.length < 3) {
      askState.error = 'Sila taip soalan sekurang-kurangnya 3 aksara.';
      renderMain();
      return;
    }

    if (!navigator.onLine) {
      askState.error = 'Anda sedang berada di luar talian (offline). Ciri Tanya Buku (AI) memerlukan sambungan internet, namun anda masih boleh menggunakan Carian Dwibahasa (Ctrl+K) secara offline.';
      renderMain();
      return;
    }

    const scope = ['both', 'usul20', 'fahmul_islam'].includes(askState.bookScope) ? askState.bookScope : 'both';
    const passages = retrieveRelevantPassages(q, scope);
    askState.sources = passages;
    askState.answer = '';
    askState.usedMode = '';
    askState.error = '';
    askState.model = '';

    if (askState.answerMode === 'strict' && !passages.length) {
      askState.error = 'Tiada petikan kata kunci yang sepadan ditemui dalam data risalah bagi mod Teks Buku Sahaja.';
      renderMain();
      return;
    }

    askState.loading = true;
    renderMain();

    try {
      const resp = await fetch('./api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: askState.answerMode,
          scope,
          question: q,
          passages: passages.map((p) => ({ ref: p.ref, text: p.text }))
        })
      });

      const contentType = resp.headers.get('content-type') || '';
      const data = contentType.includes('application/json') ? await resp.json().catch(() => null) : null;

      if (!resp.ok) {
        if (resp.status === 404 || resp.status === 405) {
          throw new Error('Endpoint /api/ask tidak ditemui di pelayan tempatan. Ciri ini aktif apabila dihoskan melalui Cloudflare Pages.');
        }
        throw new Error(data?.error || `Permintaan gagal (status ${resp.status}).`);
      }

      askState.answer = data?.answer || '';
      askState.model = data?.fallbackFrom
        ? `${data.model} (sandaran sementara ${data.fallbackFrom})`
        : (data?.model || '');
      askState.usedMode = data?.mode || askState.answerMode;
      if (!askState.answer) {
        askState.error = 'Tiada jawapan diterima daripada AI. Sila cuba lagi.';
      }
    } catch (err) {
      askState.error = err?.message || 'Gagal menghubungi perkhidmatan AI buat masa ini.';
    } finally {
      askState.loading = false;
      renderMain();
    }
  }

  function renderAskView() {
    const scope = ['both', 'usul20', 'fahmul_islam'].includes(askState.bookScope) ? askState.bookScope : 'both';
    const activeBookObj = BOOKS[scope] || BOOKS[state.bookId];
    const dualSamplePrompts = [
      'Apakah makna kesyumulan Islam dalam Usul Pertama menurut Dr. Zaydān dan Syeikh Jum‘ah Amīn?',
      'Apakah perbezaan antara bidaah hakiki dengan bidaah idafiyah menurut Usul 11 dan 12?',
      'Mengapakah amalan hati lebih utama daripada amalan anggota dalam Usul 17?',
      'Bagaimanakah Usul 19 menyelaraskan antara nas syarak dengan fakta sains moden?',
      'Bilakah seseorang Muslim tidak boleh dikafirkan menurut Usul ke-20?'
    ];
    const samplePrompts = scope === 'both' ? dualSamplePrompts : (activeBookObj?.samplePrompts || dualSamplePrompts);

    const scopeOptions = [
      { id: 'both', label: 'Kedua-dua Naskhah (Zaydān & Jum‘ah Amīn)' },
      { id: 'usul20', label: 'Buku 1: Dr. ‘Abd al-Karīm Zaydān' },
      { id: 'fahmul_islam', label: 'Buku 2: Syeikh Jum‘ah Amīn' }
    ];

    const modeOptions = [
      { id: 'hybrid', label: 'Buku + Huraian Luas (AI)' },
      { id: 'strict', label: 'Teks Buku Sahaja (Ketat)' }
    ];

    const modeDesc = scope === 'both'
      ? (askState.answerMode === 'hybrid'
        ? 'Menggabungkan petikan Syarah Usul 20 [U20] (Dr. Zaydān) dan Fahmu al-Islām [FAHM] (Syeikh Jum‘ah Amīn), diikuti huraian lanjutan AI secara berlabel.'
        : 'Menjawab 100% hanya berdasarkan petikan yang ditemui daripada kedua-dua naskhah [U20] & [FAHM] tanpa tambahan luar.')
      : (askState.answerMode === 'hybrid'
        ? (activeBookObj?.askHybridDesc || 'Mengutamakan petikan buku, diikuti huraian lanjutan oleh AI secara berlabel.')
        : (activeBookObj?.askStrictDesc || 'Menjawab 100% hanya berdasarkan petikan yang ditemui dalam data buku tanpa tambahan luar.'));

    const offlineNotice = !navigator.onLine
      ? `<div class="ask-status-banner info">Anda sedang berada di luar talian (offline). Sambungkan internet untuk menggunakan Tanya Buku (AI).</div>`
      : '';

    const errorHtml = askState.error ? `<div class="ask-status-banner error">${esc(askState.error)}</div>` : '';
    const loadingHtml = askState.loading ? `<div class="ask-status-banner info">Sedang menapis petikan dwibuku Syarah Usul 20 &amp; menyusun jawapan...</div>` : '';

    const answerTitle = (askState.usedMode || askState.answerMode) === 'strict'
      ? 'Jawapan Ketat Berasaskan Teks Risalah'
      : 'Jawapan Berpaksikan Risalah + Huraian AI';

    const answerHtml = askState.answer
      ? `<section class="ask-answer-card" aria-live="polite">
          <div class="ask-answer-header">
            <span class="ask-answer-title">${answerTitle}</span>
            ${askState.model ? `<span class="ask-model-badge">Model: ${esc(askState.model)}</span>` : ''}
          </div>
          <div class="ask-answer-body">${formatAskAnswerHtml(askState.answer)}</div>
        </section>`
      : '';

    const sourcesHtml = askState.sources.length
      ? `<section aria-label="Petikan Rujukan yang Dipadankan">
          <h3 class="ask-sources-heading">Petikan Risalah yang Dirujuk (${askState.sources.length} padanan teratas — klik untuk buka sumber):</h3>
          <div class="ask-sources-grid">
            ${askState.sources.map((s) => `
              <div class="search-hit ask-source-hit" role="button" tabindex="0" data-hit-book="${esc(s.bookId || state.bookId)}" data-hit-mode="${esc(s.targetMode || 'layer1')}" data-hit-c="${s.ci}" data-hit-s="${s.si}">
                <div style="font-size:0.78rem;font-weight:700;color:var(--gold);margin-bottom:4px;">${esc(s.tag)}</div>
                <div style="font-size:0.84rem;color:var(--text-secondary);">${esc(s.snippet)}</div>
              </div>
            `).join('')}
          </div>
        </section>`
      : '';

    readerShell.innerHTML = `
      <div class="section-banner">
        <h2>Tanya Buku (AI) — Syarah Usul 20 Dwibuku</h2>
        <p>${modeDesc}</p>
      </div>
      ${offlineNotice}
      <section class="ask-panel">
        <div class="ask-scope-row" role="group" aria-label="Sumber Naskhah Rujukan">
          <span class="ask-scope-label">Sumber buku:</span>
          ${scopeOptions.map((opt) => `
            <button class="ask-scope-pill ${scope === opt.id ? 'active' : ''}" data-ask-book-scope="${opt.id}" type="button" ${askState.loading ? 'disabled' : ''}>${esc(opt.label)}</button>
          `).join('')}
        </div>
        <div class="ask-scope-row" role="group" aria-label="Mod Jawapan AI">
          <span class="ask-scope-label">Mod jawapan:</span>
          ${modeOptions.map((opt) => `
            <button class="ask-scope-pill ${askState.answerMode === opt.id ? 'active' : ''}" data-ask-mode="${opt.id}" type="button" ${askState.loading ? 'disabled' : ''}>${esc(opt.label)}</button>
          `).join('')}
        </div>
        <div class="ask-chips" aria-label="Contoh Soalan">
          ${samplePrompts.map((sp) => `
            <button class="ask-chip-btn" data-ask-sample="${esc(sp)}" type="button" ${askState.loading ? 'disabled' : ''}>${esc(sp)}</button>
          `).join('')}
        </div>
        <form id="askKitabForm">
          <textarea id="askQuestionInput" class="ask-textarea" rows="3" maxlength="700" placeholder="Taip soalan anda tentang mana-mana daripada 20 Usul (Dr. Zaydān / Syeikh Jum‘ah Amīn)..." ${askState.loading ? 'disabled' : ''}>${esc(askState.question)}</textarea>
          <div class="ask-form-actions">
            <div class="ask-btn-group">
              <button class="btn-primary-emerald" id="btnAskSubmit" type="submit" ${askState.loading ? 'disabled' : ''}>${askState.loading ? 'Menjana Jawapan...' : 'Tanya Buku'}</button>
              <button class="btn-outline" id="btnAskClear" type="button" ${askState.loading ? 'disabled' : ''}>Kosongkan</button>
            </div>
            <span class="ask-hint">Tekan Ctrl+Enter untuk hantar</span>
          </div>
        </form>
      </section>
      ${loadingHtml}
      ${errorHtml}
      ${answerHtml}
      ${sourcesHtml}
    `;

    const inputEl = document.getElementById('askQuestionInput');
    inputEl?.addEventListener('input', (e) => { askState.question = e.target.value; });
    inputEl?.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !askState.loading) {
        e.preventDefault();
        submitAskQuestion();
      }
    });

    document.getElementById('askKitabForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!askState.loading) submitAskQuestion();
    });

    document.getElementById('btnAskClear')?.addEventListener('click', () => {
      askState.question = '';
      askState.answer = '';
      askState.usedMode = '';
      askState.error = '';
      askState.model = '';
      askState.sources = [];
      renderMain();
      document.getElementById('askQuestionInput')?.focus();
    });

    readerShell.querySelectorAll('[data-ask-book-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        askState.bookScope = btn.dataset.askBookScope;
        renderMain();
      });
    });

    readerShell.querySelectorAll('[data-ask-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        askState.answerMode = btn.dataset.askMode;
        renderMain();
      });
    });

    readerShell.querySelectorAll('[data-ask-sample]').forEach((btn) => {
      btn.addEventListener('click', () => {
        askState.question = btn.dataset.askSample;
        renderMain();
        document.getElementById('askQuestionInput')?.focus();
      });
    });

    readerShell.querySelectorAll('.ask-source-hit').forEach((el) => {
      const openSource = () => {
        const hitBook = el.dataset.hitBook || state.bookId;
        const targetMode = el.dataset.hitMode || 'layer1';
        const ci = Number(el.dataset.hitC);
        const si = Number(el.dataset.hitS);
        const destMode = targetMode === 'glossary' ? 'glossary' : 'layer1';
        if (hitBook !== state.bookId && BOOKS[hitBook]) {
          switchBook(hitBook, ci, si, destMode, { preserveAsk: true });
        } else if (destMode === 'glossary') {
          setMode('glossary');
        } else {
          jumpToSubtopic(ci, si, 'layer1');
        }
      };
      el.addEventListener('click', openSource);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openSource();
        }
      });
    });
  }

  function renderMain() {
    if (state.mode === 'layer1') renderReaderView();
    else if (state.mode === 'layer2') renderLayer2Summary();
    else if (state.mode === 'layer3') renderLayer3Quotes();
    else if (state.mode === 'infographics') renderInfographicsView();
    else if (state.mode === 'glossary') renderGlossaryView();
    else if (state.mode === 'archive') renderArchiveView();
    else if (state.mode === 'quiz') renderQuizView();
    else if (state.mode === 'ask') renderAskView();

    if (state.mode !== 'layer1') {
      const endBar = document.createElement('div');
      endBar.className = 'segment-end-bar';
      endBar.innerHTML = `
        <button class="btn-outline" id="btnBackToTopSegment" type="button">${ICONS.arrowUp}<span>Kembali ke Atas</span></button>
        <button class="btn-home-segment" id="btnModeHomeSegment" type="button">${ICONS.home}<span>Halaman Utama</span></button>
      `;
      readerShell.appendChild(endBar);
      document.getElementById('btnBackToTopSegment')?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      document.getElementById('btnModeHomeSegment')?.addEventListener('click', () => {
        jumpToSubtopic(0, 0, 'layer1', { scrollTarget: 'top' });
      });
    }

    updateReadingProgress();
  }

  // ==================== NATIVE <DIALOG> MODALS & GLOBAL SEARCH ====================
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el || typeof el.showModal !== 'function') return;
    if (!el.open) el.showModal();
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el || typeof el.close !== 'function') return;
    if (el.open) el.close();
  }

  function closeAllModals() {
    document.querySelectorAll('dialog.modal-dialog[open]').forEach((d) => d.close());
  }

  function setupDialogLightDismissFallback() {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, dialog); });
      dialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e, dialog)) dialog.close(); });
    }
  }

  function openSpotlightModal() {
    const body = document.getElementById('spotlightBody');
    const titleEl = document.getElementById('spotlightTitle');
    const book = BOOKS[state.bookId];
    if (titleEl && book) titleEl.textContent = book.spotlightTitle;
    if (body) {
      if (state.bookId === 'fahmul_islam') {
        const list = [];
        DATA.chapters.forEach((ch, ci) => {
          ch.subtopics.forEach((sub, si) => {
            list.push({
              ci,
              si,
              tag: sub.page_range || ch.number,
              title: sub.title,
              title_ar: sub.title_ar,
              summary: (sub.summary_points || [])[0] || ''
            });
          });
        });
        body.innerHTML = `
          <p class="modal-lead"><strong>Fahmu al-Islām fī Ẓilāl al-Uṣūl al-‘Isyrīn</strong> karya <strong>Al-Ustādh Jum‘ah Amīn ‘Abd al-‘Azīz</strong>. Peta pantas lengkap kesemua <strong>${list.length} subtopik mengikut Daftar Isi (Dedikasi, Mukadimah, Usul 1–20, Khātimah &amp; Bibliografi)</strong>:</p>
          <div class="spotlight-usul-list">
            ${list.map((u) => `
              <article class="spotlight-usul-card">
                <div class="spotlight-usul-head">
                  <div>
                    <span class="badge-tag">${esc(u.tag)}</span>
                    <h2 class="spotlight-usul-title">${esc(u.title)}</h2>
                  </div>
                  <button class="chip-btn" type="button" data-spot-c="${u.ci}" data-spot-s="${u.si}">Buka Bahagian →</button>
                </div>
                <div class="spotlight-usul-ar text-ar" dir="rtl" lang="ar">${esc(formatAr(u.title_ar))}</div>
                <p class="spotlight-usul-ms"><em>${formatMsRich(u.summary)}</em></p>
              </article>
            `).join('')}
          </div>
        `;
      } else {
        const usulList = [];
        DATA.chapters.forEach((ch, ci) => {
          ch.subtopics.forEach((sub, si) => {
            if (ci === 0) return;
            const matanAr = sub.arabic_items?.[1]?.text || sub.title_ar || '';
            const matanMs = sub.malay_items?.[1]?.text || '';
            usulList.push({
              ci,
              si,
              num: usulList.length + 1,
              title: sub.title,
              title_ar: sub.title_ar,
              matanAr,
              matanMs
            });
          });
        });

        body.innerHTML = `
          <p class="modal-lead"><strong>20 Usul Kefahaman Islam</strong> (<em>al-Uṣūl al-‘Isyrīn</em>) oleh Imām al-Syahīd Ḥasan al-Bannā rahimahullah dengan syarahan Dr. ‘Abd al-Karīm Zaydān. Setiap bingkai memaparkan teks penuh matan Arab bersama terjemahan <em>italic</em> di bahagian bawah:</p>
          <div class="spotlight-usul-list">
            ${usulList.map((u) => `
              <article class="spotlight-usul-card">
                <div class="spotlight-usul-head">
                  <div>
                    <span class="badge-tag">USUL ${u.num}</span>
                    <h2 class="spotlight-usul-title">${esc(u.title)}</h2>
                  </div>
                  <button class="chip-btn" type="button" data-spot-c="${u.ci}" data-spot-s="${u.si}">Baca Syarahan →</button>
                </div>
                <div class="spotlight-usul-ar text-ar" dir="rtl" lang="ar">${esc(formatAr(u.matanAr))}</div>
                <p class="spotlight-usul-ms"><em>${esc(u.matanMs)}</em></p>
              </article>
            `).join('')}
          </div>
        `;
      }

      body.querySelectorAll('[data-spot-c]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ci = Number(btn.dataset.spotC);
          const si = Number(btn.dataset.spotS);
          closeAllModals();
          jumpToSubtopic(ci, si, 'layer1');
        });
      });
    }
    openModal('modalSpotlight');
  }

  function openPeradabanModal() {
    const body = document.getElementById('peradabanModalBody');
    const titleEl = document.getElementById('peradabanModalTitle');
    const p = EXTRAS?.peradaban;
    if (titleEl && p?.title) titleEl.textContent = p.title;
    if (body && p) {
      const posHtml = p.positioning
        ? `<div class="peradaban-hero">
            <span class="badge-tag" style="margin-bottom:8px;">${esc(p.badge || 'UM · KN · PBI')}</span>
            <h2>${esc(p.positioning.heading || '')}</h2>
            ${(p.positioning.paragraphs || []).map((para) => `<p style="margin-top:6px;">${formatMsRich(para)}</p>`).join('')}
          </div>`
        : '';
      const domHtml = (p.domains || []).length
        ? `<div class="peradaban-domains">
            ${p.domains.map((d) => `<article class="peradaban-domain-card">
              <span class="peradaban-domain-badge">${esc(d.code)}</span>
              <h3>${esc(d.title)}</h3>
              <div style="font-size:0.78rem;color:var(--gold-soft);font-weight:600;">${esc(d.focus || '')}</div>
              ${(d.points || []).map((pt) => `<p>• ${formatMsRich(pt)}</p>`).join('')}
            </article>`).join('')}
          </div>`
        : '';
      const actHtml = (p.actionKeys || []).length
        ? `<div class="peradaban-actions-grid">
            ${p.actionKeys.map((item) => `<div class="peradaban-action-card"><span>${formatMsRich(item)}</span></div>`).join('')}
          </div>`
        : '';
      const pdfHtml = `<div class="peradaban-pdf-bar">
        <div class="peradaban-pdf-copy">
          <strong>Dokumen Rujukan Umum UM · KN · PBI (PDF):</strong> Terokai kerangka lengkap Gagasan Ummah Fadhilah, Kuasa Nasional dan Peradaban Baru Islam untuk rujukan komprehensif.
        </div>
        <a class="btn-primary-emerald peradaban-pdf-btn" href="./Gagasan_Ummah_Fadhilah_Kuasa_Nasional_dan_PBI.pdf" target="_blank" rel="noopener noreferrer">Muat Turun / Buka PDF ↗</a>
      </div>`;
      body.innerHTML = posHtml + domHtml + actHtml + pdfHtml;
    }
    openModal('modalPeradaban');
  }

  function openUsrahModal() {
    const chap = DATA.chapters[state.chapIdx];
    const sub = chap?.subtopics[state.subIdx];
    const area = document.getElementById('usrahTextArea');
    const status = document.getElementById('usrahCopyStatus');
    if (status) status.textContent = '';
    if (chap && sub && area) {
      const points = (sub.summary_points || []).map((p, i) => `${i + 1}. ${p}`).join('\n');
      area.value =
        `🌿 *MUTIARA USRAH: ${String(DATA.title_ms || DATA.title || '').toUpperCase()}*\n` +
        `📚 ${chap.number}: ${sub.title}\n` +
        `✍️ Matan: ${DATA.author} | Syarah: ${DATA.commentator}\n\n` +
        `📝 *Intipati Utama:*\n${points}\n\n` +
        `✍️ _Suntingan & susunan web-PWA oleh @Nagieb.SY (Rujukan Usul 20)_`;
    }
    openModal('modalUsrahCopy');
  }

  function runGlobalSearch(raw) {
    const q = String(raw || '').trim().toLowerCase();
    const qNorm = normalizeSearchText(raw);
    const meta = document.getElementById('globalSearchMeta');
    const resultsBox = document.getElementById('globalSearchResults');
    if (!meta || !resultsBox) return;

    if (q.length < 2) {
      meta.textContent = 'Taip sekurang-kurangnya 2 aksara untuk memulakan carian dwibahasa merentasi Syarah Usul 20.';
      resultsBox.innerHTML = '';
      return;
    }

    const hits = [];
    (DATA.chapters || []).forEach((ch, ci) => {
      (ch.subtopics || []).forEach((sub, si) => {
        if (hits.length >= 30) return;
        const titleHit =
          sub.title.toLowerCase().includes(q) ||
          (qNorm.length >= 2 && normalizeSearchText(sub.title).includes(qNorm)) ||
          sub.title_ar.includes(raw.trim()) ||
          stripTasykil(sub.title_ar).includes(stripTasykil(raw.trim()));
        if (titleHit) {
          const preview = sub.malay_items?.[1]?.text || sub.malay_items?.[0]?.text || '';
          hits.push({
            tag: `${ch.number} • ${sub.title}`,
            snippet: preview.slice(0, 175) + (preview.length > 175 ? '...' : ''),
            ci,
            si
          });
          if (hits.length >= 30) return;
        }
        const msLen = sub.malay_items?.length || 0;
        for (let i = 0; i < msLen; i += 1) {
          const ms = sub.malay_items[i]?.text || '';
          const ar = sub.arabic_items?.[i]?.text || '';
          if (
            ms.toLowerCase().includes(q) ||
            (qNorm.length >= 2 && normalizeSearchText(ms).includes(qNorm)) ||
            ar.includes(raw.trim()) ||
            stripTasykil(ar).includes(stripTasykil(raw.trim()))
          ) {
            hits.push({
              tag: `${ch.number} • ${sub.title}`,
              snippet: ms.slice(0, 175) + (ms.length > 175 ? '...' : ''),
              ci,
              si
            });
            break;
          }
        }
      });
    });

    meta.textContent = `Ditemui ${hits.length} padanan teratas bagi "${raw.trim()}":`;
    resultsBox.innerHTML = hits.map((h) => `
      <div class="search-hit" data-hit-c="${h.ci}" data-hit-s="${h.si}">
        <div style="font-size:0.78rem;font-weight:700;color:var(--gold);margin-bottom:4px;">${esc(h.tag)}</div>
        <div style="font-size:0.86rem;color:var(--text-secondary);">${esc(h.snippet)}</div>
      </div>
    `).join('') || '<div class="search-meta">Tiada hasil sepadan ditemui. Cuba kata kunci lain.</div>';

    resultsBox.querySelectorAll('.search-hit').forEach((el) => {
      el.addEventListener('click', () => {
        closeAllModals();
        jumpToSubtopic(Number(el.dataset.hitC), Number(el.dataset.hitS), 'layer1');
      });
    });
  }

  // ==================== INITIALIZATION & BINDINGS ====================
  function bindEvents() {
    mobileMenuToggle?.addEventListener('click', () => {
      if (appSidebar?.classList.contains('open')) closeSidebar();
      else openSidebar();
    });
    sidebarBackdrop?.addEventListener('click', closeSidebar);

    document.getElementById('brandHomeBtn')?.addEventListener('click', () => jumpToSubtopic(0, 0, 'layer1', { scrollTarget: 'top' }));
    document.getElementById('btnQuickCover')?.addEventListener('click', () => {
      jumpToSubtopic(0, 0, 'layer1', { scrollTarget: 'top' });
      closeSidebar();
    });
    document.getElementById('btnQuickUsrah')?.addEventListener('click', () => {
      closeSidebar();
      openUsrahModal();
    });

    document.querySelectorAll('.risalah-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        if (tab.dataset.book !== state.bookId) {
          switchBook(tab.dataset.book, 0, 0, 'layer1');
        }
      });
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const nextBook = state.bookId === 'usul20' ? 'fahmul_islam' : 'usul20';
          switchBook(nextBook, 0, 0, 'layer1');
          document.querySelector(`.risalah-tab[data-book="${nextBook}"]`)?.focus();
        }
      });
    });

    document.querySelectorAll('.mode-tab').forEach((tab) => {
      tab.addEventListener('click', () => setMode(tab.dataset.mode));
    });

    themeToggle?.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem(STORAGE_KEYS.theme, state.theme);
      applyThemeAndFonts();
    });

    document.getElementById('btnSepiaTheme')?.addEventListener('click', () => {
      state.theme = state.theme === 'sepia' ? 'light' : 'sepia';
      localStorage.setItem(STORAGE_KEYS.theme, state.theme);
      applyThemeAndFonts();
    });

    document.getElementById('btnFontInc')?.addEventListener('click', () => {
      state.fontScale = Math.min(1.35, Number((state.fontScale + 0.08).toFixed(2)));
      localStorage.setItem(STORAGE_KEYS.fontScale, String(state.fontScale));
      applyThemeAndFonts();
    });

    document.getElementById('btnFontDec')?.addEventListener('click', () => {
      state.fontScale = Math.max(0.82, Number((state.fontScale - 0.08).toFixed(2)));
      localStorage.setItem(STORAGE_KEYS.fontScale, String(state.fontScale));
      applyThemeAndFonts();
    });

    document.getElementById('btnHeaderTasykil')?.addEventListener('click', toggleTasykilState);

    searchInput?.addEventListener('input', () => {
      state.sidebarFilter = searchInput.value;
      if (btnClearSearch) btnClearSearch.style.display = state.sidebarFilter ? 'inline-block' : 'none';
      renderSidebar();
    });

    btnClearSearch?.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      state.sidebarFilter = '';
      btnClearSearch.style.display = 'none';
      renderSidebar();
    });

    // Modals
    document.getElementById('openTranslitBtn')?.addEventListener('click', () => openModal('modalTranslit'));
    document.getElementById('closeTranslitBtn')?.addEventListener('click', () => closeModal('modalTranslit'));
    document.getElementById('openPeradabanBtn')?.addEventListener('click', openPeradabanModal);
    document.getElementById('closePeradabanModal')?.addEventListener('click', () => closeModal('modalPeradaban'));
    document.getElementById('btnHeaderSpotlight')?.addEventListener('click', openSpotlightModal);
    document.getElementById('closeSpotlightBtn')?.addEventListener('click', () => closeModal('modalSpotlight'));
    document.getElementById('btnHeaderSearch')?.addEventListener('click', () => openModal('modalSearch'));
    document.getElementById('closeSearchBtn')?.addEventListener('click', () => closeModal('modalSearch'));
    document.getElementById('globalSearchInput')?.addEventListener('input', (e) => runGlobalSearch(e.target.value));
    document.getElementById('closeUsrahBtn')?.addEventListener('click', () => closeModal('modalUsrahCopy'));
    document.getElementById('btnCopyUsrahConfirm')?.addEventListener('click', async () => {
      const area = document.getElementById('usrahTextArea');
      const status = document.getElementById('usrahCopyStatus');
      if (!area) return;
      try {
        await navigator.clipboard.writeText(area.value);
        if (status) status.textContent = '✅ Teks berjaya disalin!';
      } catch (_) {
        area.select();
        document.execCommand('copy');
        if (status) status.textContent = '✅ Teks berjaya disalin!';
      }
    });

    document.getElementById('closeQuizLockBtn')?.addEventListener('click', () => closeModal('modalQuizLock'));
    document.getElementById('btnCancelUnlockSchema')?.addEventListener('click', () => closeModal('modalQuizLock'));
    document.getElementById('btnConfirmUnlockSchema')?.addEventListener('click', () => {
      if (pendingUnlockGroup) {
        quizState.schemaOpen[pendingUnlockGroup] = true;
        saveQuizState();
      }
      closeModal('modalQuizLock');
      renderMain();
    });

    setupDialogLightDismissFallback();

    window.addEventListener('scroll', updateReadingProgress, { passive: true });

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openModal('modalSearch');
      } else if (e.key === 'Escape') {
        closeSidebar();
      }
    });
  }

  function registerSW() {
    if ('serviceWorker' in navigator && /^https?:/i.test(window.location.protocol)) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  let copyToastTimer = null;
  function showProtectionToast(msg) {
    let toast = document.getElementById('copyLockToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'copyLockToast';
      toast.className = 'copy-lock-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    if (copyToastTimer) clearTimeout(copyToastTimer);
    copyToastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  function enableCopyProtection() {
    const isEditableTarget = (target) =>
      target instanceof Element &&
      Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));

    const protectedMsg = 'Kandungan dilindungi. Sila baca secara terus dalam aplikasi 📖';

    ['copy', 'cut', 'contextmenu', 'dragstart'].forEach((evt) => {
      document.addEventListener(evt, (e) => {
        if (isEditableTarget(e.target)) return;
        e.preventDefault();
        if (evt === 'copy' || evt === 'cut' || evt === 'contextmenu') {
          showProtectionToast(protectedMsg);
        }
      });
    });

    document.addEventListener('selectstart', (e) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    });

    document.addEventListener('keydown', (e) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = String(e.key || '').toLowerCase();
      if (['c', 'x', 'a', 's', 'u'].includes(key)) {
        if ((key === 'c' || key === 'x' || key === 'a') && isEditableTarget(e.target)) {
          return;
        }
        e.preventDefault();
        showProtectionToast(protectedMsg);
      }
    });
  }

  function init() {
    enableCopyProtection();
    applyThemeAndFonts();
    syncBookChrome();
    setupResizeObserver();
    bindEvents();
    renderLastRead();
    renderSidebar();
    updateModeTabs();
    renderMain();
    registerSW();
  }


  // === STANDARD MOD FOKUS BACAAN (F / Esc) ===
  (function initStandardFocusMode() {
    const KEY = 'usul20_focus_mode';
    const btn = document.getElementById('focusModeBtn');
    function applyFocus(on) {
      document.body.classList.toggle('focus-mode', !!on);
      if (btn) {
        btn.classList.toggle('active', !!on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.textContent = on ? '🎯 Keluar Fokus' : '🎯 Fokus';
      }
      try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (_) {}
    }
    if (btn) {
      btn.addEventListener('click', () => {
        applyFocus(!document.body.classList.contains('focus-mode'));
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('focus-mode')) {
        applyFocus(false);
        return;
      }
      if (e.key && e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = (e.target && e.target.tagName || '').toLowerCase();
        if (tag !== 'input' && tag !== 'textarea' && tag !== 'select' && !e.target?.isContentEditable) {
          e.preventDefault();
          applyFocus(!document.body.classList.contains('focus-mode'));
        }
      }
    });
    try {
      if (localStorage.getItem(KEY) === '1') applyFocus(true);
    } catch (_) {}
  })();

  init();
})();
