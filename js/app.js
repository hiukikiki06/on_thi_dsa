import { CATEGORIES, CPP_TEMPLATES } from './algorithms.js?v=17';
import { renderTree, renderGraphAndTree, renderStackView, renderAuxDPTable } from './renderer.js?v=17';
import { runCppTrace, runCppJudge } from './cpp_engine.js?v=17';
import { runOnlineCppJudge } from './online_judge.js?v=17';
import { PROBLEMS, PROBLEM_TOPICS } from './problems.js?v=17';

const STORAGE_KEY_STATUS = 'ptit_dsa_status_v1';
const STORAGE_KEY_SUBS = 'ptit_dsa_subs_v1';
const STORAGE_KEY_DRAFTS = 'ptit_dsa_drafts_v1';
const STORAGE_KEY_CONTEST = 'ptit_dsa_contest_v1';
const CONTEST_DURATION_SEC = 60 * 60; // 60 minutes

const state = {
  appMode: 'viz', // 'viz' | 'judge'
  category: 'backtrack',
  algoId: 'combination',
  lang: 'cpp',
  sim: null,
  stepIdx: 0,
  timer: null,
  speedMs: 900,
  zoom: 1,
  autoFollow: true,
  baseSvgW: 800,
  baseSvgH: 420,
  treeViewMode: 'call', // 'call' | 'data'
  fnFilter: 'all',
  // Judge state
  topicFilter: 'all',
  searchQuery: '',
  currentProblemCode: PROBLEMS[0].code,
  problemStatus: loadJson(STORAGE_KEY_STATUS, {}),
  submissions: loadJson(STORAGE_KEY_SUBS, []),
  drafts: loadJson(STORAGE_KEY_DRAFTS, {}),
  contest: loadJson(STORAGE_KEY_CONTEST, null),
  contestTimer: null
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

const $ = (id) => document.getElementById(id);
const els = {
  pageTitle: $('pageTitle'),
  modeSwitch: $('modeSwitch'),
  legendBar: $('legendBar'),
  vizNavStrip: $('vizNavStrip'),
  vizView: $('vizView'),
  contestBanner: $('contestBanner'),
  contestScoreText: $('contestScoreText'),
  contestTimerDisplay: $('contestTimerDisplay'),
  btnNewContest: $('btnNewContest'),
  btnPauseContest: $('btnPauseContest'),
  btnFinishContest: $('btnFinishContest'),
  contestProbsBar: $('contestProbsBar'),
  contestSummaryBox: $('contestSummaryBox'),
  judgeView: $('judgeView'),
  // Viz elements
  vizLabelLeft: $('vizLabelLeft'),
  vizLabelRight: $('vizLabelRight'),
  cppViewControls: $('cppViewControls'),
  treeViewToggle: $('treeViewToggle'),
  btnDataTreeView: $('btnDataTreeView'),
  fnFilterBar: $('fnFilterBar'),
  categoryTabs: $('categoryTabs'),
  algoControls: $('algoControls'),
  algoSelect: $('algoSelect'),
  paramInputs: $('paramInputs'),
  btnApplyParams: $('btnApplyParams'),
  vizPanel: $('vizPanel'),
  vizCanvasWrap: $('vizCanvasWrap'),
  btnZoomIn: $('btnZoomIn'),
  btnZoomOut: $('btnZoomOut'),
  zoomLabel: $('zoomLabel'),
  btnFitView: $('btnFitView'),
  btnAutoFollow: $('btnAutoFollow'),
  btnExpandViz: $('btnExpandViz'),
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
  speedSelect: $('speedSelect'),
  // Judge elements
  solvedCounter: $('solvedCounter'),
  probSearch: $('probSearch'),
  topicPills: $('topicPills'),
  probList: $('probList'),
  stmtCode: $('stmtCode'),
  stmtTitle: $('stmtTitle'),
  stmtMeta: $('stmtMeta'),
  stmtDesc: $('stmtDesc'),
  stmtInput: $('stmtInput'),
  stmtOutput: $('stmtOutput'),
  stmtSamples: $('stmtSamples'),
  allTcDetails: $('allTcDetails'),
  allTcCount: $('allTcCount'),
  allTcList: $('allTcList'),
  judgeFileInput: $('judgeFileInput'),
  judgeEngineSelect: $('judgeEngineSelect'),
  judgeCodeEditor: $('judgeCodeEditor'),
  btnVisualizeSubmission: $('btnVisualizeSubmission'),
  btnRunSample: $('btnRunSample'),
  btnSubmitJudge: $('btnSubmitJudge'),
  verdictCard: $('verdictCard'),
  verdictSummary: $('verdictSummary'),
  tcList: $('tcList'),
  subHistoryBody: $('subHistoryBody')
};

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// ============================================================
// MODE SWITCHING (Visualizer <-> Code PTIT Judge)
// ============================================================
function switchAppMode(mode) {
  stopPlayback();
  state.appMode = mode;
  els.modeSwitch.querySelectorAll('.mode-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.mode === mode);
  });

  if (mode === 'judge' || mode === 'contest') {
    els.vizView.classList.add('hidden');
    els.vizNavStrip.classList.add('hidden');
    els.legendBar.classList.add('hidden');
    els.judgeView.classList.remove('hidden');

    if (mode === 'contest') {
      els.contestBanner.classList.remove('hidden');
      els.pageTitle.innerHTML = 'Thi Contest <span class="title-accent">60 Phút (Sinh · Cây · Stack)</span>';
      if (!state.contest || !Array.isArray(state.contest.codes) || state.contest.codes.length !== 3) {
        createNewContest();
      } else {
        startContestTick();
        renderContestBanner();
        selectProblem(state.contest.codes.includes(state.currentProblemCode) ? state.currentProblemCode : state.contest.codes[0]);
      }
      renderTopicPills();
      renderProblemList();
      renderSubHistory();
    } else {
      stopContestTick();
      els.contestBanner.classList.add('hidden');
      els.pageTitle.innerHTML = 'Hệ Thống Chấm Bài <span class="title-accent">Code PTIT</span>';
      renderTopicPills();
      renderProblemList();
      selectProblem(state.currentProblemCode);
      renderSubHistory();
    }
  } else {
    stopContestTick();
    els.contestBanner.classList.add('hidden');
    els.judgeView.classList.add('hidden');
    els.vizView.classList.remove('hidden');
    els.vizNavStrip.classList.remove('hidden');
    els.legendBar.classList.remove('hidden');
    applySimHeader();
    renderCurrentStep();
  }
}

// ============================================================
// CONTEST 60-MINUTE MODE (Bài 1: Sinh, Bài 2: Cây, Bài 3: Stack)
// ============================================================
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function formatTimer(sec) {
  const s = Math.max(0, Math.floor(sec));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function stopContestTick() {
  if (state.contestTimer) {
    clearInterval(state.contestTimer);
    state.contestTimer = null;
  }
}

function startContestTick() {
  stopContestTick();
  if (!state.contest || state.contest.paused || state.contest.finished) return;
  state.contestTimer = setInterval(() => {
    if (!state.contest || state.contest.paused || state.contest.finished) {
      stopContestTick();
      return;
    }
    state.contest.remainingSec = Math.max(0, state.contest.remainingSec - 1);
    saveJson(STORAGE_KEY_CONTEST, state.contest);
    updateContestTimerUI();
    if (state.contest.remainingSec <= 0) {
      finishContest(true);
    }
  }, 1000);
}

function updateContestTimerUI() {
  if (!state.contest) return;
  const rem = state.contest.remainingSec;
  els.contestTimerDisplay.textContent = formatTimer(rem);
  els.contestTimerDisplay.classList.remove('warning', 'danger');
  if (rem <= 300) els.contestTimerDisplay.classList.add('danger');
  else if (rem <= 600) els.contestTimerDisplay.classList.add('warning');
  els.btnPauseContest.textContent = state.contest.paused ? '▶ Tiếp tục' : '⏸ Tạm dừng';
  els.btnPauseContest.disabled = !!state.contest.finished;
  els.btnFinishContest.disabled = !!state.contest.finished;
}

function createNewContest() {
  const sinhList = PROBLEMS.filter(p => p.topic === 'sinh');
  const treeList = PROBLEMS.filter(p => p.topic === 'tree');
  const stackList = PROBLEMS.filter(p => p.topic === 'stack');
  const p1 = pickRandom(sinhList);
  const p2 = pickRandom(treeList);
  const p3 = pickRandom(stackList);

  state.contest = {
    codes: [p1.code, p2.code, p3.code],
    labels: ['Bài 1 · Sinh kế tiếp', 'Bài 2 · Cây nhị phân', 'Bài 3 · Ngăn xếp (Stack)'],
    statuses: { [p1.code]: 'NEW', [p2.code]: 'NEW', [p3.code]: 'NEW' },
    solvedAt: {},
    remainingSec: CONTEST_DURATION_SEC,
    paused: false,
    finished: false,
    createdAt: Date.now()
  };
  saveJson(STORAGE_KEY_CONTEST, state.contest);
  els.contestSummaryBox.classList.add('hidden');
  startContestTick();
  renderContestBanner();
  selectProblem(p1.code);
}

function togglePauseContest() {
  if (!state.contest || state.contest.finished) return;
  state.contest.paused = !state.contest.paused;
  saveJson(STORAGE_KEY_CONTEST, state.contest);
  if (state.contest.paused) stopContestTick();
  else startContestTick();
  updateContestTimerUI();
}

function finishContest(autoExpired = false) {
  if (!state.contest) return;
  state.contest.finished = true;
  state.contest.paused = false;
  stopContestTick();
  saveJson(STORAGE_KEY_CONTEST, state.contest);
  renderContestBanner();
  const acCount = state.contest.codes.filter(c => state.contest.statuses[c] === 'AC').length;
  const usedSec = CONTEST_DURATION_SEC - state.contest.remainingSec;
  els.contestSummaryBox.classList.remove('hidden');
  els.contestSummaryBox.innerHTML = `
    <strong>${autoExpired ? '⏰ Hết giờ làm bài!' : '🎉 Đã kết thúc Contest!'}</strong>
    Kết quả: <strong>${acCount} / 3 bài AC</strong> · Thời gian làm bài: <strong>${formatTimer(usedSec)}</strong>.
    ${state.contest.codes.map((c, i) => {
      const st = state.contest.statuses[c] || 'NEW';
      const at = state.contest.solvedAt[c] ? ` (AC lúc ${state.contest.solvedAt[c]})` : '';
      return `<br/>• ${state.contest.labels[i]} (<code>${c}</code>): <strong>${st}</strong>${at}`;
    }).join('')}
  `;
}

function renderContestBanner() {
  if (!state.contest) return;
  const acCount = state.contest.codes.filter(c => state.contest.statuses[c] === 'AC').length;
  els.contestScoreText.textContent = `AC: ${acCount} / 3`;
  updateContestTimerUI();

  els.contestProbsBar.innerHTML = state.contest.codes.map((code, idx) => {
    const p = PROBLEMS.find(x => x.code === code);
    const st = state.contest.statuses[code] || 'NEW';
    const isAct = state.currentProblemCode === code;
    const isAc = st === 'AC';
    return `
      <button class="contest-prob-card${isAct ? ' active' : ''}${isAc ? ' is-ac' : ''}" data-ccode="${code}">
        <div style="min-width:0;">
          <div class="contest-prob-label">${state.contest.labels[idx]}</div>
          <div class="contest-prob-name">${escapeHtml(code)} — ${escapeHtml(p?.title || '')}</div>
        </div>
        <span class="status-badge badge-${st}">${st}</span>
      </button>
    `;
  }).join('');
}

// ============================================================
// TREE VISUALIZER LOGIC
// ============================================================
function stopPlayback() {
  if (state.timer) {
    clearInterval(state.timer);
    state.timer = null;
  }
  els.btnPlay.textContent = '▶';
}

function togglePlayback() {
  if (!state.sim || !state.sim.steps.length) return;
  if (state.timer) { stopPlayback(); return; }
  if (state.stepIdx >= state.sim.steps.length - 1) state.stepIdx = 0;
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
    if (!els.cppCodeInput.value.trim()) loadCppTemplate('comb');
    executeCustomCpp();
    return;
  }

  els.algoControls.classList.remove('hidden');
  els.cppDrawer.classList.add('hidden');
  els.cppViewControls.classList.add('hidden');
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
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') buildCurrentAlgo(); });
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
  state.sim = algo.build(readParams());
  state.stepIdx = 0;
  applySimHeader();
  renderCurrentStep(true);
}

function applySimHeader() {
  if (!state.sim) return;
  els.pageTitle.innerHTML = `${state.sim.title} <span class="title-accent">${state.sim.subtitle || ''}</span>`;
  els.vizLabelLeft.innerHTML = state.sim.vizLabelLeft || '';
  els.vizLabelRight.innerHTML = state.sim.vizLabelRight || '';
  els.stepSlider.max = String(Math.max(0, state.sim.steps.length - 1));
  els.stepSlider.value = '0';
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
  if (activeEl) activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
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
      empty.style.cssText = 'color:#64748b;font-size:0.78rem;font-family:JetBrains Mono,monospace;';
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
    els.outputTokens.innerHTML = '<span style="color:#64748b;font-size:0.78rem;">Chưa có kết quả...</span>';
    return;
  }
  els.outputTokens.innerHTML = outList
    .map((val, i) => `<span class="out-pill${i === outList.length - 1 ? ' latest' : ''}">${escapeHtml(val)}</span>`)
    .join('');
}

function applyZoom(newZoom, focusPos = null) {
  state.zoom = Math.max(0.3, Math.min(2.6, Number(newZoom.toFixed(2))));
  els.vizSvg.style.width = `${Math.round(state.baseSvgW * state.zoom)}px`;
  els.vizSvg.style.height = `${Math.round(state.baseSvgH * state.zoom)}px`;
  els.zoomLabel.textContent = `${Math.round(state.zoom * 100)}%`;
  if (focusPos) centerOnPoint(focusPos.x, focusPos.y);
}

function centerOnPoint(svgX, svgY) {
  const wrap = els.vizCanvasWrap;
  wrap.scrollTo({
    left: Math.max(0, svgX * state.zoom - wrap.clientWidth / 2),
    top: Math.max(0, svgY * state.zoom - wrap.clientHeight / 2),
    behavior: 'smooth'
  });
}

function fitTreeToView() {
  const wrap = els.vizCanvasWrap;
  const cw = Math.max(wrap.clientWidth - 16, 320);
  const ch = Math.max(wrap.clientHeight - 16, 320);
  const fit = Math.min(cw / state.baseSvgW, ch / state.baseSvgH, 1.15);
  applyZoom(Math.max(0.35, fit));
  wrap.scrollTo({ left: 0, top: 0, behavior: 'smooth' });
}

function renderCurrentStep(forceFit = false) {
  if (!state.sim || !state.sim.steps.length) return;
  const idx = Math.max(0, Math.min(state.stepIdx, state.sim.steps.length - 1));
  state.stepIdx = idx;
  const step = state.sim.steps[idx];

  let activePos = null;
  if (state.sim.mode === 'graph_tree') {
    renderGraphAndTree(els.vizSvg, state.sim.graphData, step);
    renderAuxDPTable(els.vizAuxOverlay, null);
    state.baseSvgW = 920; state.baseSvgH = 430;
  } else if (state.sim.mode === 'stack') {
    renderStackView(els.vizSvg, state.sim.stackData, step);
    renderAuxDPTable(els.vizAuxOverlay, null);
    state.baseSvgW = 860; state.baseSvgH = 420;
  } else {
    const useDataTree = state.category === 'cpp' && state.treeViewMode === 'data' && step.dataTree && step.dataTree.nodes.length > 0;
    const treeObj = useDataTree ? step.dataTree : state.sim.tree;
    const stepForTree = useDataTree
      ? {
          ...step,
          activeNode: step.activeDataNode || null,
          visitedNodes: step.dataTree.nodes.map(n => n.id),
          doneLeaves: [],
          activeEdge: null,
          returnArrow: null
        }
      : step;
    const optsForTree = useDataTree
      ? { leafAsPill: false, showBaseTag: false }
      : (state.sim.treeOptions || {});
    const info = renderTree(els.vizSvg, treeObj, stepForTree, optsForTree);
    renderAuxDPTable(els.vizAuxOverlay, step.dpTable || null);
    if (info) {
      state.baseSvgW = info.width;
      state.baseSvgH = info.height;
      activePos = info.activePos;
    }
  }

  if (forceFit) fitTreeToView();
  else {
    applyZoom(state.zoom);
    if (state.autoFollow && activePos && state.baseSvgW * state.zoom > els.vizCanvasWrap.clientWidth + 40) {
      centerOnPoint(activePos.x, activePos.y);
    }
  }

  renderMemory(step.memory);
  els.stepTitle.textContent = step.title || `Bước ${idx + 1}`;
  els.stepDesc.innerHTML = step.desc || '';
  const activeLine = state.category === 'cpp'
    ? step.line
    : (state.lang === 'cpp' ? step.lineCpp : step.linePy);
  renderCode(activeLine);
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

function renderCppViewControls() {
  if (state.category !== 'cpp' || !state.sim) {
    els.cppViewControls.classList.add('hidden');
    return;
  }
  els.cppViewControls.classList.remove('hidden');
  const hasDT = !!state.sim.hasDataTree;
  els.btnDataTreeView.classList.toggle('hidden', !hasDT);
  if (!hasDT && state.treeViewMode === 'data') state.treeViewMode = 'call';
  els.treeViewToggle.querySelectorAll('.seg-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tview === state.treeViewMode);
  });

  const fns = state.sim.fnList || [];
  if (fns.length > 1) {
    els.fnFilterBar.innerHTML = ['all', ...fns].map(fn => {
      const lbl = fn === 'all' ? 'Tất cả hàm' : `${fn}()`;
      return `<button class="fn-pill${state.fnFilter === fn ? ' active' : ''}" data-fn="${fn}">${lbl}</button>`;
    }).join('');
  } else {
    els.fnFilterBar.innerHTML = '';
  }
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
      vizLabelLeft: res.hasDataTree ? 'Chuyển qua "🌲 Cây dữ liệu" để xem cây struct node' : 'Cây gọi hàm tự động sinh từ code C++',
      vizLabelRight: '',
      treeOptions: { leafAsPill: true, showBaseTag: false },
      codeCpp: res.codeLines,
      codePy: [],
      tree: res.tree,
      fnList: res.fnList || [],
      hasDataTree: !!res.hasDataTree,
      steps: res.steps,
      output: res.output
    };
    state.fnFilter = 'all';
    state.treeViewMode = res.hasDataTree ? 'data' : 'call';
    state.stepIdx = 0;
    applySimHeader();
    renderCppViewControls();
    renderCurrentStep(true);
    els.cppStatusBox.className = 'cpp-status ok';
    els.cppStatusBox.textContent = res.truncated
      ? `Đã tạo ${res.steps.length} bước (${res.nodeCount} node) — đã giới hạn tự động để trình duyệt chạy mượt.`
      : `Thành công! Tạo ${res.nodeCount} node và ${res.steps.length} bước mô phỏng${res.hasDataTree ? ' + đã nhận diện Cây dữ liệu (node)!' : '.'}`;
  } catch (err) {
    els.cppStatusBox.className = 'cpp-status err';
    els.cppStatusBox.textContent = `Lỗi: ${err.message}`;
  }
}

// ============================================================
// CODE PTIT JUDGE LOGIC
// ============================================================
function normalizeOutput(text) {
  return String(text || '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map(line => line.trim().replace(/[ \t]+/g, ' '))
    .filter(line => line.length > 0)
    .join('\n');
}

function renderTopicPills() {
  els.topicPills.innerHTML = PROBLEM_TOPICS.map(t =>
    `<button class="topic-pill${state.topicFilter === t.id ? ' active' : ''}" data-topic="${t.id}">${t.label}</button>`
  ).join('');
}

function renderProblemList() {
  const q = state.searchQuery.trim().toLowerCase();
  const solvedCount = PROBLEMS.filter(p => state.problemStatus[p.code] === 'AC').length;
  els.solvedCounter.textContent = `AC: ${solvedCount} / ${PROBLEMS.length}`;

  const filtered = PROBLEMS.filter(p => {
    if (state.topicFilter !== 'all' && p.topic !== state.topicFilter) return false;
    if (q && !p.code.toLowerCase().includes(q) && !p.title.toLowerCase().includes(q)) return false;
    return true;
  });

  els.probList.innerHTML = filtered.map(p => {
    const st = state.problemStatus[p.code] || 'NEW';
    const isAct = p.code === state.currentProblemCode;
    return `
      <button class="prob-item${isAct ? ' active' : ''}" data-code="${p.code}">
        <div class="prob-item-info">
          <div class="prob-item-code">${p.code}</div>
          <div class="prob-item-title">${escapeHtml(p.title)}</div>
        </div>
        <span class="status-badge badge-${st}">${st}</span>
      </button>
    `;
  }).join('') || '<div style="padding:12px;font-size:0.82rem;color:#64748b;">Không tìm thấy bài phù hợp.</div>';
}

function getCurrentProblem() {
  return PROBLEMS.find(p => p.code === state.currentProblemCode) || PROBLEMS[0];
}

function selectProblem(code) {
  state.currentProblemCode = code;
  const p = getCurrentProblem();
  els.stmtCode.textContent = p.code;
  els.stmtTitle.textContent = p.title;
  const topicLbl = PROBLEM_TOPICS.find(t => t.id === p.topic)?.label || p.topic;
  els.stmtMeta.innerHTML = `
    <span class="meta-chip">${topicLbl}</span>
    <span class="meta-chip">Độ khó: ${p.difficulty}</span>
    <span class="meta-chip">⏱ ${p.timeLimit}</span>
    <span class="meta-chip">💾 ${p.memoryLimit}</span>
    <span class="meta-chip">🧪 ${p.tests.length} Test Cases</span>
  `;
  els.stmtDesc.textContent = p.desc;
  els.stmtInput.textContent = p.inputDesc;
  els.stmtOutput.textContent = p.outputDesc;

  els.stmtSamples.innerHTML = p.samples.map((s, idx) => `
    <div class="sample-grid">
      <div class="sample-box">
        <div class="sample-box-head">
          <span>Input ví dụ ${idx + 1}</span>
          <button class="btn-ghost btn-xs copy-sample-btn" data-text="${encodeURIComponent(s.input)}">Copy</button>
        </div>
        <pre>${escapeHtml(s.input)}</pre>
      </div>
      <div class="sample-box">
        <div class="sample-box-head"><span>Output ví dụ ${idx + 1}</span></div>
        <pre>${escapeHtml(s.output)}</pre>
      </div>
    </div>
  `).join('');

  // Render full Test Case viewer (always accessible even before AC)
  els.allTcCount.textContent = String(p.tests.length);
  els.allTcDetails.open = false;
  els.allTcList.innerHTML = p.tests.map((tc, idx) => `
    <div class="all-tc-item">
      <div class="all-tc-item-head">
        <span style="display:inline-flex;align-items:center;gap:6px;">
          Test Case #${idx + 1}
          <span class="tc-tag ${tc.isSample ? 'tc-tag-sample' : 'tc-tag-hidden'}">${tc.isSample ? 'Ví dụ' : 'Test ẩn'}</span>
        </span>
        <button class="btn-ghost btn-xs copy-sample-btn" data-text="${encodeURIComponent(tc.input)}">Copy Input</button>
      </div>
      <div class="sample-grid" style="margin-top:0;">
        <div class="sample-box">
          <div class="sample-box-head"><span>Input</span></div>
          <pre>${escapeHtml(tc.input)}</pre>
        </div>
        <div class="sample-box">
          <div class="sample-box-head"><span>Output chuẩn</span></div>
          <pre>${escapeHtml(tc.output)}</pre>
        </div>
      </div>
    </div>
  `).join('');

  els.judgeCodeEditor.value = state.drafts[p.code] || `#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Code giải bài ${p.code}\n    \n    return 0;\n}`;
  els.verdictCard.classList.add('hidden');
  renderProblemList();
  if (state.appMode === 'contest' && state.contest) renderContestBanner();
}

async function runJudge(sampleOnly = false) {
  const p = getCurrentProblem();
  const code = els.judgeCodeEditor.value;
  state.drafts[p.code] = code;
  saveJson(STORAGE_KEY_DRAFTS, state.drafts);

  const engine = els.judgeEngineSelect?.value || 'offline';
  let activeEngine = engine;
  const cases = sampleOnly ? p.tests.filter(t => t.isSample) : p.tests;
  const results = [];
  let passed = 0;
  let totalTime = 0;
  let finalVerdict = 'AC';
  let usedProvider = engine === 'online' ? 'g++ Online' : 'Offline JS';

  if (activeEngine === 'online') {
    els.verdictCard.classList.remove('hidden');
    els.verdictSummary.className = 'verdict-summary TLE';
    els.verdictSummary.innerHTML = '<span>⏳ Đang gửi code lên trình biên dịch g++ 17 online...</span>';
    els.tcList.innerHTML = '';
  }

  for (let i = 0; i < cases.length; i++) {
    const tc = cases[i];
    try {
      let stdout = '';
      let timeMs = 0;
      if (activeEngine === 'online') {
        try {
          const res = await runOnlineCppJudge(code, tc.input);
          usedProvider = res.provider || usedProvider;
          timeMs = res.timeMs || 0;
          if (!res.ok) {
            const v = res.verdict === 'CE' ? 'RE' : res.verdict;
            if (finalVerdict === 'AC') finalVerdict = v;
            results.push({ idx: i + 1, isSample: !!tc.isSample, verdict: v, timeMs, error: res.error });
            if (res.verdict === 'CE') break;
            continue;
          }
          stdout = res.stdout;
        } catch {
          // Auto-fallback to Offline JS if public g++ APIs are unreachable
          activeEngine = 'offline';
          usedProvider = 'Offline JS (dự phòng — server online bận)';
          const res = runCppJudge(code, tc.input);
          stdout = res.stdout;
          timeMs = res.timeMs;
        }
      } else {
        const res = runCppJudge(code, tc.input);
        stdout = res.stdout;
        timeMs = res.timeMs;
      }
      totalTime += timeMs;
      const gotNorm = normalizeOutput(stdout);
      const expNorm = normalizeOutput(tc.output);
      const ok = gotNorm === expNorm;
      if (ok) passed++;
      else if (finalVerdict === 'AC') finalVerdict = 'WA';
      results.push({
        idx: i + 1,
        isSample: !!tc.isSample,
        verdict: ok ? 'AC' : 'WA',
        timeMs,
        input: tc.input,
        expected: expNorm,
        actual: gotNorm
      });
    } catch (err) {
      const isTle = String(err.message).startsWith('TLE:');
      const v = isTle ? 'TLE' : 'RE';
      if (finalVerdict === 'AC') finalVerdict = v;
      results.push({
        idx: i + 1,
        isSample: !!tc.isSample,
        verdict: v,
        timeMs: 0,
        error: err.message
      });
      if (activeEngine === 'online') break;
    }
  }

  els.verdictCard.classList.remove('hidden');
  els.verdictSummary.className = `verdict-summary ${finalVerdict}`;
  const labelMap = {
    AC: 'AC — Chính xác! Đã vượt qua toàn bộ test case',
    WA: 'WA — Kết quả chưa đúng (Wrong Answer)',
    TLE: 'TLE — Quá thời gian thực thi (Time Limit Exceeded)',
    RE: 'RE / CE — Lỗi biên dịch hoặc chạy chương trình'
  };
  els.verdictSummary.innerHTML = `
    <span>${labelMap[finalVerdict]} (${usedProvider})</span>
    <span>${passed}/${cases.length} TC · ${totalTime} ms</span>
  `;

  els.tcList.innerHTML = results.map(r => `
    <div class="tc-row">
      <div class="tc-row-head">
        <span>Test Case #${r.idx} ${r.isSample ? '(Ví dụ)' : '(Ẩn)'}</span>
        <span style="display:flex;align-items:center;gap:8px;">
          <span style="color:#64748b;font-family:JetBrains Mono,monospace;font-size:0.75rem;">${r.timeMs} ms</span>
          <span class="status-badge badge-${r.verdict}">${r.verdict}</span>
        </span>
      </div>
      ${r.error ? `<div style="margin-top:6px;font-size:0.78rem;color:#991b1b;font-family:JetBrains Mono,monospace;">${escapeHtml(r.error)}</div>` : ''}
      ${r.verdict === 'WA' ? `
        <div style="margin-top:6px;">
          <div class="mini-label">INPUT</div>
          <pre style="margin:0 0 6px;padding:6px 8px;border-radius:6px;font-family:var(--font-mono);font-size:0.75rem;background:#ffffff;border:1px solid var(--border);overflow-x:auto;">${escapeHtml(r.input)}</pre>
        </div>
        <div class="tc-diff" style="margin-top:0;">
          <div><div class="mini-label">OUTPUT ĐÚNG</div><pre>${escapeHtml(r.expected)}</pre></div>
          <div><div class="mini-label">OUTPUT CỦA BẠN</div><pre>${escapeHtml(r.actual || '(rỗng)')}</pre></div>
        </div>
      ` : ''}
    </div>
  `).join('');

  if (!sampleOnly) {
    state.problemStatus[p.code] = finalVerdict;
    saveJson(STORAGE_KEY_STATUS, state.problemStatus);
    if (state.appMode === 'contest' && state.contest && state.contest.codes.includes(p.code)) {
      const prev = state.contest.statuses[p.code];
      if (prev !== 'AC') {
        state.contest.statuses[p.code] = finalVerdict;
        if (finalVerdict === 'AC') {
          state.contest.solvedAt[p.code] = formatTimer(CONTEST_DURATION_SEC - state.contest.remainingSec);
        }
        saveJson(STORAGE_KEY_CONTEST, state.contest);
      }
      renderContestBanner();
    }
    state.submissions.unshift({
      time: new Date().toLocaleTimeString('vi-VN'),
      code: p.code,
      verdict: finalVerdict,
      score: `${passed}/${cases.length}`,
      timeMs: `${totalTime} ms`
    });
    state.submissions = state.submissions.slice(0, 25);
    saveJson(STORAGE_KEY_SUBS, state.submissions);
    renderProblemList();
    renderSubHistory();
  }
}

function renderSubHistory() {
  if (!state.submissions.length) {
    els.subHistoryBody.innerHTML = '<tr><td colspan="5" style="color:#64748b;">Chưa có bài nộp nào.</td></tr>';
    return;
  }
  els.subHistoryBody.innerHTML = state.submissions.map(s => `
    <tr>
      <td style="font-family:JetBrains Mono,monospace;color:#64748b;">${escapeHtml(s.time)}</td>
      <td style="font-family:JetBrains Mono,monospace;font-weight:700;color:#c92127;">${escapeHtml(s.code)}</td>
      <td><span class="status-badge badge-${s.verdict}">${s.verdict}</span></td>
      <td style="font-family:JetBrains Mono,monospace;">${escapeHtml(s.score)}</td>
      <td style="font-family:JetBrains Mono,monospace;color:#475569;">${escapeHtml(s.timeMs)}</td>
    </tr>
  `).join('');
}

// ============================================================
// EVENT LISTENERS
// ============================================================
els.modeSwitch.addEventListener('click', (e) => {
  const btn = e.target.closest('.mode-btn');
  if (btn) switchAppMode(btn.dataset.mode);
});

els.categoryTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.cat-tab');
  if (btn) selectCategory(btn.dataset.cat);
});

els.algoSelect.addEventListener('change', () => {
  state.algoId = els.algoSelect.value;
  renderParamInputs();
  buildCurrentAlgo();
});

els.btnApplyParams.addEventListener('click', buildCurrentAlgo);

els.treeViewToggle.addEventListener('click', (e) => {
  const btn = e.target.closest('.seg-btn');
  if (!btn) return;
  state.treeViewMode = btn.dataset.tview;
  renderCppViewControls();
  renderCurrentStep(true);
});

els.fnFilterBar.addEventListener('click', (e) => {
  const btn = e.target.closest('.fn-pill');
  if (!btn || !state.sim) return;
  state.fnFilter = btn.dataset.fn;
  renderCppViewControls();
  if (state.fnFilter !== 'all') {
    const firstIdx = state.sim.steps.findIndex(s => s.fnName === state.fnFilter);
    if (firstIdx !== -1) {
      stopPlayback();
      state.stepIdx = firstIdx;
      renderCurrentStep(true);
    }
  }
});

els.btnZoomIn.addEventListener('click', () => applyZoom(state.zoom + 0.18));
els.btnZoomOut.addEventListener('click', () => applyZoom(state.zoom - 0.18));
els.btnFitView.addEventListener('click', fitTreeToView);
els.btnAutoFollow.addEventListener('click', () => {
  state.autoFollow = !state.autoFollow;
  els.btnAutoFollow.classList.toggle('active', state.autoFollow);
});
els.btnExpandViz.addEventListener('click', () => {
  const expanded = els.vizPanel.classList.toggle('expanded');
  els.btnExpandViz.textContent = expanded ? '✕ Thu gọn' : '⛶ Mở rộng';
  els.btnExpandViz.classList.toggle('active', expanded);
  setTimeout(fitTreeToView, 60);
});

els.vizCanvasWrap.addEventListener('wheel', (e) => {
  if (e.ctrlKey || e.metaKey) {
    e.preventDefault();
    applyZoom(state.zoom + (e.deltaY < 0 ? 0.14 : -0.14));
  }
}, { passive: false });

let dragState = null;
els.vizCanvasWrap.addEventListener('mousedown', (e) => {
  if (e.target.closest('.zoom-toolbar') || e.target.closest('.viz-aux-overlay')) return;
  dragState = { x: e.clientX, y: e.clientY, left: els.vizCanvasWrap.scrollLeft, top: els.vizCanvasWrap.scrollTop };
  els.vizCanvasWrap.classList.add('dragging');
});
window.addEventListener('mousemove', (e) => {
  if (!dragState) return;
  els.vizCanvasWrap.scrollLeft = dragState.left - (e.clientX - dragState.x);
  els.vizCanvasWrap.scrollTop = dragState.top - (e.clientY - dragState.y);
});
window.addEventListener('mouseup', () => {
  if (!dragState) return;
  dragState = null;
  els.vizCanvasWrap.classList.remove('dragging');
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
els.stepSlider.addEventListener('input', () => { stopPlayback(); state.stepIdx = Number(els.stepSlider.value); renderCurrentStep(); });
els.speedSelect.addEventListener('change', () => {
  state.speedMs = Number(els.speedSelect.value);
  if (state.timer) { stopPlayback(); togglePlayback(); }
});

els.cppTemplateSelect.addEventListener('change', () => { loadCppTemplate(els.cppTemplateSelect.value); executeCustomCpp(); });
els.btnRunCpp.addEventListener('click', executeCustomCpp);
els.cppFileInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = () => { els.cppCodeInput.value = String(r.result || ''); executeCustomCpp(); };
  r.readAsText(file, 'utf-8');
});

// Contest events
els.btnNewContest.addEventListener('click', () => {
  createNewContest();
});
els.btnPauseContest.addEventListener('click', togglePauseContest);
els.btnFinishContest.addEventListener('click', () => finishContest(false));
els.contestProbsBar.addEventListener('click', (e) => {
  const btn = e.target.closest('.contest-prob-card');
  if (btn) selectProblem(btn.dataset.ccode);
});

// Judge events
els.topicPills.addEventListener('click', (e) => {
  const btn = e.target.closest('.topic-pill');
  if (!btn) return;
  state.topicFilter = btn.dataset.topic;
  renderTopicPills();
  renderProblemList();
});

els.probSearch.addEventListener('input', () => {
  state.searchQuery = els.probSearch.value;
  renderProblemList();
});

els.probList.addEventListener('click', (e) => {
  const btn = e.target.closest('.prob-item');
  if (btn) selectProblem(btn.dataset.code);
});

els.stmtSamples.addEventListener('click', (e) => {
  const btn = e.target.closest('.copy-sample-btn');
  if (!btn) return;
  const txt = decodeURIComponent(btn.dataset.text || '');
  navigator.clipboard?.writeText(txt);
  const old = btn.textContent;
  btn.textContent = '✓ Đã copy';
  setTimeout(() => { btn.textContent = old; }, 1200);
});

els.allTcList.addEventListener('click', (e) => {
  const btn = e.target.closest('.copy-sample-btn');
  if (!btn) return;
  const txt = decodeURIComponent(btn.dataset.text || '');
  navigator.clipboard?.writeText(txt);
  const old = btn.textContent;
  btn.textContent = '✓ Đã copy';
  setTimeout(() => { btn.textContent = old; }, 1200);
});

els.judgeCodeEditor.addEventListener('input', () => {
  state.drafts[state.currentProblemCode] = els.judgeCodeEditor.value;
  saveJson(STORAGE_KEY_DRAFTS, state.drafts);
});

els.judgeFileInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = () => {
    els.judgeCodeEditor.value = String(r.result || '');
    state.drafts[state.currentProblemCode] = els.judgeCodeEditor.value;
    saveJson(STORAGE_KEY_DRAFTS, state.drafts);
  };
  r.readAsText(file, 'utf-8');
});

els.btnRunSample.addEventListener('click', () => runJudge(true));
els.btnSubmitJudge.addEventListener('click', () => runJudge(false));
els.btnVisualizeSubmission.addEventListener('click', () => {
  const p = getCurrentProblem();
  els.cppCodeInput.value = els.judgeCodeEditor.value;
  els.cppStdinInput.value = p.samples[0]?.input || '';
  switchAppMode('viz');
  selectCategory('cpp');
});

// Keyboard shortcuts (Visualizer mode only)
document.addEventListener('keydown', (e) => {
  if (state.appMode !== 'viz') return;
  const tag = document.activeElement?.tagName;
  if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return;
  if (e.code === 'Space') { e.preventDefault(); togglePlayback(); }
  else if (e.key === 'ArrowRight') { stopPlayback(); if (state.sim && state.stepIdx < state.sim.steps.length - 1) { state.stepIdx++; renderCurrentStep(); } }
  else if (e.key === 'ArrowLeft') { stopPlayback(); if (state.stepIdx > 0) { state.stepIdx--; renderCurrentStep(); } }
  else if (e.key === 'r' || e.key === 'R') { stopPlayback(); state.stepIdx = 0; renderCurrentStep(); }
  else if (e.key === '+' || e.key === '=') { applyZoom(state.zoom + 0.18); }
  else if (e.key === '-') { applyZoom(state.zoom - 0.18); }
  else if (e.key === 'f' || e.key === 'F') { fitTreeToView(); }
  else if (e.key === 'Escape' && els.vizPanel.classList.contains('expanded')) {
    els.vizPanel.classList.remove('expanded');
    els.btnExpandViz.textContent = '⛶ Mở rộng';
    els.btnExpandViz.classList.remove('active');
    setTimeout(fitTreeToView, 60);
  }
});

// Boot
selectCategory('backtrack');
