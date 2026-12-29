// Built-in DSA Algorithms (Sinh/Quay lui, Stack, Cây nhị phân, DP, Đồ thị) + C++ Templates

export const CATEGORIES = {
  backtrack: {
    label: 'Sinh & Quay lui',
    algos: [
      {
        id: 'combination',
        name: 'Sinh Tổ Hợp C(N, K)',
        params: [
          { key: 'n', label: 'N', type: 'number', value: 4, min: 2, max: 6 },
          { key: 'k', label: 'K', type: 'number', value: 3, min: 1, max: 5 }
        ],
        build: buildCombination
      },
      {
        id: 'permutation',
        name: 'Sinh Hoán Vị N!',
        params: [
          { key: 'n', label: 'N', type: 'number', value: 3, min: 2, max: 4 }
        ],
        build: buildPermutation
      },
      {
        id: 'binary',
        name: 'Sinh Xâu Nhị Phân',
        params: [
          { key: 'n', label: 'N', type: 'number', value: 3, min: 2, max: 4 }
        ],
        build: buildBinaryStrings
      }
    ]
  },
  stack: {
    label: 'Stack',
    algos: [
      {
        id: 'paren',
        name: 'Kiểm tra Ngoặc Hợp Lệ',
        params: [
          { key: 'expr', label: 'Chuỗi', type: 'text', value: '{[()]}' }
        ],
        build: buildParentheses
      }
    ]
  },
  tree: {
    label: 'Cây nhị phân',
    algos: [
      {
        id: 'traversal',
        name: 'Duyệt Cây (Pre / In / Post)',
        params: [
          { key: 'order', label: 'Kiểu', type: 'select', value: 'preorder', options: [
            { value: 'preorder', label: 'Preorder (N-L-R)' },
            { value: 'inorder', label: 'Inorder (L-N-R)' },
            { value: 'postorder', label: 'Postorder (L-R-N)' }
          ]}
        ],
        build: buildTreeTraversal
      }
    ]
  },
  dp: {
    label: 'Quy hoạch động',
    algos: [
      {
        id: 'fib_memo',
        name: 'Fibonacci (Memoization)',
        params: [
          { key: 'n', label: 'N', type: 'number', value: 5, min: 2, max: 6 }
        ],
        build: buildFibMemo
      },
      {
        id: 'knapsack',
        name: 'Cái Túi 0/1 (Knapsack DP)',
        params: [
          { key: 'cap', label: 'Sức chứa W', type: 'number', value: 6, min: 3, max: 8 }
        ],
        build: buildKnapsack
      }
    ]
  },
  graph: {
    label: 'Đồ thị',
    algos: [
      {
        id: 'dfs',
        name: 'DFS — Duyệt Theo Chiều Sâu',
        params: [
          { key: 'start', label: 'Đỉnh bắt đầu', type: 'number', value: 1, min: 1, max: 6 }
        ],
        build: (p) => buildGraphTraversal('dfs', p)
      },
      {
        id: 'bfs',
        name: 'BFS — Duyệt Theo Chiều Rộng',
        params: [
          { key: 'start', label: 'Đỉnh bắt đầu', type: 'number', value: 1, min: 1, max: 6 }
        ],
        build: (p) => buildGraphTraversal('bfs', p)
      }
    ]
  }
};

// ------------------------------------------------------------
// 1. SINH TỔ HỢP C(N, K)
// ------------------------------------------------------------
function buildCombination(params) {
  const n = Math.max(2, Math.min(6, Number(params.n) || 4));
  const k = Math.max(1, Math.min(n, Number(params.k) || 3));

  const codeCpp = [
    'void dfs(int i) {',
    '  if (i == k + 1) {',
    '    print(a, 1, k);',
    '    return; // Lùi bậc quay lui',
    '  }',
    '  for (int j = a[i-1] + 1; j <= n - k + i; j++) {',
    '    a[i] = j;',
    '    dfs(i + 1);',
    '  }',
    '}'
  ];
  const codePy = [
    'def dfs(i):',
    '  if i == k + 1:',
    '    res.append("".join(map(str, a[1:])))',
    '    return  # Lùi bậc quay lui',
    '  for j in range(a[i-1]+1, n-k+i+1):',
    '    a[i] = j',
    '    dfs(i + 1)'
  ];

  const a = Array(k + 1).fill(0);
  const nodes = [];
  const edges = [];
  const steps = [];
  const visited = new Set();
  const doneLeaves = new Set();
  const output = [];
  let seq = 0;

  function snap(title, desc, lineCpp, linePy, extra = {}) {
    steps.push({
      title: `Bước ${steps.length + 1}: ${title}`,
      desc,
      lineCpp,
      linePy,
      activeNode: extra.activeNode || null,
      visitedNodes: Array.from(visited),
      doneLeaves: Array.from(doneLeaves),
      activeEdge: extra.activeEdge || null,
      returnArrow: extra.returnArrow || null,
      output: [...output],
      memory: {
        arrays: [{ name: `a (kích thước ${k + 1})`, values: [...a], activeIdx: extra.activeIdx ?? -1, doneAll: !!extra.doneAll }],
        hint: extra.hint || ''
      }
    });
  }

  function dfs(i, parentId, edgeLabel) {
    const id = `c_${++seq}`;
    const isLeaf = i === k + 1;
    const sol = isLeaf ? a.slice(1).join('') : '';
    nodes.push({
      id,
      label: isLeaf ? sol : `dfs(${i})`,
      sublabel: i === 1 ? 'Gốc' : isLeaf ? `i=${i} (Đáy)` : `a[${i - 1}]=${a[i - 1]}`,
      depth: i - 1,
      isLeaf
    });
    if (parentId) edges.push({ from: parentId, to: id, label: edgeLabel });
    visited.add(id);

    if (isLeaf) {
      output.push(sol);
      doneLeaves.add(id);
      snap(
        `Chạm đáy i = ${i} — In nghiệm ${sol}`,
        `Đã chọn đủ <strong>${k}</strong> phần tử hợp lệ. Ghi nhận nghiệm <code>${sol}</code> rồi thực hiện <code>return</code>.`,
        3, 3,
        { activeNode: id, activeEdge: parentId ? { from: parentId, to: id } : null, doneAll: true, hint: `In: ${sol}` }
      );
      return id;
    }

    const lo = a[i - 1] + 1;
    const hi = n - k + i;
    snap(
      `Mở rộng node dfs(${i})`,
      `Đang ở tầng <strong>i = ${i}</strong>. Cận vòng lặp <code>j ∈ [${lo} .. ${hi}]</code>.`,
      6, 5,
      { activeNode: id, activeEdge: parentId ? { from: parentId, to: id } : null, activeIdx: i - 1, hint: `i=${i}: j ∈ [${lo}..${hi}]` }
    );

    for (let j = lo; j <= hi; j++) {
      a[i] = j;
      snap(
        `Gán a[${i}] = ${j}`,
        `Chọn phần tử <strong>${j}</strong> vào vị trí thứ <strong>${i}</strong> rồi gọi đệ quy <code>dfs(${i + 1})</code>.`,
        7, 6,
        { activeNode: id, activeIdx: i, hint: `i=${i}: chọn j = ${j}` }
      );
      const childId = dfs(i + 1, id, `a[${i}]=${j}`);
      const nextJ = j + 1 <= hi ? j + 1 : null;
      snap(
        `Tịnh tiến ngược về tầng i = ${i}`,
        nextJ
          ? `Nhánh <code>a[${i}]=${j}</code> đã chạy xong nên <strong>return</strong> về <code>dfs(${i})</code>. Vòng lặp tăng <code>j</code> lên <strong>${nextJ}</strong>.`
          : `Tầng <strong>i = ${i + 1}</strong> đã duyệt hết đến ${hi}, quay lui trở về <code>dfs(${i})</code>.`,
        4, 4,
        {
          activeNode: id,
          returnArrow: { from: childId, to: id, label: 'return' },
          activeIdx: i,
          hint: nextJ ? `i=${i}: j tiếp theo = ${nextJ}` : `i=${i}: hết vòng lặp`
        }
      );
    }
    return id;
  }

  dfs(1, null, '');

  const depthLabels = [];
  for (let i = 1; i <= k + 1; i++) {
    depthLabels.push(i === k + 1 ? `i = ${i} (Đáy)` : `i = ${i}`);
  }

  return {
    mode: 'tree',
    title: 'Cây Đệ Quy Sinh Tổ Hợp',
    subtitle: `(N = ${n}, K = ${k})`,
    vizLabelLeft: 'Chiều sâu hàm gọi <code>dfs(i)</code>',
    vizLabelRight: 'Cận vòng lặp: <code>j ∈ [a[i-1]+1 .. n-k+i]</code>',
    codeCpp,
    codePy,
    tree: { nodes, edges, depthLabels, maxDepth: k },
    steps,
    output
  };
}

// ------------------------------------------------------------
// 2. SINH HOÁN VỊ
// ------------------------------------------------------------
function buildPermutation(params) {
  const n = Math.max(2, Math.min(4, Number(params.n) || 3));
  const codeCpp = [
    'void Try(int i) {',
    '  if (i == n + 1) { in(); return; }',
    '  for (int j = 1; j <= n; j++) {',
    '    if (!used[j]) {',
    '      used[j] = 1; a[i] = j;',
    '      Try(i + 1);',
    '      used[j] = 0; // Quay lui',
    '    }',
    '  }',
    '}'
  ];
  const codePy = [
    'def Try(i):',
    '  if i == n + 1: res.append(a[1:]); return',
    '  for j in range(1, n + 1):',
    '    if not used[j]:',
    '      used[j] = 1; a[i] = j',
    '      Try(i + 1)',
    '      used[j] = 0  # Quay lui'
  ];

  const a = Array(n + 1).fill(0);
  const used = Array(n + 1).fill(0);
  const nodes = [], edges = [], steps = [], output = [];
  const visited = new Set(), doneLeaves = new Set();
  let seq = 0;

  function snap(title, desc, lc, lp, extra = {}) {
    steps.push({
      title: `Bước ${steps.length + 1}: ${title}`,
      desc, lineCpp: lc, linePy: lp,
      activeNode: extra.activeNode || null,
      visitedNodes: Array.from(visited),
      doneLeaves: Array.from(doneLeaves),
      activeEdge: extra.activeEdge || null,
      returnArrow: extra.returnArrow || null,
      output: [...output],
      memory: {
        arrays: [
          { name: 'a[]', values: [...a], activeIdx: extra.activeIdx ?? -1 },
          { name: 'used[]', values: [...used], activeIdx: extra.usedIdx ?? -1 }
        ],
        hint: extra.hint || ''
      }
    });
  }

  function Try(i, parentId, edgeLabel) {
    const id = `p_${++seq}`;
    const isLeaf = i === n + 1;
    const sol = isLeaf ? a.slice(1).join('') : '';
    nodes.push({ id, label: isLeaf ? sol : `Try(${i})`, sublabel: i === 1 ? 'Gốc' : (isLeaf ? 'Hoán vị' : `bậc ${i}`), depth: i - 1, isLeaf });
    if (parentId) edges.push({ from: parentId, to: id, label: edgeLabel });
    visited.add(id);

    if (isLeaf) {
      output.push(sol);
      doneLeaves.add(id);
      snap(`In hoán vị ${sol}`, `Tất cả ${n} vị trí đã được chọn. Ghi nhận nghiệm <code>${sol}</code> và quay lui.`, 2, 2, { activeNode: id, hint: `In: ${sol}` });
      return id;
    }

    snap(`Xét vị trí i = ${i}`, `Duyệt <code>j</code> từ 1 đến ${n}, chọn giá trị chưa đánh dấu (<code>used[j] == 0</code>).`, 3, 3, { activeNode: id, hint: `i = ${i}` });
    for (let j = 1; j <= n; j++) {
      if (!used[j]) {
        used[j] = 1; a[i] = j;
        snap(`Đánh dấu used[${j}] = 1, a[${i}] = ${j}`, `Thử đặt <strong>${j}</strong> vào vị trí <strong>${i}</strong>.`, 5, 5, { activeNode: id, activeIdx: i, usedIdx: j });
        const ch = Try(i + 1, id, `j=${j}`);
        used[j] = 0;
        snap(`Bỏ đánh dấu used[${j}] = 0`, `Quay lui từ <code>Try(${i + 1})</code> về <code>Try(${i})</code>, trả lại trạng thái tự do cho <strong>${j}</strong>.`, 7, 7, { activeNode: id, returnArrow: { from: ch, to: id, label: 'unmark' }, usedIdx: j });
      }
    }
    return id;
  }

  Try(1, null, '');
  return {
    mode: 'tree',
    title: 'Cây Quay Lui Sinh Hoán Vị',
    subtitle: `(N = ${n}, ${output.length} hoán vị)`,
    vizLabelLeft: 'Chiều sâu <code>Try(i)</code>',
    vizLabelRight: 'Ràng buộc: <code>used[j] == 0</code>',
    codeCpp, codePy,
    tree: { nodes, edges, depthLabels: Array.from({ length: n + 1 }, (_, i) => i === n ? `i=${i+1} (Đáy)` : `i=${i+1}`), maxDepth: n },
    steps, output
  };
}

// ------------------------------------------------------------
// 3. SINH XÂU NHỊ PHÂN
// ------------------------------------------------------------
function buildBinaryStrings(params) {
  const n = Math.max(2, Math.min(4, Number(params.n) || 3));
  const codeCpp = [
    'void dfs(int i) {',
    '  if (i == n + 1) { in(); return; }',
    '  for (int b = 0; b <= 1; b++) {',
    '    x[i] = b;',
    '    dfs(i + 1);',
    '  }',
    '}'
  ];
  const codePy = [
    'def dfs(i):',
    '  if i == n + 1: res.append(x[1:]); return',
    '  for b in (0, 1):',
    '    x[i] = b',
    '    dfs(i + 1)'
  ];

  const x = Array(n + 1).fill(0);
  const nodes = [], edges = [], steps = [], output = [];
  const visited = new Set(), doneLeaves = new Set();
  let seq = 0;

  function snap(title, desc, lc, lp, extra = {}) {
    steps.push({
      title: `Bước ${steps.length + 1}: ${title}`, desc, lineCpp: lc, linePy: lp,
      activeNode: extra.activeNode || null,
      visitedNodes: Array.from(visited), doneLeaves: Array.from(doneLeaves),
      activeEdge: extra.activeEdge || null, returnArrow: extra.returnArrow || null,
      output: [...output],
      memory: { arrays: [{ name: 'x[]', values: [...x], activeIdx: extra.activeIdx ?? -1 }], hint: extra.hint || '' }
    });
  }

  function dfs(i, parentId, edgeLabel) {
    const id = `b_${++seq}`;
    const isLeaf = i === n + 1;
    const sol = isLeaf ? x.slice(1).join('') : '';
    nodes.push({ id, label: isLeaf ? sol : `dfs(${i})`, sublabel: i === 1 ? 'Gốc' : (isLeaf ? 'Đáy' : ''), depth: i - 1, isLeaf });
    if (parentId) edges.push({ from: parentId, to: id, label: edgeLabel });
    visited.add(id);

    if (isLeaf) {
      output.push(sol); doneLeaves.add(id);
      snap(`In xâu ${sol}`, `Chạm đáy <code>i = ${n + 1}</code>, xuất xâu nhị phân <code>${sol}</code>.`, 2, 2, { activeNode: id });
      return id;
    }
    for (let b = 0; b <= 1; b++) {
      x[i] = b;
      snap(`Chọn bit x[${i}] = ${b}`, `Nhánh bit <strong>${b}</strong> tại vị trí thứ <strong>${i}</strong>.`, 4, 4, { activeNode: id, activeIdx: i });
      const ch = dfs(i + 1, id, `x[${i}]=${b}`);
      snap(`Quay lui về dfs(${i})`, `Hoàn tất nhánh <code>x[${i}]=${b}</code>.`, 5, 5, { activeNode: id, returnArrow: { from: ch, to: id, label: 'return' } });
    }
    return id;
  }

  dfs(1, null, '');
  return {
    mode: 'tree',
    title: 'Cây Nhị Phân Sinh Xâu',
    subtitle: `(N = ${n}, 2^${n} = ${output.length} xâu)`,
    vizLabelLeft: 'Chiều sâu <code>dfs(i)</code>',
    vizLabelRight: 'Mỗi node rẽ 2 nhánh: <code>0</code> và <code>1</code>',
    codeCpp, codePy,
    tree: { nodes, edges, depthLabels: Array.from({ length: n + 1 }, (_, i) => i === n ? `i=${i+1} (Đáy)` : `i=${i+1}`), maxDepth: n },
    steps, output
  };
}

// ------------------------------------------------------------
// 4. STACK — KIỂM TRA NGOẶC HỢP LỆ
// ------------------------------------------------------------
function buildParentheses(params) {
  const expr = String(params.expr || '{[()]}').trim().slice(0, 14) || '{[()]}';
  const codeCpp = [
    'bool isValid(string s) {',
    '  stack<char> st;',
    '  for (char c : s) {',
    '    if (isOpen(c)) st.push(c);',
    '    else {',
    '      if (st.empty() || !match(st.top(), c))',
    '        return false;',
    '      st.pop();',
    '    }',
    '  }',
    '  return st.empty();',
    '}'
  ];
  const codePy = [
    'def is_valid(s):',
    '  st = []',
    '  for c in s:',
    '    if c in "([{": st.append(c)',
    '    else:',
    '      if not st or not match(st[-1], c):',
    '        return False',
    '      st.pop()',
    '  return len(st) == 0'
  ];

  const pairs = { ')': '(', ']': '[', '}': '{' };
  const opens = new Set(['(', '[', '{']);
  const stack = [];
  const steps = [];
  const output = [];
  let valid = true;

  steps.push({
    title: 'Bước 1: Khởi tạo Stack rỗng',
    desc: `Bắt đầu duyệt biểu thức <code>${expr}</code> từ trái sang phải.`,
    lineCpp: 2, linePy: 2, cursor: -1, stack: [], stackAction: '', output: [],
    memory: { arrays: [{ name: 'stack st', values: [] }], hint: 'size = 0' }
  });

  for (let i = 0; i < expr.length; i++) {
    const c = expr[i];
    if (opens.has(c)) {
      stack.push(c);
      steps.push({
        title: `Bước ${steps.length + 1}: Gặp ngoặc mở '${c}' → PUSH`,
        desc: `Đẩy <code>${c}</code> vào đỉnh Stack.`,
        lineCpp: 4, linePy: 4, cursor: i, stack: [...stack], stackAction: 'push', output: [...output],
        memory: { arrays: [{ name: 'stack st', values: [...stack], activeIdx: stack.length - 1 }], hint: `push('${c}')` }
      });
    } else if (pairs[c]) {
      const top = stack[stack.length - 1];
      if (!stack.length || top !== pairs[c]) {
        valid = false;
        output.push('FALSE');
        steps.push({
          title: `Bước ${steps.length + 1}: Sai cặp ngoặc tại '${c}'`,
          desc: `Đỉnh Stack là <code>${top ?? 'rỗng'}</code>, không khớp với <code>${c}</code>! Kết luận: <strong>FALSE</strong>.`,
          lineCpp: 7, linePy: 7, cursor: i, stack: [...stack], stackAction: 'pop', output: [...output],
          memory: { arrays: [{ name: 'stack st', values: [...stack] }], hint: 'Không khớp!' }
        });
        break;
      }
      stack.pop();
      steps.push({
        title: `Bước ${steps.length + 1}: Khớp '${top}${c}' → POP`,
        desc: `Đỉnh Stack <code>${top}</code> khớp với ngoặc đóng <code>${c}</code>. Loại bỏ phần tử đỉnh.`,
        lineCpp: 8, linePy: 8, cursor: i, stack: [...stack], stackAction: 'pop', output: [...output],
        memory: { arrays: [{ name: 'stack st', values: [...stack] }], hint: `pop('${top}')` }
      });
    }
  }

  if (valid) {
    const ok = stack.length === 0;
    output.push(ok ? 'TRUE' : 'FALSE');
    steps.push({
      title: `Bước ${steps.length + 1}: Kết thúc duyệt → ${ok ? 'TRUE' : 'FALSE'}`,
      desc: ok
        ? 'Stack hoàn toàn rỗng → Biểu thức ngoặc <strong>HỢP LỆ (TRUE)</strong>.'
        : `Còn dư <strong>${stack.length}</strong> ngoặc mở chưa đóng → <strong>KHÔNG HỢP LỆ (FALSE)</strong>.`,
      lineCpp: 11, linePy: 9, cursor: expr.length, stack: [...stack], stackAction: '', output: [...output],
      memory: { arrays: [{ name: 'stack st', values: [...stack] }], hint: `size = ${stack.length}` }
    });
  }

  return {
    mode: 'stack',
    title: 'Mô Phỏng Stack Kiểm Tra Ngoặc',
    subtitle: `("${expr}")`,
    vizLabelLeft: 'Cấu trúc <code>LIFO</code> (Last In, First Out)',
    vizLabelRight: 'Cặp hợp lệ: <code>() [] {}</code>',
    codeCpp, codePy,
    stackData: { expression: expr },
    steps, output
  };
}

// ------------------------------------------------------------
// 5. CÂY NHỊ PHÂN — DUYỆT PREORDER / INORDER / POSTORDER
// ------------------------------------------------------------
function buildTreeTraversal(params) {
  const order = params.order || 'preorder';
  const labels = { preorder: 'Preorder (N-L-R)', inorder: 'Inorder (L-N-R)', postorder: 'Postorder (L-R-N)' };

  const nodes = [
    { id: '1', label: '1', depth: 0 },
    { id: '2', label: '2', depth: 1 },
    { id: '3', label: '3', depth: 1 },
    { id: '4', label: '4', depth: 2 },
    { id: '5', label: '5', depth: 2 },
    { id: '6', label: '6', depth: 2 },
    { id: '7', label: '7', depth: 2 }
  ];
  const edges = [
    { from: '1', to: '2', label: 'L' },
    { from: '1', to: '3', label: 'R' },
    { from: '2', to: '4', label: 'L' },
    { from: '2', to: '5', label: 'R' },
    { from: '3', to: '6', label: 'L' },
    { from: '3', to: '7', label: 'R' }
  ];
  const children = { '1': ['2', '3'], '2': ['4', '5'], '3': ['6', '7'], '4': [], '5': [], '6': [], '7': [] };

  const codeCpp = [
    `void ${order}(Node* u) {`,
    '  if (!u) return;',
    order === 'preorder' ? '  cout << u->val << " "; // Thăm Node' : '  ' + order + '(u->left);',
    order === 'inorder' ? '  cout << u->val << " "; // Thăm Node' : (order === 'preorder' ? '  preorder(u->left);' : '  postorder(u->right);'),
    order === 'postorder' ? '  cout << u->val << " "; // Thăm Node' : '  ' + order + '(u->right);',
    '}'
  ];
  const codePy = [
    `def ${order}(u):`,
    '  if not u: return',
    order === 'preorder' ? '  res.append(u.val)  # Thăm Node' : `  ${order}(u.left)`,
    order === 'inorder' ? '  res.append(u.val)  # Thăm Node' : (order === 'preorder' ? '  preorder(u.left)' : '  postorder(u.right)'),
    order === 'postorder' ? '  res.append(u.val)  # Thăm Node' : `  ${order}(u.right)`
  ];

  const steps = [], output = [];
  const visited = new Set(), done = new Set();

  function snap(title, desc, line, extra = {}) {
    steps.push({
      title: `Bước ${steps.length + 1}: ${title}`, desc, lineCpp: line, linePy: line,
      activeNode: extra.activeNode || null,
      visitedNodes: Array.from(visited), doneLeaves: Array.from(done),
      activeEdge: extra.activeEdge || null, returnArrow: extra.returnArrow || null,
      output: [...output],
      memory: { arrays: [{ name: 'output[]', values: [...output], activeIdx: output.length - 1 }], hint: labels[order] }
    });
  }

  function visit(u, parent) {
    visited.add(u);
    snap(`Đi tới nút ${u}`, `Gọi hàm <code>${order}(${u})</code>.`, 1, { activeNode: u, activeEdge: parent ? { from: parent, to: u } : null });
    const [L, R] = children[u] || [];

    if (order === 'preorder') {
      output.push(u); done.add(u);
      snap(`Thăm nút ${u}`, `Preorder thăm <strong>Node trước</strong> → Ghi nhận <code>${u}</code>.`, 3, { activeNode: u });
      if (L) { visit(L, u); snap(`Quay lại nút ${u}`, `Duyệt xong nhánh trái của <strong>${u}</strong>.`, 5, { activeNode: u, returnArrow: { from: L, to: u, label: 'return' } }); }
      if (R) { visit(R, u); snap(`Quay lại nút ${u}`, `Duyệt xong nhánh phải của <strong>${u}</strong>.`, 5, { activeNode: u, returnArrow: { from: R, to: u, label: 'return' } }); }
    } else if (order === 'inorder') {
      if (L) { visit(L, u); snap(`Quay lại nút ${u}`, `Duyệt xong nhánh trái của <strong>${u}</strong>.`, 4, { activeNode: u, returnArrow: { from: L, to: u, label: 'return' } }); }
      output.push(u); done.add(u);
      snap(`Thăm nút ${u}`, `Inorder thăm <strong>Node ở giữa</strong> → Ghi nhận <code>${u}</code>.`, 4, { activeNode: u });
      if (R) { visit(R, u); snap(`Quay lại nút ${u}`, `Duyệt xong nhánh phải của <strong>${u}</strong>.`, 5, { activeNode: u, returnArrow: { from: R, to: u, label: 'return' } }); }
    } else {
      if (L) { visit(L, u); snap(`Quay lại nút ${u}`, `Duyệt xong nhánh trái của <strong>${u}</strong>.`, 3, { activeNode: u, returnArrow: { from: L, to: u, label: 'return' } }); }
      if (R) { visit(R, u); snap(`Quay lại nút ${u}`, `Duyệt xong nhánh phải của <strong>${u}</strong>.`, 4, { activeNode: u, returnArrow: { from: R, to: u, label: 'return' } }); }
      output.push(u); done.add(u);
      snap(`Thăm nút ${u}`, `Postorder thăm <strong>Node sau cùng</strong> → Ghi nhận <code>${u}</code>.`, 5, { activeNode: u });
    }
  }

  visit('1', null);

  return {
    mode: 'tree',
    title: 'Duyệt Cây Nhị Phân',
    subtitle: `(${labels[order]})`,
    vizLabelLeft: 'Độ sâu cây <code>level</code>',
    vizLabelRight: `Thứ tự: <code>${labels[order]}</code>`,
    codeCpp, codePy,
    treeOptions: { leafAsPill: false, showBaseTag: false },
    tree: { nodes, edges, depthLabels: ['level 0 (Root)', 'level 1', 'level 2'], maxDepth: 2 },
    steps, output
  };
}

// ------------------------------------------------------------
// 6. QUY HOẠCH ĐỘNG — FIBONACCI MEMOIZATION
// ------------------------------------------------------------
function buildFibMemo(params) {
  const n = Math.max(2, Math.min(6, Number(params.n) || 5));
  const codeCpp = [
    'int fib(int k) {',
    '  if (k <= 1) return k;',
    '  if (dp[k] != -1) return dp[k]; // Tái sử dụng',
    '  dp[k] = fib(k-1) + fib(k-2);',
    '  return dp[k];',
    '}'
  ];
  const codePy = [
    'def fib(k):',
    '  if k <= 1: return k',
    '  if dp[k] != -1: return dp[k]  # Cache hit',
    '  dp[k] = fib(k-1) + fib(k-2)',
    '  return dp[k]'
  ];

  const dp = Array(n + 1).fill(-1);
  const nodes = [], edges = [], steps = [], output = [];
  const visited = new Set(), doneLeaves = new Set(), memoNodes = new Set();
  let seq = 0;

  function snap(title, desc, lc, lp, extra = {}) {
    steps.push({
      title: `Bước ${steps.length + 1}: ${title}`, desc, lineCpp: lc, linePy: lp,
      activeNode: extra.activeNode || null,
      visitedNodes: Array.from(visited),
      doneLeaves: Array.from(doneLeaves),
      memoNodes: Array.from(memoNodes),
      activeEdge: extra.activeEdge || null,
      returnArrow: extra.returnArrow || null,
      output: [...output],
      memory: {
        arrays: [{ name: 'dp[] (-1 = chưa tính)', values: dp.map(v => v === -1 ? '·' : v), activeIdx: extra.activeIdx ?? -1 }],
        hint: extra.hint || ''
      }
    });
  }

  function fib(k, depth, parentId) {
    const id = `f_${++seq}`;
    nodes.push({ id, label: `fib(${k})`, sublabel: dp[k] !== -1 ? `dp=${dp[k]}` : '', depth, isLeaf: k <= 1 });
    if (parentId) edges.push({ from: parentId, to: id, label: '' });
    visited.add(id);

    if (k <= 1) {
      dp[k] = k;
      doneLeaves.add(id);
      snap(`Trường hợp cơ sở fib(${k}) = ${k}`, `Chạm đáy đệ quy. Lưu <code>dp[${k}] = ${k}</code>.`, 2, 2, { activeNode: id, activeIdx: k });
      return { id, val: k };
    }

    if (dp[k] !== -1) {
      memoNodes.add(id);
      snap(`Cache Hit! dp[${k}] = ${dp[k]}`, `Giá trị <code>fib(${k})</code> đã được tính trước đó! Trả về ngay <strong>O(1)</strong> (không bung nhánh con).`, 3, 3, { activeNode: id, activeIdx: k, hint: 'Memo hit!' });
      return { id, val: dp[k] };
    }

    snap(`Tính fib(${k})`, `<code>dp[${k}]</code> chưa có, gọi đệ quy <code>fib(${k - 1}) + fib(${k - 2})</code>.`, 4, 4, { activeNode: id, activeIdx: k });
    const l = fib(k - 1, depth + 1, id);
    snap(`Quay về fib(${k}) (có nhánh trái = ${l.val})`, `Tiếp tục tính nhánh phải <code>fib(${k - 2})</code>.`, 4, 4, { activeNode: id, returnArrow: { from: l.id, to: id, label: `${l.val}` } });
    const r = fib(k - 2, depth + 1, id);
    dp[k] = l.val + r.val;
    doneLeaves.add(id);
    snap(`Lưu dp[${k}] = ${l.val} + ${r.val} = ${dp[k]}`, `Ghi nhớ kết quả vào bảng <code>dp[${k}]</code> và trả về cho node cha.`, 5, 5, { activeNode: id, activeIdx: k, returnArrow: { from: r.id, to: id, label: `${r.val}` } });
    return { id, val: dp[k] };
  }

  const res = fib(n, 0, null);
  output.push(`fib(${n}) = ${res.val}`);
  const maxDepth = nodes.reduce((m, x) => Math.max(m, x.depth), 0);
  return {
    mode: 'tree',
    title: 'Quy Hoạch Động: Fibonacci Memoization',
    subtitle: `(N = ${n}, Kết quả = ${res.val})`,
    vizLabelLeft: 'Cây đệ quy có nhớ (Tím = Memo Hit)',
    vizLabelRight: 'Giảm từ <code>O(2^N)</code> xuống <code>O(N)</code>',
    codeCpp, codePy,
    treeOptions: { leafAsPill: false, showBaseTag: false },
    tree: { nodes, edges, depthLabels: Array.from({ length: maxDepth + 1 }, (_, i) => `tầng ${i}`), maxDepth },
    steps, output
  };
}

// ------------------------------------------------------------
// 7. QUY HOẠCH ĐỘNG — CÁI TÚI 0/1 (KNAPSACK)
// ------------------------------------------------------------
function buildKnapsack(params) {
  const W = Math.max(3, Math.min(8, Number(params.cap) || 6));
  const wt = [0, 2, 3, 4];
  const val = [0, 3, 4, 5];
  const N = 3;

  const codeCpp = [
    'for (int i = 1; i <= n; i++) {',
    '  for (int w = 0; w <= W; w++) {',
    '    dp[i][w] = dp[i-1][w]; // Không chọn',
    '    if (w >= wt[i])',
    '      dp[i][w] = max(dp[i][w],',
    '        dp[i-1][w - wt[i]] + val[i]);',
    '  }',
    '}'
  ];
  const codePy = [
    'for i in range(1, n + 1):',
    '  for w in range(W + 1):',
    '    dp[i][w] = dp[i-1][w]  # Không chọn',
    '    if w >= wt[i]:',
    '      dp[i][w] = max(dp[i][w],',
    '        dp[i-1][w - wt[i]] + val[i])'
  ];

  const dp = Array.from({ length: N + 1 }, (_, r) => Array.from({ length: W + 1 }, () => (r === 0 ? 0 : null)));
  const filled = [];
  for (let w = 0; w <= W; w++) filled.push([0, w]);
  const steps = [];

  const nodes = [];
  const edges = [];
  for (let i = 0; i <= N; i++) {
    nodes.push({ id: `k_${i}`, label: i === 0 ? 'i=0' : `Vật ${i}`, sublabel: i === 0 ? 'dp=0' : `w=${wt[i]},v=${val[i]}`, depth: i, isLeaf: i === N });
    if (i > 0) edges.push({ from: `k_${i - 1}`, to: `k_${i}`, label: `w=${wt[i]},v=${val[i]}` });
  }

  for (let i = 1; i <= N; i++) {
    for (let w = 0; w <= W; w++) {
      const skip = dp[i - 1][w];
      const refs = [[i - 1, w]];
      let take = -1;
      if (w >= wt[i]) {
        take = dp[i - 1][w - wt[i]] + val[i];
        refs.push([i - 1, w - wt[i]]);
      }
      const best = Math.max(skip, take);
      dp[i][w] = best;
      filled.push([i, w]);
      steps.push({
        title: `Bước ${steps.length + 1}: Tính dp[${i}][${w}] = ${best}`,
        desc: take >= 0
          ? `Vật ${i} (w=${wt[i]}, v=${val[i]}): max(không chọn=<code>${skip}</code>, chọn=<code>${dp[i-1][w-wt[i]]}+${val[i]}=${take}</code>) = <strong>${best}</strong>.`
          : `Không đủ sức chứa (${w} &lt; ${wt[i]}), giữ nguyên <code>dp[${i-1}][${w}] = ${skip}</code>.`,
        lineCpp: take >= 0 ? 6 : 3,
        linePy: take >= 0 ? 6 : 3,
        activeNode: `k_${i}`,
        visitedNodes: Array.from({ length: i + 1 }, (_, x) => `k_${x}`),
        doneLeaves: i === N && w === W ? [`k_${N}`] : [],
        output: i === N && w === W ? [`Max Value = ${best}`] : [],
        dpTable: {
          rowHeaders: Array.from({ length: N + 1 }, (_, r) => r === 0 ? 'i=0' : `i=${r} (${wt[r]},${val[r]})`),
          colHeaders: Array.from({ length: W + 1 }, (_, c) => `w=${c}`),
          values: dp.map(row => [...row]),
          activeCell: [i, w],
          refCells: refs,
          filledCells: [...filled]
        },
        memory: {
          arrays: [
            { name: 'Trọng lượng wt[]', values: wt },
            { name: 'Giá trị val[]', values: val }
          ],
          hint: `dp[${i}][${w}] = ${best}`
        }
      });
    }
  }

  return {
    mode: 'tree',
    title: 'Quy Hoạch Động: Cái Túi 0/1',
    subtitle: `(3 vật, W = ${W})`,
    vizLabelLeft: 'Chuyển trạng thái giữa các tầng vật <code>i</code>',
    vizLabelRight: 'Vàng = ô tham chiếu, Xanh dương = ô đang tính',
    codeCpp, codePy,
    treeOptions: { leafAsPill: false, showBaseTag: false, ySpacing: 64 },
    tree: { nodes, edges, depthLabels: ['i=0', 'i=1', 'i=2', 'i=3'], maxDepth: 3 },
    steps,
    output: [`Max Value = ${dp[N][W]}`]
  };
}

// ------------------------------------------------------------
// 8. ĐỒ THỊ — DFS / BFS SONG SONG CÂY DUYỆT
// ------------------------------------------------------------
function buildGraphTraversal(type, params) {
  const start = Math.max(1, Math.min(6, Number(params.start) || 1));
  const graphNodes = [
    { id: '1', label: '1', x: 225, y: 80 },
    { id: '2', label: '2', x: 115, y: 175 },
    { id: '3', label: '3', x: 335, y: 175 },
    { id: '4', label: '4', x: 80, y: 315 },
    { id: '5', label: '5', x: 225, y: 285 },
    { id: '6', label: '6', x: 365, y: 315 }
  ];
  const graphEdges = [
    { from: '1', to: '2' },
    { from: '1', to: '3' },
    { from: '2', to: '4' },
    { from: '2', to: '5' },
    { from: '3', to: '5' },
    { from: '3', to: '6' },
    { from: '5', to: '6' }
  ];
  const adj = { 1: [2, 3], 2: [1, 4, 5], 3: [1, 5, 6], 4: [2], 5: [2, 3, 6], 6: [3, 5] };

  const codeCpp = type === 'dfs' ? [
    'void dfs(int u) {',
    '  visited[u] = 1;',
    '  cout << u << " ";',
    '  for (int v : adj[u]) {',
    '    if (!visited[v]) dfs(v);',
    '  }',
    '}'
  ] : [
    'void bfs(int s) {',
    '  queue<int> q; q.push(s);',
    '  visited[s] = 1;',
    '  while (!q.empty()) {',
    '    int u = q.front(); q.pop();',
    '    cout << u << " ";',
    '    for (int v : adj[u]) if (!visited[v]) {',
    '      visited[v] = 1; q.push(v);',
    '    }',
    '  }',
    '}'
  ];
  const codePy = type === 'dfs' ? [
    'def dfs(u):',
    '  visited[u] = True',
    '  order.append(u)',
    '  for v in adj[u]:',
    '    if not visited[v]: dfs(v)'
  ] : [
    'def bfs(s):',
    '  q = deque([s]); visited[s] = True',
    '  while q:',
    '    u = q.popleft(); order.append(u)',
    '    for v in adj[u]:',
    '      if not visited[v]:',
    '        visited[v] = True; q.append(v)'
  ];

  const visitedArr = Array(7).fill(0);
  const visitedSet = new Set();
  const doneSet = new Set();
  const treeNodes = [];
  const treeEdges = [];
  const steps = [];
  const output = [];

  if (type === 'dfs') {
    function dfs(u, parent, depth) {
      const su = String(u);
      visitedArr[u] = 1;
      visitedSet.add(su);
      output.push(su);
      treeNodes.push({ id: su, label: su, depth });
      if (parent !== null) treeEdges.push({ from: String(parent), to: su });

      steps.push({
        title: `Bước ${steps.length + 1}: Thăm đỉnh ${u}`,
        desc: `Đánh dấu <code>visited[${u}] = 1</code>, thêm vào thứ tự duyệt DFS.`,
        lineCpp: 3, linePy: 3,
        activeNode: su,
        visitedNodes: Array.from(visitedSet),
        visibleTreeNodes: Array.from(visitedSet),
        doneLeaves: Array.from(doneSet),
        activeEdge: parent ? { from: String(parent), to: su } : null,
        output: [...output],
        memory: { arrays: [{ name: 'visited[1..6]', values: visitedArr.slice(1), activeIdx: u - 1 }], hint: `dfs(${u})` }
      });

      for (const v of adj[u]) {
        if (!visitedArr[v]) {
          dfs(v, u, depth + 1);
          steps.push({
            title: `Bước ${steps.length + 1}: Quay lui về đỉnh ${u}`,
            desc: `Đã duyệt xong nhánh <code>${v}</code>, quay lại xét kề tiếp theo của <strong>${u}</strong>.`,
            lineCpp: 5, linePy: 5,
            activeNode: su,
            visitedNodes: Array.from(visitedSet),
            visibleTreeNodes: Array.from(visitedSet),
            doneLeaves: Array.from(doneSet),
            returnArrow: { from: String(v), to: su },
            output: [...output],
            memory: { arrays: [{ name: 'visited[1..6]', values: visitedArr.slice(1) }], hint: `return → ${u}` }
          });
        }
      }
      doneSet.add(su);
    }
    dfs(start, null, 0);
  } else {
    const q = [start];
    visitedArr[start] = 1;
    visitedSet.add(String(start));
    treeNodes.push({ id: String(start), label: String(start), depth: 0 });
    steps.push({
      title: `Bước ${steps.length + 1}: Đưa đỉnh ${start} vào Queue`,
      desc: `Khởi tạo BFS từ đỉnh <strong>${start}</strong>, đánh dấu đã thăm.`,
      lineCpp: 2, linePy: 2,
      activeNode: String(start),
      visitedNodes: Array.from(visitedSet),
      visibleTreeNodes: Array.from(visitedSet),
      doneLeaves: [],
      output: [...output],
      memory: { arrays: [{ name: 'queue q', values: [...q] }, { name: 'visited[1..6]', values: visitedArr.slice(1) }], hint: `push(${start})` }
    });

    while (q.length) {
      const u = q.shift();
      const su = String(u);
      output.push(su);
      doneSet.add(su);
      steps.push({
        title: `Bước ${steps.length + 1}: Pop ${u} khỏi Queue`,
        desc: `Lấy đỉnh <strong>${u}</strong> ở đầu hàng đợi để duyệt các đỉnh kề.`,
        lineCpp: 5, linePy: 4,
        activeNode: su,
        visitedNodes: Array.from(visitedSet),
        visibleTreeNodes: Array.from(visitedSet),
        doneLeaves: Array.from(doneSet),
        output: [...output],
        memory: { arrays: [{ name: 'queue q', values: [...q] }, { name: 'visited[1..6]', values: visitedArr.slice(1) }], hint: `pop → ${u}` }
      });

      for (const v of adj[u]) {
        if (!visitedArr[v]) {
          visitedArr[v] = 1;
          visitedSet.add(String(v));
          q.push(v);
          treeNodes.push({ id: String(v), label: String(v), depth: (treeNodes.find(x => x.id === su)?.depth || 0) + 1 });
          treeEdges.push({ from: su, to: String(v) });
          steps.push({
            title: `Bước ${steps.length + 1}: Thêm đỉnh kề ${v} vào Queue`,
            desc: `Đỉnh <strong>${v}</strong> chưa thăm, đánh dấu và đẩy vào cuối hàng đợi.`,
            lineCpp: 8, linePy: 7,
            activeNode: String(v),
            visitedNodes: Array.from(visitedSet),
            visibleTreeNodes: Array.from(visitedSet),
            doneLeaves: Array.from(doneSet),
            activeEdge: { from: su, to: String(v) },
            output: [...output],
            memory: { arrays: [{ name: 'queue q', values: [...q], activeIdx: q.length - 1 }, { name: 'visited[1..6]', values: visitedArr.slice(1), activeIdx: v - 1 }], hint: `push(${v})` }
          });
        }
      }
    }
  }

  return {
    mode: 'graph_tree',
    title: type === 'dfs' ? 'Đồ Thị: DFS (Duyệt Chiều Sâu)' : 'Đồ Thị: BFS (Duyệt Chiều Rộng)',
    subtitle: `(Bắt đầu từ đỉnh ${start})`,
    vizLabelLeft: 'Trái: Đồ thị gốc — Phải: Cây khung duyệt',
    vizLabelRight: type === 'dfs' ? 'Cấu trúc: <code>Đệ quy / Stack</code>' : 'Cấu trúc: <code>Hàng đợi (Queue)</code>',
    codeCpp, codePy,
    graphData: { graphNodes, graphEdges, treeNodes, treeEdges, treeTitle: type === 'dfs' ? 'CÂY DUYỆT DFS' : 'CÂY DUYỆT BFS' },
    steps, output
  };
}

// ------------------------------------------------------------
// 9. STARTER C++ TEMPLATES FOR CUSTOM CODE MODE
// ------------------------------------------------------------
export const CPP_TEMPLATES = {
  comb: {
    stdin: '4 3',
    code: `#include <iostream>
using namespace std;

int n, k, a[10];

void dfs(int i) {
  if (i == k + 1) {
    for (int j = 1; j <= k; j++) cout << a[j];
    cout << endl;
    return;
  }
  for (int j = a[i - 1] + 1; j <= n - k + i; j++) {
    a[i] = j;
    dfs(i + 1);
  }
}

int main() {
  cin >> n >> k;
  dfs(1);
  return 0;
}`
  },
  perm: {
    stdin: '3',
    code: `#include <iostream>
using namespace std;

int n, a[10], used[10];

void Try(int i) {
  if (i == n + 1) {
    for (int j = 1; j <= n; j++) cout << a[j];
    cout << endl;
    return;
  }
  for (int j = 1; j <= n; j++) {
    if (!used[j]) {
      used[j] = 1;
      a[i] = j;
      Try(i + 1);
      used[j] = 0;
    }
  }
}

int main() {
  cin >> n;
  Try(1);
  return 0;
}`
  },
  subset: {
    stdin: '4 5\n1 2 3 4',
    code: `#include <iostream>
using namespace std;

int n, S, w[10], pick[10];

void Try(int i, int sum) {
  if (sum == S) {
    for (int j = 0; j < i; j++) {
      if (pick[j]) cout << w[j] << " ";
    }
    cout << endl;
    return;
  }
  if (i == n || sum > S) return;
  pick[i] = 1;
  Try(i + 1, sum + w[i]);
  pick[i] = 0;
  Try(i + 1, sum);
}

int main() {
  cin >> n >> S;
  for (int i = 0; i < n; i++) cin >> w[i];
  Try(0, 0);
  return 0;
}`
  },
  fib_memo: {
    stdin: '5',
    code: `#include <iostream>
using namespace std;

int n, dp[15];

int fib(int k) {
  if (k <= 1) return k;
  if (dp[k] != 0) return dp[k];
  dp[k] = fib(k - 1) + fib(k - 2);
  return dp[k];
}

int main() {
  cin >> n;
  cout << fib(n) << endl;
  return 0;
}`
  },
  stack_paren: {
    stdin: '',
    code: `#include <iostream>
#include <stack>
using namespace std;

stack<int> st;

int main() {
  st.push(10);
  st.push(20);
  st.push(30);
  cout << st.top() << endl;
  st.pop();
  cout << st.top() << endl;
  st.pop();
  return 0;
}`
  },
  dfs_graph: {
    stdin: '4',
    code: `#include <iostream>
using namespace std;

int n = 4;
int vis[10];
int g[5][5] = {
  {0,0,0,0,0},
  {0,0,1,1,0},
  {0,1,0,0,1},
  {0,1,0,0,1},
  {0,0,1,1,0}
};

void dfs(int u) {
  vis[u] = 1;
  cout << u << endl;
  for (int v = 1; v <= n; v++) {
    if (g[u][v] && !vis[v]) dfs(v);
  }
}

int main() {
  cin >> n;
  dfs(1);
  return 0;
}`
  }
};
