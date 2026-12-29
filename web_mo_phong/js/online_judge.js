// Online C++17 (g++) Judge client with automatic multi-provider fallback.
// Note: Public free compiler APIs may occasionally be rate-limited or offline.

async function fetchWithTimeout(url, options, timeoutMs = 12000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(id);
  }
}

async function tryWandbox(sourceCode, stdinText) {
  const res = await fetchWithTimeout('https://wandbox.org/api/compile.json', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      code: sourceCode,
      compiler: 'gcc-head',
      options: 'c++17',
      stdin: stdinText
    })
  }, 15000);
  if (!res.ok) throw new Error(`Wandbox HTTP ${res.status}`);
  const data = await res.json();
  if (data.compiler_error && data.compiler_error.trim() && String(data.status) !== '0') {
    return {
      ok: false,
      verdict: 'CE',
      stdout: '',
      error: data.compiler_error.trim(),
      timeMs: 0,
      provider: 'Wandbox (g++ 17)'
    };
  }
  if (String(data.status) !== '0') {
    return {
      ok: false,
      verdict: 'RE',
      stdout: data.program_output || '',
      error: data.program_error || data.compiler_error || `Exit code ${data.status}`,
      timeMs: 0,
      provider: 'Wandbox (g++ 17)'
    };
  }
  return {
    ok: true,
    verdict: 'OK',
    stdout: data.program_output || '',
    error: '',
    timeMs: 0,
    provider: 'Wandbox (g++ 17)'
  };
}

async function tryJudge0(sourceCode, stdinText) {
  const res = await fetchWithTimeout('https://ce.judge0.com/submissions?base64_encoded=false&wait=true', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      language_id: 54, // C++ (GCC 9.2.0)
      source_code: sourceCode,
      stdin: stdinText
    })
  }, 15000);
  if (!res.ok) throw new Error(`Judge0 HTTP ${res.status}`);
  const data = await res.json();
  const statusId = data.status?.id || 0;
  const timeMs = Math.round((parseFloat(data.time) || 0) * 1000);
  if (statusId === 6) {
    return { ok: false, verdict: 'CE', stdout: '', error: data.compile_output || 'Lỗi biên dịch', timeMs, provider: 'Judge0 CE (g++)' };
  }
  if (statusId === 5) {
    return { ok: false, verdict: 'TLE', stdout: '', error: 'Quá thời gian thực thi (TLE)', timeMs, provider: 'Judge0 CE (g++)' };
  }
  if (statusId !== 3) {
    return { ok: false, verdict: 'RE', stdout: data.stdout || '', error: data.stderr || data.status?.description || 'Runtime Error', timeMs, provider: 'Judge0 CE (g++)' };
  }
  return { ok: true, verdict: 'OK', stdout: data.stdout || '', error: '', timeMs, provider: 'Judge0 CE (g++)' };
}

export async function runOnlineCppJudge(sourceCode, stdinText = '') {
  const t0 = Date.now();
  const errors = [];
  for (const [name, fn] of [['Wandbox', tryWandbox], ['Judge0', tryJudge0]]) {
    try {
      const r = await fn(sourceCode, stdinText);
      if (!r.timeMs) r.timeMs = Date.now() - t0;
      return r;
    } catch (err) {
      errors.push(`${name}: ${err.message}`);
    }
  }
  throw new Error(`Không kết nối được server g++ online (${errors.join(' | ')}). Bạn có thể chuyển sang chế độ Offline (JS) để chấm ngay.`);
}
