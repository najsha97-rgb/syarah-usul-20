/**
 * Cloudflare Pages Function: POST /api/ask
 * Menjawab soalan pengguna berasaskan dwibuku:
 * 1) Buku 1 (U20): Syarah al-Uṣūl al-‘Isyrīn — Imām Ḥasan al-Bannā & Prof. Dr. ‘Abd al-Karīm Zaydān
 * 2) Buku 2 (FAHM): Fahmu al-Islām fī Ẓilāl al-Uṣūl al-‘Isyrīn — Al-Ustādh Jum‘ah Amīn ‘Abd al-‘Azīz
 * Menggunakan Gemini Interactions API (v1).
 */

const GEMINI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1/interactions';
const DEFAULT_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODEL = 'gemini-3.5-flash-lite';
const MAX_QUESTION_LEN = 700;
const MAX_PASSAGES = 7;
const MAX_PASSAGE_TEXT_LEN = 2600;

const SCOPE_META = {
  both: {
    header:
      'Anda ialah pembantu pembelajaran dan penyelidikan ilmiah bagi aplikasi Web PWA dwibuku "Syarah Usul 20" yang menghimpunkan dua karya utama: ' +
      '(1) [U20] Syarah al-Uṣūl al-‘Isyrīn (Matan 20 Prinsip Kefahaman Islam Imām Ḥasan al-Bannā & syarahan Prof. Dr. ‘Abd al-Karīm Zaydān), dan ' +
      '(2) [FAHM] Fahmu al-Islām fī Ẓilāl al-Uṣūl al-‘Isyrīn (syarahan lengkap Usul 1–20 oleh Al-Ustādh Syeikh Jum‘ah Amīn ‘Abd al-‘Azīz).',
    label: 'Syarah Usul 20 (Dr. ‘Abd al-Karīm Zaydān) dan Fahmu al-Islām (Syeikh Jum‘ah Amīn)',
    citeExample: '[U20 • BAB 2 • Usul 1: Kesyumulan Islam] atau [FAHM • BAB 2 • Usul 1]'
  },
  usul20: {
    header:
      'Anda ialah pembantu pembelajaran dan penyelidikan ilmiah bagi aplikasi Web PWA "Syarah Usul 20" — Buku 1: ' +
      '[U20] Syarah al-Uṣūl al-‘Isyrīn (Matan 20 Prinsip Kefahaman Islam Imām Ḥasan al-Bannā & syarahan Prof. Dr. ‘Abd al-Karīm Zaydān rahimahullah).',
    label: 'Syarah Usul 20 (Dr. ‘Abd al-Karīm Zaydān)',
    citeExample: '[U20 • BAB 2 • Usul 1: Kesyumulan Islam]'
  },
  fahmul_islam: {
    header:
      'Anda ialah pembantu pembelajaran dan penyelidikan ilmiah bagi aplikasi Web PWA "Syarah Usul 20" — Buku 2: ' +
      '[FAHM] Fahmu al-Islām fī Ẓilāl al-Uṣūl al-‘Isyrīn oleh Al-Ustādh Syeikh Jum‘ah Amīn ‘Abd al-‘Azīz (Usul 1–20 lengkap).',
    label: 'Fahmu al-Islām fī Ẓilāl al-Uṣūl al-‘Isyrīn (Syeikh Jum‘ah Amīn)',
    citeExample: '[FAHM • BAB 2 • Usul 1]'
  }
};

function buildSystemInstruction(mode, scope) {
  const meta = SCOPE_META[scope] || SCOPE_META.both;

  if (mode === 'strict') {
    return [
      meta.header,
      '',
      'PERATURAN WAJIB (MOD TEKS BUKU SAHAJA):',
      '1. Jawab HANYA berdasarkan petikan teks yang dibekalkan dalam mesej pengguna. DILARANG menambah fakta, dalil, hukum, atau maklumat luar yang tiada dalam petikan tersebut.',
      '2. Gunakan Bahasa Melayu akademik yang jelas, teratur, dan tepat mengikut istilah piawaian JAKIM–DBP yang terdapat dalam petikan.',
      `3. Sertakan rujukan sumber bagi setiap isi penting dalam kurungan siku mengikut label petikan yang diberi, contohnya: ${meta.citeExample}.`,
      ...(scope === 'both'
        ? ['4. Apabila petikan daripada kedua-dua naskhah ([U20] dan [FAHM]) dibekalkan, susun jawapan dengan membezakan sumbangan huraian Dr. Zaydān [U20] dan Syeikh Jum‘ah Amīn [FAHM] secara tepat tanpa mencampuradukkan nisbah kedua-duanya.']
        : []),
      `${scope === 'both' ? '5' : '4'}. Jika petikan yang dibekalkan tidak mengandungi jawapan kepada soalan, nyatakan dengan jujur: "Maklumat khusus mengenai perkara ini tidak ditemui dalam petikan yang dipadankan daripada ${meta.label}." Jangan meneka atau mereka jawapan.`,
      `${scope === 'both' ? '6' : '5'}. Susun jawapan secara ringkas, kemas, dan mudah dibaca.`
    ].join('\n');
  }

  return [
    meta.header,
    '',
    'PERATURAN WAJIB (MOD BUKU + HURAIAN LUAS):',
    '1. Sentiasa bezakan secara telus antara kandungan asal risalah dengan huraian tambahan AI.',
    `2. Jika terdapat petikan yang relevan daripada risalah, mulakan jawapan dengan bahagian bertajuk **Berdasarkan Teks Risalah:** dan jelaskan isi berkaitan berserta rujukan sumber dalam kurungan siku seperti ${meta.citeExample}. Jika kedua-dua buku [U20] dan [FAHM] mempunyai petikan berkaitan, nyatakan huraian masing-masing secara jelas. Jangan dakwa sesuatu itu daripada risalah jika tiada dalam petikan.`,
    '3. Selepas itu (atau terus jika tiada petikan risalah yang sepadan), sediakan bahagian bertajuk **Huraian Lanjutan & Aplikasi (Pengetahuan AI):** untuk memberi penjelasan lebih luas, contoh aplikasi harian/dakwah semasa, definisi sokongan, atau jawapan terus kepada soalan pengguna secara beradab, ilmiah, dan selari dengan manhaj Ahli Sunnah wal Jamaah.',
    `4. Jika tiada petikan risalah yang berkaitan langsung dengan soalan, nyatakan secara ringkas di awal: *"Tiada petikan langsung ditemui dalam ${meta.label} bagi soalan ini,"* sebelum memberikan **Huraian Lanjutan & Aplikasi (Pengetahuan AI):**.`,
    '5. Gunakan Bahasa Melayu akademik yang jelas, mesra pembaca, berhemah, dan teratur.'
  ].join('\n');
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

function sanitizeText(val, maxLen) {
  return String(val || '').replace(/\u0000/g, '').trim().slice(0, maxLen);
}

function normalizeScope(rawScope) {
  if (rawScope === 'usul20' || rawScope === 'fahmul_islam' || rawScope === 'both') {
    return rawScope;
  }
  return 'both';
}

function extractAnswerText(data) {
  if (typeof data?.output_text === 'string' && data.output_text.trim()) {
    return data.output_text.trim();
  }

  if (Array.isArray(data?.steps)) {
    const chunks = [];
    for (const step of data.steps) {
      if (step?.type !== 'model_output' || !Array.isArray(step.content)) continue;
      for (const part of step.content) {
        if (part?.type === 'text' && typeof part.text === 'string' && part.text.trim()) {
          chunks.push(part.text.trim());
        }
      }
    }
    if (chunks.length) return chunks.join('\n\n').trim();
  }

  // Fallback defensif sekiranya respons membawa tatasusunan outputs
  if (Array.isArray(data?.outputs)) {
    const chunks = [];
    for (const out of data.outputs) {
      if (out?.type === 'text' && typeof out.text === 'string' && out.text.trim()) {
        chunks.push(out.text.trim());
      }
    }
    if (chunks.length) return chunks.join('\n\n').trim();
  }

  return '';
}

export async function onRequestPost(context) {
  const { request, env } = context;

  const originHeader = request.headers.get('Origin');
  if (originHeader) {
    try {
      const reqUrl = new URL(request.url);
      const originUrl = new URL(originHeader);
      if (originUrl.origin !== reqUrl.origin) {
        return jsonResponse({ error: 'Permintaan daripada asal yang tidak dibenarkan.' }, 403);
      }
    } catch (_) {
      return jsonResponse({ error: 'Header Origin tidak sah.' }, 400);
    }
  }

  const apiKey = env?.GEMINI_API_KEY;
  if (!apiKey) {
    return jsonResponse(
      { error: 'Kunci GEMINI_API_KEY belum dikonfigurasi pada pelayan Cloudflare Pages (Settings → Variables and Secrets).' },
      503
    );
  }

  let body;
  try {
    body = await request.json();
  } catch (_) {
    return jsonResponse({ error: 'Format permintaan JSON tidak sah.' }, 400);
  }

  const mode = body?.mode === 'strict' ? 'strict' : 'hybrid';
  const scope = normalizeScope(body?.scope);
  const question = sanitizeText(body?.question, MAX_QUESTION_LEN);
  if (question.length < 3) {
    return jsonResponse({ error: 'Sila masukkan soalan sekurang-kurangnya 3 aksara.' }, 400);
  }

  const rawPassages = Array.isArray(body?.passages) ? body.passages.slice(0, MAX_PASSAGES) : [];
  const passages = rawPassages
    .map((p, idx) => ({
      idx: idx + 1,
      ref: sanitizeText(p?.ref, 180) || `Petikan ${idx + 1}`,
      text: sanitizeText(p?.text, MAX_PASSAGE_TEXT_LEN)
    }))
    .filter((p) => p.text.length > 0);

  if (mode === 'strict' && !passages.length) {
    return jsonResponse(
      { error: 'Tiada petikan yang sepadan ditemui dalam teks risalah untuk mod Teks Buku Sahaja.' },
      400
    );
  }

  const meta = SCOPE_META[scope] || SCOPE_META.both;
  const systemInstruction = buildSystemInstruction(mode, scope);
  const passagesBlock = passages.length
    ? passages.map((p) => `--- PETIKAN ${p.idx} [${p.ref}] ---\n${p.text}`).join('\n\n')
    : '(Tiada petikan padanan langsung daripada carian kata kunci tempatan.)';

  const userPrompt = mode === 'strict'
    ? [
        `Berikut ialah petikan teks daripada ${meta.label} yang dipadankan:`,
        '',
        passagesBlock,
        '',
        `SOALAN PENGGUNA: ${question}`,
        '',
        'Sila jawab soalan di atas berpandukan petikan-petikan ini sahaja berserta rujukan sumbernya.'
      ].join('\n')
    : [
        `Berikut ialah petikan teks daripada ${meta.label} (termasuk ringkasan/glosari/modul) yang dipadankan:`,
        '',
        passagesBlock,
        '',
        `SOALAN PENGGUNA: ${question}`,
        '',
        'Sila jawab dengan mengutamakan rujukan teks risalah jika berkaitan, diikuti bahagian Huraian Lanjutan & Aplikasi (Pengetahuan AI) yang jelas dan tersusun.'
      ].join('\n');

  const primaryModel = sanitizeText(env?.GEMINI_MODEL, 80) || DEFAULT_MODEL;
  const fallbackModel = sanitizeText(env?.GEMINI_FALLBACK_MODEL, 80) || FALLBACK_MODEL;
  const modelsToTry = primaryModel !== fallbackModel ? [primaryModel, fallbackModel] : [primaryModel];

  let lastErrMsg = '';
  let lastStatus = 502;

  try {
    for (let i = 0; i < modelsToTry.length; i += 1) {
      const activeModel = modelsToTry[i];
      const resp = await fetch(GEMINI_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify({
          model: activeModel,
          system_instruction: systemInstruction,
          input: userPrompt,
          store: false,
          generation_config: {
            temperature: mode === 'strict' ? 0.2 : 0.45,
            max_output_tokens: mode === 'strict' ? 1100 : 1500
          }
        })
      });

      const payload = await resp.json().catch(() => null);

      if (!resp.ok) {
        const apiMsg = payload?.error?.message || `Ralat Gemini API (status ${resp.status}).`;
        lastErrMsg = apiMsg;
        lastStatus = resp.status === 429 ? 429 : 502;
        const isTransientCapacity =
          resp.status === 503 ||
          resp.status === 429 ||
          /high demand|overloaded|unavailable|capacity|try again later/i.test(apiMsg);
        if (isTransientCapacity && i + 1 < modelsToTry.length) {
          continue;
        }
        return jsonResponse({ error: apiMsg }, lastStatus);
      }

      const answer = extractAnswerText(payload);
      if (!answer) {
        lastErrMsg = 'Gemini tidak memulangkan teks jawapan. Sila cuba olah semula soalan anda.';
        if (i + 1 < modelsToTry.length) continue;
        return jsonResponse({ error: lastErrMsg }, 502);
      }

      const fallbackFrom = i > 0 ? primaryModel : '';
      return jsonResponse({ answer, model: activeModel, fallbackFrom, mode, scope }, 200);
    }

    return jsonResponse({ error: lastErrMsg || 'Ralat tidak dijangka pada Gemini API.' }, lastStatus);
  } catch (_) {
    return jsonResponse(
      { error: 'Gagal menghubungi pelayan Gemini buat masa ini. Sila cuba sebentar lagi.' },
      502
    );
  }
}

export async function onRequestGet() {
  return jsonResponse({ error: 'Gunakan kaedah POST untuk menghantar soalan.' }, 405);
}
