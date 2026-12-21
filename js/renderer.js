// SVG Renderer for Trees, Graphs+Trees, Stacks, and DP tables

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, parent = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v !== undefined && v !== null) node.setAttribute(k, String(v));
  }
  if (parent) parent.appendChild(node);
  return node;
}

function createDefs(svg) {
  const defs = el('defs', {}, svg);

  // Cyan active glow
  const fCyan = el('filter', { id: 'glowCyan', x: '-60%', y: '-60%', width: '220%', height: '220%' }, defs);
  el('feGaussianBlur', { stdDeviation: '6', result: 'blur' }, fCyan);
  const mCyan = el('feMerge', {}, fCyan);
  el('feMergeNode', { in: 'blur' }, mCyan);
  el('feMergeNode', { in: 'SourceGraphic' }, mCyan);

  // Green leaf glow
  const fGreen = el('filter', { id: 'glowGreen', x: '-40%', y: '-40%', width: '180%', height: '180%' }, defs);
  el('feGaussianBlur', { stdDeviation: '4', result: 'blur' }, fGreen);
  const mGreen = el('feMerge', {}, fGreen);
  el('feMergeNode', { in: 'blur' }, mGreen);
  el('feMergeNode', { in: 'SourceGraphic' }, mGreen);

  // Yellow arrow marker
  const mkYellow = el('marker', {
    id: 'arrowYellow', viewBox: '0 0 10 10', refX: '8', refY: '5',
    markerWidth: '7', markerHeight: '7', orient: 'auto-start-reverse'
  }, defs);
  el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: '#facc15' }, mkYellow);

  // Cyan arrow marker
  const mkCyan = el('marker', {
    id: 'arrowCyan', viewBox: '0 0 10 10', refX: '8', refY: '5',
    markerWidth: '6', markerHeight: '6', orient: 'auto-start-reverse'
  }, defs);
  el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: '#38bdf8' }, mkCyan);

  // Active node gradient
  const gradActive = el('radialGradient', { id: 'gradActive', cx: '35%', cy: '30%', r: '75%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#38bdf8' }, gradActive);
  el('stop', { offset: '100%', 'stop-color': '#0369a1' }, gradActive);

  // Leaf gradient
  const gradLeaf = el('linearGradient', { id: 'gradLeaf', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#22c55e' }, gradLeaf);
  el('stop', { offset: '100%', 'stop-color': '#15803d' }, gradLeaf);

  // Memo gradient
  const gradMemo = el('radialGradient', { id: 'gradMemo', cx: '35%', cy: '30%', r: '75%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#a78bfa' }, gradMemo);
  el('stop', { offset: '100%', 'stop-color': '#5b21b6' }, gradMemo);
}

/**
 * Clean leaf-slot tree layout so nodes never overlap horizontally.
 */
function layoutTree(nodes, edges, opts = {}) {
  const nodeMap = new Map(nodes.map(n => [n.id, n]));
  const childrenMap = new Map(nodes.map(n => [n.id, []]));
  const hasParent = new Set();

  for (const e of edges) {
    if (childrenMap.has(e.from) && nodeMap.has(e.to)) {
      childrenMap.get(e.from).push(e.to);
      hasParent.add(e.to);
    }
  }

  let root = nodes.find(n => !hasParent.has(n.id));
  if (!root) return { pos: new Map(), width: 800, height: 420, maxDepth: 0 };

  const xSpacing = opts.xSpacing || 92;
  const ySpacing = opts.ySpacing || 100;
  const padLeft = opts.padLeft || 112;
  const padRight = opts.padRight || 50;
  const padTop = opts.padTop || 56;
  const padBottom = opts.padBottom || 64;

  let nextLeaf = 0;
  const rawX = new Map();
  const depthMap = new Map();
  let maxDepth = 0;

  function assign(id, depth) {
    depthMap.set(id, depth);
    if (depth > maxDepth) maxDepth = depth;
    const ch = childrenMap.get(id) || [];
    if (ch.length === 0) {
      rawX.set(id, nextLeaf++);
      return rawX.get(id);
    }
    const xs = ch.map(c => assign(c, depth + 1));
    const mid = (xs[0] + xs[xs.length - 1]) / 2;
    rawX.set(id, mid);
    return mid;
  }

  assign(root.id, 0);

  const leafCount = Math.max(nextLeaf, 1);
  const innerWidth = Math.max((leafCount - 1) * xSpacing, 420);
  const width = padLeft + innerWidth + padRight;
  const height = Math.max(padTop + maxDepth * ySpacing + padBottom, 410);

  const scaleX = leafCount > 1 ? innerWidth / (leafCount - 1) : 1;
  const pos = new Map();
  for (const n of nodes) {
    const rx = rawX.get(n.id) ?? 0;
    const d = depthMap.get(n.id) ?? (n.depth ?? 0);
    pos.set(n.id, {
      x: leafCount === 1 ? padLeft + innerWidth / 2 : padLeft + rx * scaleX,
      y: padTop + d * ySpacing,
      depth: d
    });
  }

  return { pos, width, height, maxDepth, padLeft, padRight, padTop, ySpacing };
}

export function renderTree(svg, treeData, step, options = {}) {
  svg.innerHTML = '';
  createDefs(svg);

  const { nodes = [], edges = [], depthLabels = [] } = treeData || {};
  if (!nodes.length) {
    svg.setAttribute('viewBox', '0 0 800 400');
    const t = el('text', {
      x: '400', y: '200', 'text-anchor': 'middle',
      fill: '#64748b', 'font-family': 'Inter, sans-serif', 'font-size': '14'
    }, svg);
    t.textContent = 'Chưa có dữ liệu cây để hiển thị.';
    return;
  }

  const maxChildren = nodes.length > 26 ? 78 : nodes.length > 16 ? 88 : 104;
  const layout = layoutTree(nodes, edges, {
    xSpacing: options.xSpacing || maxChildren,
    ySpacing: options.ySpacing || (treeData.maxDepth >= 5 ? 86 : 104)
  });

  svg.setAttribute('viewBox', `0 0 ${layout.width} ${layout.height}`);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

  const visitedSet = new Set(step?.visitedNodes || []);
  const activeId = step?.activeNode || null;
  const leafDoneSet = new Set(step?.doneLeaves || []);
  const memoHitSet = new Set(step?.memoNodes || []);
  const activeEdge = step?.activeEdge || null;
  const returnArrow = step?.returnArrow || null;

  // 1. Horizontal depth guide lines
  const guidesG = el('g', { class: 'depth-guides' }, svg);
  for (let d = 0; d <= layout.maxDepth; d++) {
    const y = layout.padTop + d * layout.ySpacing;
    el('line', {
      x1: 80, y1: y, x2: layout.width - 24, y2: y,
      stroke: 'rgba(120, 150, 195, 0.14)',
      'stroke-width': 1,
      'stroke-dasharray': '4 5'
    }, guidesG);

    const lblText = depthLabels[d] || `i = ${d + 1}${d === layout.maxDepth && options.showBaseTag !== false ? ' (Đáy)' : ''}`;
    const t = el('text', {
      x: 16, y: y + 4, class: 'svg-depth-label'
    }, guidesG);
    t.textContent = lblText;
  }

  // 2. Tree edges + pill labels
  const edgesG = el('g', { class: 'tree-edges' }, svg);
  for (const e of edges) {
    const p1 = layout.pos.get(e.from);
    const p2 = layout.pos.get(e.to);
    if (!p1 || !p2) continue;

    const isEdgeActive = activeEdge && activeEdge.from === e.from && activeEdge.to === e.to;
    const isEdgeVisited = visitedSet.has(e.from) && visitedSet.has(e.to);

    el('line', {
      x1: p1.x, y1: p1.y,
      x2: p2.x, y2: p2.y,
      stroke: isEdgeActive ? '#38bdf8' : isEdgeVisited ? 'rgba(96, 165, 250, 0.48)' : 'rgba(100, 125, 165, 0.25)',
      'stroke-width': isEdgeActive ? 2.6 : 1.5
    }, edgesG);

    if (e.label) {
      const mx = p1.x + (p2.x - p1.x) * 0.48;
      const my = p1.y + (p2.y - p1.y) * 0.48;
      const w = Math.max(e.label.length * 7 + 14, 42);
      el('rect', {
        x: mx - w / 2, y: my - 10, width: w, height: 20, rx: 5,
        fill: isEdgeActive ? '#0c2b4a' : '#0f1a2e',
        stroke: isEdgeActive ? '#38bdf8' : 'rgba(100, 130, 175, 0.32)',
        'stroke-width': 1
      }, edgesG);
      const lt = el('text', {
        x: mx, y: my + 4, 'text-anchor': 'middle', class: 'svg-edge-pill-text',
        fill: isEdgeActive ? '#bae6fd' : '#a5bcdc'
      }, edgesG);
      lt.textContent = e.label;
    }
  }

  // 3. Curved yellow dashed return arrow (Backtracking)
  if (returnArrow) {
    const pFrom = layout.pos.get(returnArrow.from);
    const pTo = layout.pos.get(returnArrow.to);
    if (pFrom && pTo) {
      const dx = pFrom.x - pTo.x;
      const curveSign = dx >= 0 ? 1 : -1;
      const cx = (pFrom.x + pTo.x) / 2 + curveSign * 56;
      const cy = (pFrom.y + pTo.y) / 2 + 8;

      el('path', {
        d: `M ${pFrom.x + curveSign * 14} ${pFrom.y - 10} Q ${cx} ${cy} ${pTo.x + curveSign * 26} ${pTo.y + 8}`,
        fill: 'none',
        stroke: '#facc15',
        'stroke-width': 2.4,
        'stroke-dasharray': '6 5',
        'marker-end': 'url(#arrowYellow)'
      }, edgesG);

      const rt = el('text', {
        x: (pFrom.x + pTo.x) / 2 + curveSign * 42,
        y: (pFrom.y + pTo.y) / 2 + 6,
        class: 'svg-return-label',
        'text-anchor': curveSign > 0 ? 'start' : 'end'
      }, edgesG);
      rt.textContent = returnArrow.label || 'return';
    }
  }

  // 4. Nodes
  const nodesG = el('g', { class: 'tree-nodes' }, svg);
  for (const n of nodes) {
    const p = layout.pos.get(n.id);
    if (!p) continue;

    const isActive = n.id === activeId;
    const isLeafDone = leafDoneSet.has(n.id) || (n.isLeaf && isActive);
    const isVisited = visitedSet.has(n.id);
    const isMemo = memoHitSet.has(n.id);

    const g = el('g', { transform: `translate(${p.x}, ${p.y})` }, nodesG);

    if (n.isLeaf && options.leafAsPill !== false) {
      const pw = Math.max((n.label || '').length * 9 + 26, 58);
      const ph = 34;
      const fill = isLeafDone
        ? (isActive ? 'url(#gradLeaf)' : '#14532d')
        : '#111d33';
      const stroke = isLeafDone ? '#22c55e' : (isActive ? '#38bdf8' : '#2c4268');

      el('rect', {
        x: -pw / 2, y: -ph / 2, width: pw, height: ph, rx: 9,
        fill, stroke,
        'stroke-width': isActive ? 2.5 : 1.5,
        filter: isActive ? (isLeafDone ? 'url(#glowGreen)' : 'url(#glowCyan)') : undefined
      }, g);

      const txt = el('text', {
        x: 0, y: 5, 'text-anchor': 'middle', class: 'svg-node-text',
        fill: isLeafDone ? '#ecfdf5' : '#94a3b8'
      }, g);
      txt.textContent = n.label;
    } else {
      const r = n.label && n.label.length > 6 ? 27 : 23;
      if (isActive) {
        el('circle', {
          cx: 0, cy: 0, r: r + 7,
          fill: 'rgba(56, 189, 248, 0.16)',
          stroke: 'rgba(56, 189, 248, 0.45)',
          'stroke-width': 1.5
        }, g);
      }

      let fill = '#111c30';
      let stroke = '#2b4166';
      if (isActive) {
        fill = isMemo ? 'url(#gradMemo)' : 'url(#gradActive)';
        stroke = isMemo ? '#c4b5fd' : '#7dd3fc';
      } else if (isMemo) {
        fill = '#2e1065';
        stroke = '#a78bfa';
      } else if (isLeafDone) {
        fill = '#14532d';
        stroke = '#22c55e';
      } else if (isVisited) {
        fill = '#152541';
        stroke = '#4f74a8';
      }

      el('circle', {
        cx: 0, cy: 0, r,
        fill, stroke,
        'stroke-width': isActive ? 2.6 : 1.6,
        filter: isActive ? 'url(#glowCyan)' : undefined
      }, g);

      const txt = el('text', {
        x: 0, y: 4.5, 'text-anchor': 'middle', class: 'svg-node-text',
        fill: isActive ? '#ffffff' : isVisited ? '#dbeafe' : '#8ea3c4',
        'font-size': n.label && n.label.length > 7 ? '10.5' : '12.5'
      }, g);
      txt.textContent = n.label;
    }

    if (n.sublabel) {
      const st = el('text', {
        x: 0, y: (n.isLeaf ? 30 : 37), 'text-anchor': 'middle', class: 'svg-node-sub',
        fill: isActive ? '#7dd3fc' : '#64748b'
      }, g);
      st.textContent = n.sublabel;
    }
  }
}

/**
 * Dual View: Graph on the left + Traversal Spanning Tree on the right
 */
export function renderGraphAndTree(svg, data, step) {
  svg.innerHTML = '';
  createDefs(svg);

  const width = 920;
  const height = 430;
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

  const { graphNodes = [], graphEdges = [], treeNodes = [], treeEdges = [] } = data;
  const visitedSet = new Set(step?.visitedNodes || []);
  const activeId = step?.activeNode || null;
  const doneSet = new Set(step?.doneLeaves || []);
  const activeEdge = step?.activeEdge || null;
  const returnArrow = step?.returnArrow || null;

  // Panel headers
  const hLeft = el('text', { x: 225, y: 28, 'text-anchor': 'middle', fill: '#7dd3fc', 'font-size': '13', 'font-weight': '700', 'font-family': 'Inter, sans-serif' }, svg);
  hLeft.textContent = 'ĐỒ THỊ G = (V, E)';

  el('line', { x1: 455, y1: 20, x2: 455, y2: 410, stroke: 'rgba(100,130,175,0.22)', 'stroke-dasharray': '5 5' }, svg);

  const hRight = el('text', { x: 688, y: 28, 'text-anchor': 'middle', fill: '#86efac', 'font-size': '13', 'font-weight': '700', 'font-family': 'Inter, sans-serif' }, svg);
  hRight.textContent = data.treeTitle || 'CÂY DUYỆT';

  // Graph side
  const gPos = new Map(graphNodes.map(n => [n.id, n]));
  const gg = el('g', {}, svg);
  for (const e of graphEdges) {
    const a = gPos.get(e.from);
    const b = gPos.get(e.to);
    if (!a || !b) continue;
    const isAct = activeEdge && ((activeEdge.from === e.from && activeEdge.to === e.to) || (activeEdge.from === e.to && activeEdge.to === e.from));
    el('line', {
      x1: a.x, y1: a.y, x2: b.x, y2: b.y,
      stroke: isAct ? '#38bdf8' : 'rgba(120, 145, 185, 0.35)',
      'stroke-width': isAct ? 3 : 1.7
    }, gg);
  }

  for (const n of graphNodes) {
    const isAct = n.id === activeId;
    const isDone = doneSet.has(n.id);
    const isVis = visitedSet.has(n.id);
    const ng = el('g', { transform: `translate(${n.x}, ${n.y})` }, gg);
    el('circle', {
      cx: 0, cy: 0, r: 22,
      fill: isAct ? 'url(#gradActive)' : isDone ? '#14532d' : isVis ? '#1d3557' : '#111c30',
      stroke: isAct ? '#7dd3fc' : isDone ? '#22c55e' : isVis ? '#60a5fa' : '#2b4166',
      'stroke-width': isAct ? 2.8 : 1.7,
      filter: isAct ? 'url(#glowCyan)' : undefined
    }, ng);
    const t = el('text', { x: 0, y: 5, 'text-anchor': 'middle', class: 'svg-node-text', fill: isAct ? '#fff' : '#dbeafe' }, ng);
    t.textContent = n.label;
  }

  // Right Spanning Tree side (filter visible edges up to current step)
  const visibleTreeIds = new Set(step?.visibleTreeNodes || visitedSet);
  const tNodes = treeNodes.filter(n => visibleTreeIds.has(n.id));
  const tEdges = treeEdges.filter(e => visibleTreeIds.has(e.from) && visibleTreeIds.has(e.to));

  if (tNodes.length > 0) {
    const tLayout = layoutTree(tNodes, tEdges, {
      padLeft: 500, padRight: 40, padTop: 72, padBottom: 46, xSpacing: 76, ySpacing: 84
    });
    const tg = el('g', {}, svg);
    for (const e of tEdges) {
      const p1 = tLayout.pos.get(e.from);
      const p2 = tLayout.pos.get(e.to);
      if (!p1 || !p2) continue;
      const isAct = activeEdge && activeEdge.from === e.from && activeEdge.to === e.to;
      el('line', {
        x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y,
        stroke: isAct ? '#38bdf8' : 'rgba(34, 197, 94, 0.55)',
        'stroke-width': isAct ? 2.6 : 1.8
      }, tg);
    }

    if (returnArrow) {
      const p1 = tLayout.pos.get(returnArrow.from);
      const p2 = tLayout.pos.get(returnArrow.to);
      if (p1 && p2) {
        const cx = (p1.x + p2.x) / 2 + 40;
        const cy = (p1.y + p2.y) / 2;
        el('path', {
          d: `M ${p1.x + 12} ${p1.y - 8} Q ${cx} ${cy} ${p2.x + 22} ${p2.y + 6}`,
          fill: 'none', stroke: '#facc15', 'stroke-width': 2.2,
          'stroke-dasharray': '5 4', 'marker-end': 'url(#arrowYellow)'
        }, tg);
      }
    }

    for (const n of tNodes) {
      const p = tLayout.pos.get(n.id);
      if (!p) continue;
      const isAct = n.id === activeId;
      const isDone = doneSet.has(n.id);
      const ng = el('g', { transform: `translate(${p.x}, ${p.y})` }, tg);
      el('circle', {
        cx: 0, cy: 0, r: 20,
        fill: isAct ? 'url(#gradActive)' : isDone ? '#14532d' : '#152541',
        stroke: isAct ? '#7dd3fc' : isDone ? '#22c55e' : '#38bdf8',
        'stroke-width': isAct ? 2.5 : 1.6,
        filter: isAct ? 'url(#glowCyan)' : undefined
      }, ng);
      const t = el('text', { x: 0, y: 5, 'text-anchor': 'middle', class: 'svg-node-text', fill: '#fff' }, ng);
      t.textContent = n.label;
    }
  }
}

/**
 * Stack Visualizer (LIFO stack + expression scanner)
 */
export function renderStackView(svg, data, step) {
  svg.innerHTML = '';
  createDefs(svg);
  const width = 860;
  const height = 420;
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

  const expr = data.expression || '';
  const cursor = step?.cursor ?? -1;
  const stackItems = step?.stack || [];
  const stackAction = step?.stackAction || '';

  // Expression boxes across the top
  const startX = Math.max(80, (width - expr.length * 46) / 2);
  const lbl = el('text', { x: width / 2, y: 40, 'text-anchor': 'middle', fill: '#94a3b8', 'font-size': '12.5', 'font-weight': '600', 'font-family': 'Inter, sans-serif' }, svg);
  lbl.textContent = 'BIỂU THỨC ĐẦU VÀO (DUYỆT TỪ TRÁI SANG PHẢI)';

  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    const x = startX + i * 46;
    const isCur = i === cursor;
    const isDone = i < cursor;
    el('rect', {
      x, y: 58, width: 38, height: 42, rx: 8,
      fill: isCur ? 'rgba(14,165,233,0.28)' : isDone ? 'rgba(20,83,45,0.28)' : '#0f1a2e',
      stroke: isCur ? '#38bdf8' : isDone ? '#22c55e' : '#2b4166',
      'stroke-width': isCur ? 2.4 : 1.3,
      filter: isCur ? 'url(#glowCyan)' : undefined
    }, svg);
    const t = el('text', {
      x: x + 19, y: 85, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace',
      'font-size': '18', 'font-weight': '700', fill: isCur ? '#fff' : isDone ? '#86efac' : '#cbd5e1'
    }, svg);
    t.textContent = ch;
    const idx = el('text', {
      x: x + 19, y: 116, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace',
      'font-size': '10', fill: '#5d7396'
    }, svg);
    idx.textContent = String(i);
  }

  // Vertical Stack container
  const sx = width / 2 - 90;
  const baseY = 372;
  const sw = 180;
  const maxH = 220;

  const stTitle = el('text', { x: width / 2, y: 152, 'text-anchor': 'middle', fill: '#7dd3fc', 'font-size': '13', 'font-weight': '700', 'font-family': 'Inter, sans-serif' }, svg);
  stTitle.textContent = 'NGĂN XẾP (STACK - LIFO)';

  el('path', {
    d: `M ${sx} ${baseY - maxH} L ${sx} ${baseY} L ${sx + sw} ${baseY} L ${sx + sw} ${baseY - maxH}`,
    fill: 'rgba(10, 18, 34, 0.7)',
    stroke: '#38bdf8',
    'stroke-width': 2.4
  }, svg);

  const itemH = 38;
  stackItems.forEach((item, idx) => {
    const isTop = idx === stackItems.length - 1;
    const iy = baseY - 8 - (idx + 1) * (itemH + 5);
    el('rect', {
      x: sx + 12, y: iy, width: sw - 24, height: itemH, rx: 8,
      fill: isTop ? (stackAction === 'pop' ? '#7f1d1d' : 'url(#gradActive)') : '#172846',
      stroke: isTop ? (stackAction === 'pop' ? '#f43f5e' : '#7dd3fc') : '#385785',
      'stroke-width': isTop ? 2.2 : 1.3,
      filter: isTop ? 'url(#glowCyan)' : undefined
    }, svg);

    const t = el('text', {
      x: width / 2, y: iy + 24, 'text-anchor': 'middle',
      'font-family': 'JetBrains Mono, monospace', 'font-size': '15', 'font-weight': '700',
      fill: '#ffffff'
    }, svg);
    t.textContent = String(item);

    if (isTop) {
      const topLbl = el('text', {
        x: sx + sw + 18, y: iy + 24,
        'font-family': 'JetBrains Mono, monospace', 'font-size': '12', 'font-weight': '700',
        fill: '#facc15'
      }, svg);
      topLbl.textContent = '← TOP';
    }
  });

  if (stackItems.length === 0) {
    const emptyTxt = el('text', {
      x: width / 2, y: baseY - 30, 'text-anchor': 'middle',
      'font-family': 'JetBrains Mono, monospace', 'font-size': '12.5', fill: '#4f6587'
    }, svg);
    emptyTxt.textContent = '(rỗng)';
  }
}

/**
 * Render optional DP table inside the auxiliary overlay div.
 */
export function renderAuxDPTable(container, dpTable) {
  if (!dpTable) {
    container.classList.add('hidden');
    container.innerHTML = '';
    return;
  }
  container.classList.remove('hidden');

  const { rowHeaders = [], colHeaders = [], values = [], activeCell = null, refCells = [], filledCells = [] } = dpTable;
  const filledSet = new Set(filledCells.map(([r, c]) => `${r},${c}`));
  const refSet = new Set(refCells.map(([r, c]) => `${r},${c}`));

  let html = '<table class="dp-table"><thead><tr><th></th>';
  for (const ch of colHeaders) html += `<th>${ch}</th>`;
  html += '</tr></thead><tbody>';

  for (let r = 0; r < values.length; r++) {
    html += `<tr><th>${rowHeaders[r] ?? r}</th>`;
    for (let c = 0; c < values[r].length; c++) {
      const key = `${r},${c}`;
      let cls = '';
      if (activeCell && activeCell[0] === r && activeCell[1] === c) cls = 'dp-active';
      else if (refSet.has(key)) cls = 'dp-ref';
      else if (filledSet.has(key)) cls = 'dp-filled';
      const val = values[r][c] === null || values[r][c] === undefined ? '·' : values[r][c];
      html += `<td class="${cls}">${val}</td>`;
    }
    html += '</tr>';
  }
  html += '</tbody></table>';
  container.innerHTML = html;
}
