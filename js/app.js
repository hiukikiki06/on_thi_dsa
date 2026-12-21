import { CATEGORIES, CPP_TEMPLATES } from './algorithms.js';
import { renderTree, renderGraphAndTree, renderStackView, renderAuxDPTable } from './renderer.js';
import { runCppTrace } from './cpp_engine.js';

const state = {
  category: 'backtrack',
  algoId: 'combination',
  lang: 'cpp',
  sim: null,
  stepIdx: 0,
  timer: null,
  speedMs: 900
};

// DOM refs
const $ = (id) => document.getElementById(id);
const els = {
  pageTitle: $('pageTitle'),
  vizLabelLeft: $('vizLabelLeft'),
  vizLabelRight: $('vizLabelRight'),
  categoryTabs: $('categoryTabs'),
  algoControls: $('algoControls'),
  algoSelect: $('algoSelect'),
  paramInputs: $('paramInputs'),
  btnApplyParams: $('btnApplyParams'),
  btnFitView: $('btnFitView'),
  vizSvg: $('vizSvg'),
  vizAuxOverlay: $('vizAuxOverlay'),
  cppDrawer: $('cppEditorDrawer'),
  cppTemplateSelect: $('cppTemplateSelect'),
  cppFileInput: $('cppFileInput'),
  cppCodeInput: $('cppCodeInput'),
  cppStdinInput: $('cppStdinInput'),
  cppStatusBox: $('cppStatusBox'),
  btnRunCpp: $('btnRunCpp'),
  outputTokens: $('outputTokens'),
  memoryContent: $('memoryContent'),
  memHint: $('memHint'),
  stepTitle: $('stepTitle'),
  stepDesc: $('stepDesc'),
  codePanelTitle: $('codePanelTitle'),
  langSwitch: $('langSwitch'),
  codeViewer: $('codeViewer'),
  btnReset: $('btnReset'),
  btnPrev: $('btnPrev'),
  btnPlay: $('btnPlay'),
  btnNext: $('btnNext'),
  stepSlider: $('stepSlider'),
  stepCounter: $('stepCounter'),
  speedSelect: $('speedSelect')
};

function stopPlayback() {
  if (state.timer) {
    clearInterval(state.timer);
    state.timer = null;
  }
  els.btnPlay.textContent = '▶';
}

function togglePlayback() {
  if (!state.sim || !state.sim.steps.length) return;
  if (state.timer) {
    stopPlayback();
    return;
  }
  if (state.stepIdx >= state.sim.steps.length - 1) {
    state.stepIdx = 0;
  }
  els.btnPlay.textContent = '❚❚';
  state.timer = setInterval(() => {
    if (state.stepIdx < state.sim.steps.length - 1) {
      state.stepIdx++;
      renderCurrentStep();
    } else {
      stopPlayback();
    }
  }, state.speedMs);
}

function selectCategory(cat) {
  stopPlayback();
  state.category = cat;

  els.categoryTabs.querySelectorAll('.cat-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === cat);
  });

  if (cat === 'cpp') {
    els.algoControls.classList.add('hidden');
    els.cppDrawer.classList.remove('hidden');
    els.langSwitch.classList.add('hidden');
    state.lang = 'cpp';
    if (!els.cppCodeInput.value.trim()) {
      loadCppTemplate('comb');
    }
    executeCustomCpp();
    return;
  }

  els.algoControls.classList.remove('hidden');
  els.cppDrawer.classList.add('hidden');
  els.langSwitch.classList.remove('hidden');

  const cfg = CATEGORIES[cat];
  els.algoSelect.innerHTML = '';
  for (const algo of cfg.algos) {
    const opt = document.createElement('option');
    opt.value = algo.id;
    opt.textContent = algo.name;
    els.algoSelect.appendChild(opt);
  }
  state.algoId = cfg.algos[0].id;
  els.algoSelect.value = state.algoId;
  renderParamInputs();
  buildCurrentAlgo();
}

function getCurrentAlgoConfig() {
  const cfg = CATEGORIES[state.category];
  if (!cfg) return null;
  return cfg.algos.find(a => a.id === state.algoId) || cfg.algos[0];
}

function renderParamInputs() {
  const algo = getCurrentAlgoConfig();
  els.paramInputs.innerHTML = '';
  if (!algo) return;
  for (const p of algo.params || []) {
    const wrap = document.createElement('div');
    wrap.className = 'param-group';
    const lbl = document.createElement('span');
    lbl.textContent = `${p.label}:`;
    wrap.appendChild(lbl);

    if (p.type === 'select') {
      const sel = document.createElement('select');
      sel.className = 'ctrl-select ctrl-select-sm';
      sel.dataset.key = p.key;
      sel.style.border = 'none';
      sel.style.background = 'transparent';
      for (const o of p.options) {
        const opt = document.createElement('option');
        opt.value = o.value;
        opt.textContent = o.label;
        sel.appendChild(opt);
      }
      sel.value = p.value;
      sel.addEventListener('change', buildCurrentAlgo);
      wrap.appendChild(sel);
    } else {
      const inp = document.createElement('input');
      inp.type = p.type || 'number';
      inp.dataset.key = p.key;
      inp.value = p.value;
      if (p.type === 'text') inp.classList.add('param-text');
      if (p.min !== undefined) inp.min = p.min;
      if (p.max !== undefined) inp.max = p.max;
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') buildCurrentAlgo();
      });
      wrap.appendChild(inp);
    }
    els.paramInputs.appendChild(wrap);
  }
}

function readParams() {
  const params = {};
  els.paramInputs.querySelectorAll('[data-key]').forEach(el => {
    params[el.dataset.key] = el.type === 'number' ? Number(el.value) : el.value;
  });
  return params;
}

function buildCurrentAlgo() {
  stopPlayback();
  const algo = getCurrentAlgoConfig();
  if (!algo) return;
  const params = readParams();
  state.sim = algo.build(params);
  state.stepIdx = 0;
  applySimHeader();
  renderCurrentStep();
}

function applySimHeader() {
  if (!state.sim) return;
  els.pageTitle.innerHTML = `${state.sim.title} <span class="title-accent">${state.sim.subtitle || ''}</span>`;
  els.vizLabelLeft.innerHTML = state.sim.vizLabelLeft || '';
  els.vizLabelRight.innerHTML = state.sim.vizLabelRight || '';
  els.stepSlider.max = String(Math.max(0, state.sim.steps.length - 1));
  els.stepSlider.value = '0';
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderCode(activeLine) {
  if (!state.sim) return;
  const isCpp = state.category === 'cpp' || state.lang === 'cpp';
  els.codePanelTitle.textContent = isCpp ? 'LUỒNG CHẠY CODE C++' : 'LUỒNG CHẠY CODE PYTHON';
  const lines = isCpp ? (state.sim.codeCpp || []) : (state.sim.codePy || []);

  els.codeViewer.innerHTML = lines.map((line, i) => {
    const ln = i + 1;
    const isAct = ln === activeLine;
    return `<div class="code-line${isAct ? ' active' : ''}" data-ln="${ln}"><span class="ln">${ln}</span><span>${escapeHtml(line)}</span></div>`;
  }).join('');

  const activeEl = els.codeViewer.querySelector('.code-line.active');
  if (activeEl) {
    activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
}

function renderMemory(mem) {
  els.memoryContent.innerHTML = '';
  els.memHint.textContent = mem?.hint || '';
  if (!mem) return;

  for (const arr of mem.arrays || []) {
    const block = document.createElement('div');
    const lbl = document.createElement('div');
    lbl.className = 'mem-block-label';
    lbl.textContent = arr.kind ? `${arr.name} (${arr.kind})` : arr.name;
    block.appendChild(lbl);

    const row = document.createElement('div');
    row.className = 'mem-array';
    if (!arr.values.length) {
      const empty = document.createElement('span');
      empty.style.color = '#5d7396';
      empty.style.fontSize = '0.78rem';
      empty.style.fontFamily = 'JetBrains Mono, monospace';
      empty.textContent = '(rỗng)';
      row.appendChild(empty);
    } else {
      arr.values.forEach((v, idx) => {
        const cell = document.createElement('div');
        cell.className = 'mem-cell';
        if (idx === arr.activeIdx) cell.classList.add('active');
        else if (arr.doneAll && idx > 0) cell.classList.add('done');
        else if (v === 0 && idx === 0 && arr.name.startsWith('a ')) cell.classList.add('muted');
        cell.innerHTML = `<div class="mem-idx">[${idx}]</div><div class="mem-val">${escapeHtml(v)}</div>`;
        row.appendChild(cell);
      });
    }
    block.appendChild(row);
    els.memoryContent.appendChild(block);
  }

  if (mem.vars && mem.vars.length) {
    const vWrap = document.createElement('div');
    vWrap.className = 'mem-vars';
    mem.vars.forEach(v => {
      const chip = document.createElement('span');
      chip.className = 'mem-var-chip';
      chip.innerHTML = `${escapeHtml(v.name)} = <strong>${escapeHtml(v.value)}</strong>`;
      vWrap.appendChild(chip);
    });
    els.memoryContent.appendChild(vWrap);
  }
}

function renderOutput(outList) {
  if (!outList || !outList.length) {
    els.outputTokens.innerHTML = '<span style="color:#4f6587;font-size:0.78rem;">Chưa có kết quả...</span>';
    return;
  }
  els.outputTokens.innerHTML = outList
    .map((val, i) => `<span class="out-pill${i === outList.length - 1 ? ' latest' : ''}">${escapeHtml(val)}</span>`)
    .join('');
}

function renderCurrentStep() {
  if (!state.sim || !state.sim.steps.length) return;
  const idx = Math.max(0, Math.min(state.stepIdx, state.sim.steps.length - 1));
  state.stepIdx = idx;
  const step = state.sim.steps[idx];

  // Update main SVG
  if (state.sim.mode === 'graph_tree') {
    renderGraphAndTree(els.vizSvg, state.sim.graphData, step);
    renderAuxDPTable(els.vizAuxOverlay, null);
  } else if (state.sim.mode === 'stack') {
    renderStackView(els.vizSvg, state.sim.stackData, step);
    renderAuxDPTable(els.vizAuxOverlay, null);
  } else {
    renderTree(els.vizSvg, state.sim.tree, step, state.sim.treeOptions || {});
    renderAuxDPTable(els.vizAuxOverlay, step.dpTable || null);
  }

  // Update right panel
  renderMemory(step.memory);
  els.stepTitle.textContent = step.title || `Bước ${idx + 1}`;
  els.stepDesc.innerHTML = step.desc || '';
  const activeLine = state.category === 'cpp'
    ? step.line
    : (state.lang === 'cpp' ? step.lineCpp : step.linePy);
  renderCode(activeLine);

  // Update output & scrubber
  renderOutput(step.output);
  els.stepSlider.value = String(idx);
  els.stepCounter.textContent = `Bước ${idx + 1} / ${state.sim.steps.length}`;
}

function loadCppTemplate(key) {
  const tpl = CPP_TEMPLATES[key];
  if (!tpl) return;
  els.cppCodeInput.value = tpl.code;
  els.cppStdinInput.value = tpl.stdin;
}

function executeCustomCpp() {
  stopPlayback();
  const code = els.cppCodeInput.value;
  const stdin = els.cppStdinInput.value;
  els.cppStatusBox.className = 'cpp-status';
  try {
    const res = runCppTrace(code, stdin);
    state.sim = {
      mode: 'tree',
      title: 'Mô Phỏng Code C++ Của Bạn',
      subtitle: `(${res.nodeCount} node gọi hàm, ${res.steps.length} bước)`,
      vizLabelLeft: 'Cây gọi hàm tự động sinh từ code C++',
      vizLabelRight: 'Cập nhật biến, mảng, stack, queue, cout theo từng bước',
      treeOptions: { leafAsPill: true, showBaseTag: false },
      codeCpp: res.codeLines,
      codePy: [],
      tree: res.tree,
      steps: res.steps,
      output: res.output
    };
    state.stepIdx = 0;
    applySimHeader();
    renderCurrentStep();
    els.cppStatusBox.className = 'cpp-status ok';
    els.cppStatusBox.textContent = res.truncated
      ? `Đã tạo ${res.steps.length} bước (${res.nodeCount} node) — đã giới hạn tự động để trình duyệt chạy mượt.`
      : `Thành công! Tạo ${res.nodeCount} node và ${res.steps.length} bước mô phỏng.`;
  } catch (err) {
    els.cppStatusBox.className = 'cpp-status err';
    els.cppStatusBox.textContent = `Lỗi: ${err.message}`;
  }
}

// Event listeners
els.categoryTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.cat-tab');
  if (!btn) return;
  selectCategory(btn.dataset.cat);
});

els.algoSelect.addEventListener('change', () => {
  state.algoId = els.algoSelect.value;
  renderParamInputs();
  buildCurrentAlgo();
});

els.btnApplyParams.addEventListener('click', buildCurrentAlgo);

els.btnFitView.addEventListener('click', () => {
  const wrap = els.vizSvg.parentElement;
  if (wrap) { wrap.scrollLeft = 0; wrap.scrollTop = 0; }
});

els.langSwitch.addEventListener('click', (e) => {
  const btn = e.target.closest('.lang-btn');
  if (!btn) return;
  state.lang = btn.dataset.lang;
  els.langSwitch.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b === btn));
  renderCurrentStep();
});

els.btnPlay.addEventListener('click', togglePlayback);
els.btnReset.addEventListener('click', () => { stopPlayback(); state.stepIdx = 0; renderCurrentStep(); });
els.btnPrev.addEventListener('click', () => { stopPlayback(); if (state.stepIdx > 0) { state.stepIdx--; renderCurrentStep(); } });
els.btnNext.addEventListener('click', () => { stopPlayback(); if (state.sim && state.stepIdx < state.sim.steps.length - 1) { state.stepIdx++; renderCurrentStep(); } });

els.stepSlider.addEventListener('input', () => {
  stopPlayback();
  state.stepIdx = Number(els.stepSlider.value);
  renderCurrentStep();
});

els.speedSelect.addEventListener('change', () => {
  state.speedMs = Number(els.speedSelect.value);
  if (state.timer) { stopPlayback(); togglePlayback(); }
});

els.cppTemplateSelect.addEventListener('change', () => {
  loadCppTemplate(els.cppTemplateSelect.value);
  executeCustomCpp();
});

els.btnRunCpp.addEventListener('click', executeCustomCpp);

els.cppFileInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    els.cppCodeInput.value = String(reader.result || '');
    executeCustomCpp();
  };
  reader.readAsText(file, 'utf-8');
});

// Keyboard shortcuts (ignore while typing in inputs/textareas)
document.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return;
  if (e.code === 'Space') { e.preventDefault(); togglePlayback(); }
  else if (e.key === 'ArrowRight') { stopPlayback(); if (state.sim && state.stepIdx < state.sim.steps.length - 1) { state.stepIdx++; renderCurrentStep(); } }
  else if (e.key === 'ArrowLeft') { stopPlayback(); if (state.stepIdx > 0) { state.stepIdx--; renderCurrentStep(); } }
  else if (e.key === 'r' || e.key === 'R') { stopPlayback(); state.stepIdx = 0; renderCurrentStep(); }
});

// Boot on Sinh Tổ Hợp C(4, 3)
selectCategory('backtrack');
