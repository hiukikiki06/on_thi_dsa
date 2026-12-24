// SVG Renderer for Trees, Graphs+Trees, Stacks, and DP tables (Light Mode PTIT Theme)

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

  // Soft blue active shadow
  const fCyan = el('filter', { id: 'glowCyan', x: '-40%', y: '-40%', width: '180%', height: '180%' }, defs);
  el('feDropShadow', { dx: '0', dy: '3', stdDeviation: '4', 'flood-color': '#2563eb', 'flood-opacity': '0.35' }, fCyan);

  // Soft green leaf shadow
  const fGreen = el('filter', { id: 'glowGreen', x: '-40%', y: '-40%', width: '180%', height: '180%' }, defs);
  el('feDropShadow', { dx: '0', dy: '3', stdDeviation: '4', 'flood-color': '#16a34a', 'flood-opacity': '0.32' }, fGreen);

  // Amber arrow marker (return / backtrack)
  const mkYellow = el('marker', {
    id: 'arrowYellow', viewBox: '0 0 10 10', refX: '8', refY: '5',
    markerWidth: '7', markerHeight: '7', orient: 'auto-start-reverse'
  }, defs);
  el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: '#d97706' }, mkYellow);

  // Blue arrow marker
  const mkCyan = el('marker', {
    id: 'arrowCyan', viewBox: '0 0 10 10', refX: '8', refY: '5',
    markerWidth: '6', markerHeight: '6', orient: 'auto-start-reverse'
  }, defs);
  el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: '#2563eb' }, mkCyan);

  // Active node gradient
  const gradActive = el('radialGradient', { id: 'gradActive', cx: '35%', cy: '30%', r: '75%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#3b82f6' }, gradActive);
  el('stop', { offset: '100%', 'stop-color': '#1d4ed8' }, gradActive);

  // Leaf gradient
  const gradLeaf = el('linearGradient', { id: 'gradLeaf', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#22c55e' }, gradLeaf);
  el('stop', { offset: '100%', 'stop-color': '#15803d' }, gradLeaf);

  // Memo gradient
  const gradMemo = el('radialGradient', { id: 'gradMemo', cx: '35%', cy: '30%', r: '75%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#8b5cf6' }, gradMemo);
  el('stop', { offset: '100%', 'stop-color': '#6d28d9' }, gradMemo);
}

/**
 * Compute exact rendered bounding box for a node so long labels never overflow.
 */
function getNodeMetrics(n, options = {}) {
  const label = n.label || '';
  if (n.isLeaf && options.leafAsPill !== false) {
    const w = Math.max(label.length * 8.4 + 26, 58);
    return { shape: 'pill', w, h: 34, r: 0 };
  }
  if (label.length > 7) {
    const w = Math.max(label.length * 7.6 + 26, 78);
    return { shape: 'capsule', w, h: 34, r: 0 };
  }
  const r = label.length > 5 ? 26 : 23;
  return { shape: 'circle', w: r * 2, h: r * 2, r };
}

/**
 * Width-aware recursive subtree layout so sibling nodes of any width NEVER overlap.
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

  const root = nodes.find(n => !hasParent.has(n.id));
  if (!root) return { pos: new Map(), metrics: new Map(), childrenMap, width: 800, height: 420, maxDepth: 0 };

  const metrics = new Map(nodes.map(n => [n.id, getNodeMetrics(n, opts)]));
  const gap = opts.siblingGap ?? (nodes.length > 20 ? 28 : 34);
  const ySpacing = opts.ySpacing || 124;
  const padLeft = opts.padLeft || 118;
  const padRight = opts.padRight || 52;
  const padTop = opts.padTop || 58;
  const padBottom = opts.padBottom || 68;

  const subWidth = new Map();
  const depthMap = new Map();
  let maxDepth = 0;

  function measure(id, depth) {
    depthMap.set(id, depth);
    if (depth > maxDepth) maxDepth = depth;
    const m = metrics.get(id);
    const ch = childrenMap.get(id) || [];
    if (ch.length === 0) {
      subWidth.set(id, m.w);
      return m.w;
    }
    let total = 0;
    ch.forEach((c, i) => {
      total += measure(c, depth + 1);
      if (i > 0) total += gap;
    });
    const w = Math.max(m.w, total);
    subWidth.set(id, w);
    return w;
  }

  const totalTreeW = measure(root.id, 0);
  const pos = new Map();

  function place(id, leftX) {
    const sw = subWidth.get(id);
    const d = depthMap.get(id);
    const ch = childrenMap.get(id) || [];
    if (ch.length === 0) {
      pos.set(id, { x: leftX + sw / 2, y: padTop + d * ySpacing, depth: d });
      return;
    }
    let childTotal = 0;
    ch.forEach((c, i) => {
      childTotal += subWidth.get(c);
      if (i > 0) childTotal += gap;
    });
    let curX = leftX + (sw - childTotal) / 2;
    const centers = [];
    for (const c of ch) {
      place(c, curX);
      centers.push(pos.get(c).x);
      curX += subWidth.get(c) + gap;
    }
    const midX = (centers[0] + centers[centers.length - 1]) / 2;
    pos.set(id, { x: midX, y: padTop + d * ySpacing, depth: d });
  }

  place(root.id, padLeft);

  const width = Math.max(padLeft + totalTreeW + padRight, 620);
  const height = Math.max(padTop + maxDepth * ySpacing + padBottom, 410);
  return { pos, metrics, childrenMap, width, height, maxDepth, padLeft, padRight, padTop, ySpacing };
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
    return { width: 800, height: 400, activePos: null };
  }

  const maxDepth = treeData.maxDepth ?? 0;
  const hasLongLabels = nodes.some(n => (n.label || '').length > 7);
  const layout = layoutTree(nodes, edges, {
    ...options,
    ySpacing: options.ySpacing || (maxDepth >= 5 ? 92 : hasLongLabels ? 118 : 104)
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
      x1: 92, y1: y, x2: layout.width - 24, y2: y,
      stroke: 'rgba(100, 116, 139, 0.2)',
      'stroke-width': 1,
      'stroke-dasharray': '4 5'
    }, guidesG);

    const lblText = depthLabels[d] || `i = ${d + 1}${d === layout.maxDepth && options.showBaseTag !== false ? ' (Đáy)' : ''}`;
    const t = el('text', {
      x: 16, y: y + 4, class: 'svg-depth-label'
    }, guidesG);
    t.textContent = lblText;
  }

  const edgeIndexByParent = new Map();
  const edgeCountByParent = new Map();
  for (const e of edges) {
    edgeCountByParent.set(e.from, (edgeCountByParent.get(e.from) || 0) + 1);
  }

  // 2. Tree edges + smart non-overlapping pill labels
  const edgesG = el('g', { class: 'tree-edges' }, svg);
  for (const e of edges) {
    const p1 = layout.pos.get(e.from);
    const p2 = layout.pos.get(e.to);
    if (!p1 || !p2) continue;

    const idx = edgeIndexByParent.get(e.from) || 0;
    edgeIndexByParent.set(e.from, idx + 1);
    const siblingCount = edgeCountByParent.get(e.from) || 1;

    const isEdgeActive = activeEdge && activeEdge.from === e.from && activeEdge.to === e.to;
    const isEdgeVisited = visitedSet.has(e.from) && visitedSet.has(e.to);

    el('line', {
      x1: p1.x, y1: p1.y,
      x2: p2.x, y2: p2.y,
      stroke: isEdgeActive ? '#2563eb' : isEdgeVisited ? '#60a5fa' : '#cbd5e1',
      'stroke-width': isEdgeActive ? 2.6 : 1.6
    }, edgesG);

    if (e.label) {
      const tPos = siblingCount >= 4
        ? 0.46 + (idx % 3) * 0.14
        : siblingCount === 3
          ? 0.48 + (idx % 2) * 0.11
          : 0.52;
      const mx = p1.x + (p2.x - p1.x) * tPos;
      const my = p1.y + (p2.y - p1.y) * tPos;
      const shortLbl = e.label.length > 14 ? e.label.slice(0, 13) + '…' : e.label;
      const w = Math.max(shortLbl.length * 6.8 + 14, 38);
      el('rect', {
        x: mx - w / 2, y: my - 9.5, width: w, height: 19, rx: 5,
        fill: isEdgeActive ? '#dbeafe' : '#f8fafc',
        stroke: isEdgeActive ? '#2563eb' : '#cbd5e1',
        'stroke-width': 1
      }, edgesG);
      const lt = el('text', {
        x: mx, y: my + 3.8, 'text-anchor': 'middle', class: 'svg-edge-pill-text',
        fill: isEdgeActive ? '#1d4ed8' : '#334155',
        'font-size': '10.5'
      }, edgesG);
      lt.textContent = shortLbl;
    }
  }

  // 3. Curved amber dashed return arrow (Backtracking)
  if (returnArrow) {
    const pFrom = layout.pos.get(returnArrow.from);
    const pTo = layout.pos.get(returnArrow.to);
    if (pFrom && pTo) {
      const dx = pFrom.x - pTo.x;
      const curveSign = dx >= 0 ? 1 : -1;
      const mTo = layout.metrics.get(returnArrow.to);
      const cx = (pFrom.x + pTo.x) / 2 + curveSign * 52;
      const cy = (pFrom.y + pTo.y) / 2 + 8;

      el('path', {
        d: `M ${pFrom.x + curveSign * 14} ${pFrom.y - 16} Q ${cx} ${cy} ${pTo.x + curveSign * ((mTo?.w || 46) / 2 + 4)} ${pTo.y + 8}`,
        fill: 'none',
        stroke: '#d97706',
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
    const m = layout.metrics.get(n.id);
    if (!p || !m) continue;

    const isActive = n.id === activeId;
    const isLeafDone = leafDoneSet.has(n.id) || (n.isLeaf && isActive);
    const isVisited = visitedSet.has(n.id);
    const isMemo = memoHitSet.has(n.id);

    const g = el('g', { transform: `translate(${p.x}, ${p.y})` }, nodesG);

    if (m.shape === 'pill' || m.shape === 'capsule') {
      const rx = m.shape === 'capsule' ? 17 : 9;
      let fill = '#ffffff';
      let stroke = '#cbd5e1';
      let textFill = '#334155';

      if (m.shape === 'pill' && isLeafDone) {
        fill = isActive ? 'url(#gradLeaf)' : '#dcfce7';
        stroke = '#16a34a';
        textFill = isActive ? '#ffffff' : '#14532d';
      } else if (isActive) {
        fill = isMemo ? 'url(#gradMemo)' : 'url(#gradActive)';
        stroke = isMemo ? '#6d28d9' : '#1d4ed8';
        textFill = '#ffffff';
      } else if (isMemo) {
        fill = '#ede9fe';
        stroke = '#7c3aed';
        textFill = '#4c1d95';
      } else if (isLeafDone) {
        fill = '#dcfce7';
        stroke = '#16a34a';
        textFill = '#14532d';
      } else if (isVisited) {
        fill = '#eff6ff';
        stroke = '#60a5fa';
        textFill = '#1e3a8a';
      }

      if (isActive) {
        el('rect', {
          x: -m.w / 2 - 5, y: -m.h / 2 - 5, width: m.w + 10, height: m.h + 10, rx: rx + 4,
          fill: isLeafDone ? 'rgba(22, 163, 74, 0.14)' : 'rgba(37, 99, 235, 0.14)',
          stroke: isLeafDone ? 'rgba(22, 163, 74, 0.4)' : 'rgba(37, 99, 235, 0.4)',
          'stroke-width': 1.5
        }, g);
      }

      el('rect', {
        x: -m.w / 2, y: -m.h / 2, width: m.w, height: m.h, rx,
        fill, stroke,
        'stroke-width': isActive ? 2.4 : 1.6,
        filter: isActive ? (isLeafDone ? 'url(#glowGreen)' : 'url(#glowCyan)') : undefined
      }, g);

      const txt = el('text', {
        x: 0, y: 4.5, 'text-anchor': 'middle', class: 'svg-node-text',
        fill: textFill,
        'font-size': m.shape === 'capsule' ? '12' : '13'
      }, g);
      txt.textContent = n.label;
    } else {
      const r = m.r;
      if (isActive) {
        el('circle', {
          cx: 0, cy: 0, r: r + 7,
          fill: 'rgba(37, 99, 235, 0.14)',
          stroke: 'rgba(37, 99, 235, 0.42)',
          'stroke-width': 1.5
        }, g);
      }

      let fill = '#ffffff';
      let stroke = '#cbd5e1';
      let textFill = '#334155';
      if (isActive) {
        fill = isMemo ? 'url(#gradMemo)' : 'url(#gradActive)';
        stroke = isMemo ? '#6d28d9' : '#1d4ed8';
        textFill = '#ffffff';
      } else if (isMemo) {
        fill = '#ede9fe';
        stroke = '#7c3aed';
        textFill = '#4c1d95';
      } else if (isLeafDone) {
        fill = '#dcfce7';
        stroke = '#16a34a';
        textFill = '#14532d';
      } else if (isVisited) {
        fill = '#eff6ff';
        stroke = '#60a5fa';
        textFill = '#1e3a8a';
      }

      el('circle', {
        cx: 0, cy: 0, r,
        fill, stroke,
        'stroke-width': isActive ? 2.5 : 1.6,
        filter: isActive ? 'url(#glowCyan)' : undefined
      }, g);

      const txt = el('text', {
        x: 0, y: 4.5, 'text-anchor': 'middle', class: 'svg-node-text',
        fill: textFill,
        'font-size': '12.5'
      }, g);
      txt.textContent = n.label;
    }

    if (n.sublabel) {
      const st = el('text', {
        x: 0, y: m.h / 2 + 14, 'text-anchor': 'middle', class: 'svg-node-sub',
        fill: isActive ? '#1d4ed8' : '#64748b'
      }, g);
      st.textContent = n.sublabel;
    }
  }

  return {
    width: layout.width,
    height: layout.height,
    activePos: activeId ? (layout.pos.get(activeId) || null) : null
  };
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

  const hLeft = el('text', { x: 225, y: 28, 'text-anchor': 'middle', fill: '#1d4ed8', 'font-size': '13', 'font-weight': '700', 'font-family': 'Inter, sans-serif' }, svg);
  hLeft.textContent = 'ĐỒ THỊ G = (V, E)';

  el('line', { x1: 455, y1: 20, x2: 455, y2: 410, stroke: '#cbd5e1', 'stroke-dasharray': '5 5' }, svg);

  const hRight = el('text', { x: 688, y: 28, 'text-anchor': 'middle', fill: '#15803d', 'font-size': '13', 'font-weight': '700', 'font-family': 'Inter, sans-serif' }, svg);
  hRight.textContent = data.treeTitle || 'CÂY DUYỆT';

  const gPos = new Map(graphNodes.map(n => [n.id, n]));
  const gg = el('g', {}, svg);
  for (const e of graphEdges) {
    const a = gPos.get(e.from);
    const b = gPos.get(e.to);
    if (!a || !b) continue;
    const isAct = activeEdge && ((activeEdge.from === e.from && activeEdge.to === e.to) || (activeEdge.from === e.to && activeEdge.to === e.from));
    el('line', {
      x1: a.x, y1: a.y, x2: b.x, y2: b.y,
      stroke: isAct ? '#2563eb' : '#94a3b8',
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
      fill: isAct ? 'url(#gradActive)' : isDone ? '#dcfce7' : isVis ? '#eff6ff' : '#ffffff',
      stroke: isAct ? '#1d4ed8' : isDone ? '#16a34a' : isVis ? '#3b82f6' : '#94a3b8',
      'stroke-width': isAct ? 2.6 : 1.7,
      filter: isAct ? 'url(#glowCyan)' : undefined
    }, ng);
    const t = el('text', { x: 0, y: 5, 'text-anchor': 'middle', class: 'svg-node-text', fill: isAct ? '#fff' : '#0f172a' }, ng);
    t.textContent = n.label;
  }

  const visibleTreeIds = new Set(step?.visibleTreeNodes || visitedSet);
  const tNodes = treeNodes.filter(n => visibleTreeIds.has(n.id));
  const tEdges = treeEdges.filter(e => visibleTreeIds.has(e.from) && visibleTreeIds.has(e.to));

  if (tNodes.length > 0) {
    const tLayout = layoutTree(tNodes, tEdges, {
      padLeft: 500, padRight: 40, padTop: 72, padBottom: 46, siblingGap: 26, ySpacing: 84
    });
    const tg = el('g', {}, svg);
    for (const e of tEdges) {
      const p1 = tLayout.pos.get(e.from);
      const p2 = tLayout.pos.get(e.to);
      if (!p1 || !p2) continue;
      const isAct = activeEdge && activeEdge.from === e.from && activeEdge.to === e.to;
      el('line', {
        x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y,
        stroke: isAct ? '#2563eb' : '#22c55e',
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
          fill: 'none', stroke: '#d97706', 'stroke-width': 2.2,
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
        fill: isAct ? 'url(#gradActive)' : isDone ? '#dcfce7' : '#eff6ff',
        stroke: isAct ? '#1d4ed8' : isDone ? '#16a34a' : '#2563eb',
        'stroke-width': isAct ? 2.5 : 1.6,
        filter: isAct ? 'url(#glowCyan)' : undefined
      }, ng);
      const t = el('text', { x: 0, y: 5, 'text-anchor': 'middle', class: 'svg-node-text', fill: isAct ? '#fff' : '#0f172a' }, ng);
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

  const startX = Math.max(80, (width - expr.length * 46) / 2);
  const lbl = el('text', { x: width / 2, y: 40, 'text-anchor': 'middle', fill: '#475569', 'font-size': '12.5', 'font-weight': '600', 'font-family': 'Inter, sans-serif' }, svg);
  lbl.textContent = 'BIỂU THỨC ĐẦU VÀO (DUYỆT TỪ TRÁI SANG PHẢI)';

  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    const x = startX + i * 46;
    const isCur = i === cursor;
    const isDone = i < cursor;
    el('rect', {
      x, y: 58, width: 38, height: 42, rx: 8,
      fill: isCur ? '#dbeafe' : isDone ? '#dcfce7' : '#ffffff',
      stroke: isCur ? '#2563eb' : isDone ? '#16a34a' : '#cbd5e1',
      'stroke-width': isCur ? 2.4 : 1.4,
      filter: isCur ? 'url(#glowCyan)' : undefined
    }, svg);
    const t = el('text', {
      x: x + 19, y: 85, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace',
      'font-size': '18', 'font-weight': '700', fill: isCur ? '#1d4ed8' : isDone ? '#15803d' : '#334155'
    }, svg);
    t.textContent = ch;
    const idx = el('text', {
      x: x + 19, y: 116, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace',
      'font-size': '10', fill: '#64748b'
    }, svg);
    idx.textContent = String(i);
  }

  const sx = width / 2 - 90;
  const baseY = 372;
  const sw = 180;
  const maxH = 220;

  const stTitle = el('text', { x: width / 2, y: 152, 'text-anchor': 'middle', fill: '#1d4ed8', 'font-size': '13', 'font-weight': '700', 'font-family': 'Inter, sans-serif' }, svg);
  stTitle.textContent = 'NGĂN XẾP (STACK - LIFO)';

  el('path', {
    d: `M ${sx} ${baseY - maxH} L ${sx} ${baseY} L ${sx + sw} ${baseY} L ${sx + sw} ${baseY - maxH}`,
    fill: '#f8fafc',
    stroke: '#2563eb',
    'stroke-width': 2.5
  }, svg);

  const itemH = 38;
  stackItems.forEach((item, idx) => {
    const isTop = idx === stackItems.length - 1;
    const iy = baseY - 8 - (idx + 1) * (itemH + 5);
    el('rect', {
      x: sx + 12, y: iy, width: sw - 24, height: itemH, rx: 8,
      fill: isTop ? (stackAction === 'pop' ? '#fee2e2' : 'url(#gradActive)') : '#e2e8f0',
      stroke: isTop ? (stackAction === 'pop' ? '#dc2626' : '#1d4ed8') : '#94a3b8',
      'stroke-width': isTop ? 2.2 : 1.3,
      filter: isTop ? 'url(#glowCyan)' : undefined
    }, svg);

    const t = el('text', {
      x: width / 2, y: iy + 24, 'text-anchor': 'middle',
      'font-family': 'JetBrains Mono, monospace', 'font-size': '15', 'font-weight': '700',
      fill: isTop ? (stackAction === 'pop' ? '#991b1b' : '#ffffff') : '#1e293b'
    }, svg);
    t.textContent = String(item);

    if (isTop) {
      const topLbl = el('text', {
        x: sx + sw + 18, y: iy + 24,
        'font-family': 'JetBrains Mono, monospace', 'font-size': '12', 'font-weight': '700',
        fill: '#d97706'
      }, svg);
      topLbl.textContent = '← TOP';
    }
  });

  if (stackItems.length === 0) {
    const emptyTxt = el('text', {
      x: width / 2, y: baseY - 30, 'text-anchor': 'middle',
      'font-family': 'JetBrains Mono, monospace', 'font-size': '12.5', fill: '#94a3b8'
    }, svg);
    emptyTxt.textContent = '(rỗng)';
  }
}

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
