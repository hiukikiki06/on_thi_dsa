// Client-side C++ DSA Interpreter & Step-by-Step Recursion Tree Tracer
// Supports common competitive programming / PTIT / VNOI C++ subsets right in the browser (GitHub Pages friendly).

const MAX_STEPS = 420;
const MAX_DEPTH = 14;
const MAX_LOOP_ITERS = 500;

class ReturnSignal {
  constructor(value) { this.value = value; }
}
class BreakSignal {}
class ContinueSignal {}

function stripCommentsAndDirectives(src) {
  const lines = src.split('\n');
  const defines = new Map();
  let inBlock = false;
  const cleaned = lines.map(line => {
    let out = '';
    let i = 0;
    let inStr = false;
    let strChar = '';
    while (i < line.length) {
      if (inBlock) {
        if (line[i] === '*' && line[i + 1] === '/') {
          inBlock = false;
          i += 2;
        } else {
          i++;
        }
        continue;
      }
      if (inStr) {
        if (line[i] === '\\' && i + 1 < line.length) {
          out += line[i] + line[i + 1];
          i += 2;
        } else {
          if (line[i] === strChar) inStr = false;
          out += line[i++];
        }
        continue;
      }
      if (line[i] === '"' || line[i] === "'") {
        inStr = true;
        strChar = line[i];
        out += line[i++];
        continue;
      }
      if (line[i] === '/' && line[i + 1] === '/') break;
      if (line[i] === '/' && line[i + 1] === '*') {
        inBlock = true;
        i += 2;
        continue;
      }
      out += line[i++];
    }

    const trimmed = out.trim();
    if (trimmed.startsWith('#define')) {
      const m = trimmed.match(/^#define\s+([A-Za-z_]\w*)\s+(.+)$/);
      if (m) defines.set(m[1], m[2].trim());
      return '';
    }
    if (trimmed.startsWith('#')) return '';
    if (trimmed.startsWith('using ')) return '';
    if (trimmed.startsWith('typedef ')) return '';
    return out;
  });

  // Apply simple #define substitutions
  return cleaned.map(l => {
    let res = l;
    for (const [k, v] of defines.entries()) {
      res = res.replace(new RegExp(`\\b${k}\\b`, 'g'), v);
    }
    return res;
  }).join('\n');
}

function tokenize(code) {
  const tokens = [];
  let i = 0;
  let line = 1;
  const twoChar = new Set(['==', '!=', '<=', '>=', '&&', '||', '++', '--', '+=', '-=', '*=', '/=', '%=', '<<', '>>', '::', '->']);
  const singleChar = new Set(['{', '}', '(', ')', '[', ']', ';', ',', '.', ':', '?', '=', '+', '-', '*', '/', '%', '<', '>', '!', '&', '|']);

  while (i < code.length) {
    const ch = code[i];
    if (ch === '\n') { line++; i++; continue; }
    if (/\s/.test(ch)) { i++; continue; }

    // String or char literal
    if (ch === '"' || ch === "'") {
      const q = ch;
      let val = '';
      i++;
      while (i < code.length && code[i] !== q) {
        if (code[i] === '\\' && i + 1 < code.length) {
          const esc = code[i + 1];
          if (esc === 'n') val += '\n';
          else if (esc === 't') val += '\t';
          else val += esc;
          i += 2;
        } else {
          val += code[i++];
        }
      }
      i++; // closing quote
      tokens.push({ type: q === '"' ? 'STRING' : 'CHAR', value: val, line });
      continue;
    }

    // Number
    if (/[0-9]/.test(ch)) {
      let num = '';
      while (i < code.length && /[0-9.]/.test(code[i])) num += code[i++];
      if (i < code.length && (code[i] === 'L' || code[i] === 'l' || code[i] === 'U' || code[i] === 'u')) {
        while (i < code.length && /[LlUu]/.test(code[i])) i++;
      }
      tokens.push({ type: 'NUMBER', value: Number(num), line });
      continue;
    }

    // Identifier / keyword
    if (/[A-Za-z_]/.test(ch)) {
      let id = '';
      while (i < code.length && /[A-Za-z0-9_]/.test(code[i])) id += code[i++];
      tokens.push({ type: 'IDENT', value: id, line });
      continue;
    }

    // Two-char operator
    const pair = code.slice(i, i + 2);
    if (twoChar.has(pair)) {
      tokens.push({ type: 'OP', value: pair, line });
      i += 2;
      continue;
    }

    // Single-char symbol
    if (singleChar.has(ch)) {
      tokens.push({ type: 'OP', value: ch, line });
      i++;
      continue;
    }

    i++; // skip unknown
  }
  return tokens;
}

const TYPE_STARTS = new Set(['int', 'long', 'short', 'bool', 'char', 'string', 'double', 'float', 'void', 'const', 'unsigned', 'auto', 'vector', 'stack', 'queue', 'map', 'unordered_map', 'set', 'multiset', 'unordered_set', 'pair', 'stringstream', 'istringstream', 'll', 'std']);
const KEYWORDS = new Set(['if', 'else', 'for', 'while', 'return', 'break', 'continue', 'true', 'false', 'NULL', 'nullptr', 'struct', 'new', 'this']);

class Parser {
  constructor(tokens) {
    this.tokens = tokens;
    this.pos = 0;
    this.structNames = new Set();
  }
  peek(off = 0) { return this.tokens[this.pos + off] || null; }
  next() { return this.tokens[this.pos++] || null; }
  is(val, off = 0) {
    const t = this.peek(off);
    return t && t.type !== 'STRING' && t.type !== 'CHAR' && t.value === val;
  }
  expect(val) {
    const t = this.next();
    if (!t || t.type === 'STRING' || t.type === 'CHAR' || t.value !== val) {
      throw new Error(`Lỗi cú pháp gần dòng ${t ? t.line : 'cuối'}: cần '${val}' nhưng gặp '${t ? t.value : 'EOF'}'.`);
    }
    return t;
  }
  match(val) {
    if (this.is(val)) { this.pos++; return true; }
    return false;
  }

  isTypeStart(off = 0) {
    const t = this.peek(off);
    if (!t || t.type !== 'IDENT') return false;
    return TYPE_STARTS.has(t.value) || this.structNames.has(t.value);
  }

  parseType() {
    let base = '';
    while (this.peek() && (this.is('const') || this.is('unsigned') || this.is('static'))) {
      this.next();
    }
    if (this.is('std') && this.is('::', 1)) {
      this.next(); this.next();
    }
    const t = this.next();
    if (!t) throw new Error('Thiếu kiểu dữ liệu.');
    base = t.value;
    if (base === 'long' && this.is('long')) { this.next(); base = 'long long'; }
    if (base === 'vector' || base === 'stack' || base === 'queue' || base === 'map' || base === 'unordered_map' || base === 'set' || base === 'multiset' || base === 'unordered_set' || base === 'pair') {
      if (this.match('<')) {
        let depth = 1;
        let inner = '';
        while (depth > 0 && this.peek()) {
          const x = this.next();
          if (x.value === '<') { depth++; inner += '<'; }
          else if (x.value === '>') { depth--; if (depth > 0) inner += '>'; }
          else if (x.value === '>>') {
            depth -= 2;
            if (depth > 0) inner += '>>';
            else if (depth === 0) { /* closed both */ }
            else {
              // rare: extra '>' stays logically handled
              depth = 0;
            }
          } else {
            inner += x.value;
          }
        }
        let isPtr = false;
        let isRef = false;
        while (this.match('*') || this.match('&')) {
          if (this.tokens[this.pos - 1].value === '*') isPtr = true;
          else isRef = true;
        }
        return { kind: base, inner, isPtr, isRef };
      }
    }
    let isPtr = false;
    while (this.match('*')) isPtr = true;
    const isRef = this.match('&');
    return { kind: 'scalar', base, isPtr, isRef };
  }

  parseProgram() {
    const structs = [];
    const globals = [];
    const functions = [];
    while (this.peek()) {
      if (this.is(';')) { this.next(); continue; }
      if (this.is('struct')) {
        structs.push(this.parseStruct());
        continue;
      }
      const savePos = this.pos;
      if (this.isTypeStart()) {
        const type = this.parseType();
        while (this.match('*') || this.match('&')) {}
        const nameTok = this.peek();
        if (nameTok && nameTok.type === 'IDENT' && this.is('(', 1)) {
          const fn = this.parseFunction(type);
          functions.push(fn);
          continue;
        }
        this.pos = savePos;
        globals.push(this.parseVarDecl());
      } else {
        throw new Error(`Không hiểu khai báo ở dòng ${this.peek().line}: '${this.peek().value}'`);
      }
    }
    return { structs, globals, functions };
  }

  parseStruct() {
    const startTok = this.next(); // consume 'struct'
    const nameTok = this.next();
    if (!nameTok || nameTok.type !== 'IDENT') {
      throw new Error(`Thiếu tên struct ở dòng ${startTok.line}.`);
    }
    const name = nameTok.value;
    this.structNames.add(name);
    this.expect('{');

    const fields = [];
    const ctors = [];
    const methods = [];

    while (!this.is('}') && this.peek()) {
      if (this.is(';')) { this.next(); continue; }
      if ((this.is('public') || this.is('private') || this.is('protected')) && this.is(':', 1)) {
        this.next(); this.next(); continue;
      }
      // Constructor: Name(...) { ... }
      if (this.is(name) && this.is('(', 1)) {
        this.next();
        this.expect('(');
        const params = [];
        while (!this.is(')') && this.peek()) {
          const pType = this.parseType();
          while (this.match('*') || this.match('&')) {}
          const pName = this.next();
          params.push({ type: pType, name: pName.value });
          this.match(',');
        }
        this.expect(')');
        // Skip optional initializer list : a(a), b(b)
        if (this.match(':')) {
          while (!this.is('{') && this.peek()) this.next();
        }
        const body = this.parseBlock();
        ctors.push({ params, body, line: nameTok.line });
        continue;
      }
      // Member method or field
      const savePos = this.pos;
      if (this.isTypeStart()) {
        const mType = this.parseType();
        while (this.match('*') || this.match('&')) {}
        const mName = this.peek();
        if (mName && mName.type === 'IDENT' && this.is('(', 1)) {
          methods.push(this.parseFunction(mType));
          continue;
        }
        this.pos = savePos;
        const decl = this.parseVarDecl();
        fields.push(decl);
      } else {
        this.next();
      }
    }
    this.expect('}');
    this.match(';');
    return { name, fields, ctors, methods, line: startTok.line };
  }

  parseFunction(retType) {
    const nameTok = this.next();
    this.expect('(');
    const params = [];
    while (!this.is(')') && this.peek()) {
      const pType = this.parseType();
      while (this.match('*') || this.match('&')) {}
      const pName = this.next();
      params.push({ type: pType, name: pName.value, isRef: !!pType.isRef });
      this.match(',');
    }
    this.expect(')');
    const body = this.parseBlock();
    return { name: nameTok.value, retType, params, body, line: nameTok.line };
  }

  parseBlock() {
    const line = this.peek()?.line || 1;
    this.expect('{');
    const stmts = [];
    while (!this.is('}') && this.peek()) {
      stmts.push(this.parseStmt());
    }
    this.expect('}');
    return { kind: 'block', stmts, line };
  }

  parseVarDecl(consumeSemi = true) {
    const line = this.peek()?.line || 1;
    const type = this.parseType();
    const decls = [];
    do {
      let declIsPtr = type.isPtr || false;
      while (this.match('*')) declIsPtr = true;
      this.match('&');
      const nameTok = this.next();
      if (!nameTok || nameTok.type !== 'IDENT') {
        throw new Error(`Thiếu tên biến ở dòng ${line}.`);
      }
      const dims = [];
      while (this.match('[')) {
        if (this.is(']')) {
          dims.push(null);
        } else {
          dims.push(this.parseExpr());
        }
        this.expect(']');
      }
      let init = null;
      let ctorArgs = null;
      if (this.match('=')) {
        if (this.is('{')) {
          init = this.parseInitList();
        } else {
          init = this.parseExpr();
        }
      } else if (this.match('(')) {
        ctorArgs = [];
        while (!this.is(')') && this.peek()) {
          ctorArgs.push(this.parseExpr());
          this.match(',');
        }
        this.expect(')');
      }
      decls.push({ name: nameTok.value, dims, init, ctorArgs, isPtr: declIsPtr, line: nameTok.line });
    } while (this.match(','));
    if (consumeSemi) this.expect(';');
    return { kind: 'vardecl', type, decls, line };
  }

  parseInitList() {
    this.expect('{');
    const items = [];
    while (!this.is('}') && this.peek()) {
      if (this.is('{')) items.push(this.parseInitList());
      else items.push(this.parseExpr());
      this.match(',');
    }
    this.expect('}');
    return { kind: 'initlist', items };
  }

  parseStmt() {
    const t = this.peek();
    if (!t) return { kind: 'empty', line: 1 };
    if (this.is(';')) { this.next(); return { kind: 'empty', line: t.line }; }
    if (this.is('{')) return this.parseBlock();

    if (this.is('if')) {
      this.next();
      this.expect('(');
      const cond = this.parseExpr();
      this.expect(')');
      const thenStmt = this.parseStmt();
      let elseStmt = null;
      if (this.match('else')) elseStmt = this.parseStmt();
      return { kind: 'if', cond, thenStmt, elseStmt, line: t.line };
    }

    if (this.is('for')) {
      this.next();
      this.expect('(');
      // Detect range-based for: for (Type var : container)
      const saveFor = this.pos;
      if (this.isTypeStart()) {
        const varType = this.parseType();
        let varIsRef = varType.isRef || false;
        while (this.match('*') || this.match('&')) {
          if (this.tokens[this.pos - 1].value === '&') varIsRef = true;
        }
        const varTok = this.peek();
        if (varTok && varTok.type === 'IDENT' && this.is(':', 1)) {
          this.next(); // var name
          this.next(); // ':'
          const iterable = this.parseExpr();
          this.expect(')');
          const body = this.parseStmt();
          return { kind: 'for_range', varType, varName: varTok.value, varIsRef, iterable, body, line: t.line };
        }
        this.pos = saveFor;
      }
      let init = null;
      if (!this.is(';')) {
        if (this.isTypeStart()) init = this.parseVarDecl(false);
        else init = this.parseExpr();
      }
      this.expect(';');
      const cond = this.is(';') ? null : this.parseExpr();
      this.expect(';');
      const update = this.is(')') ? null : this.parseExpr();
      this.expect(')');
      const body = this.parseStmt();
      return { kind: 'for', init, cond, update, body, line: t.line };
    }

    if (this.is('do')) {
      this.next();
      const body = this.parseStmt();
      this.expect('while');
      this.expect('(');
      const cond = this.parseExpr();
      this.expect(')');
      this.match(';');
      return { kind: 'do_while', body, cond, line: t.line };
    }

    if (this.is('while')) {
      this.next();
      this.expect('(');
      const cond = this.parseExpr();
      this.expect(')');
      const body = this.parseStmt();
      return { kind: 'while', cond, body, line: t.line };
    }

    if (this.is('return')) {
      this.next();
      const expr = this.is(';') ? null : this.parseExpr();
      this.expect(';');
      return { kind: 'return', expr, line: t.line };
    }

    if (this.is('break')) { this.next(); this.expect(';'); return { kind: 'break', line: t.line }; }
    if (this.is('continue')) { this.next(); this.expect(';'); return { kind: 'continue', line: t.line }; }

    if ((this.is('cin') && this.is('>>', 1)) || (this.is('std') && this.is('::', 1) && this.is('cin', 2) && this.is('>>', 3))) {
      if (this.is('std')) { this.next(); this.next(); }
      this.next();
      const targets = [];
      while (this.match('>>')) targets.push(this.parseAdd());
      this.expect(';');
      return { kind: 'cin', targets, line: t.line };
    }

    if (this.is('cout') || (this.is('std') && this.is('::', 1) && this.is('cout', 2))) {
      if (this.is('std')) { this.next(); this.next(); }
      this.next();
      const parts = [];
      while (this.match('<<')) parts.push(this.parseShiftArg());
      this.expect(';');
      return { kind: 'cout', parts, line: t.line };
    }

    if (this.isTypeStart()) {
      return this.parseVarDecl();
    }

    const expr = this.parseExpr();
    this.expect(';');
    return { kind: 'expr', expr, line: t.line };
  }

  parseShiftArg() {
    // Allow arithmetic/comparisons inside cout << (...) without stealing <<
    return this.parseTernary();
  }

  parseExpr() {
    let left = this.parseAssign();
    return left;
  }

  parseAssign() {
    const left = this.parseTernary();
    const t = this.peek();
    if (t && t.type === 'OP' && ['=', '+=', '-=', '*=', '/=', '%='].includes(t.value)) {
      const op = this.next().value;
      const right = this.parseAssign();
      return { kind: 'assign', op, left, right, line: t.line };
    }
    return left;
  }

  parseTernary() {
    const cond = this.parseOr();
    if (this.match('?')) {
      const a = this.parseExpr();
      this.expect(':');
      const b = this.parseTernary();
      return { kind: 'ternary', cond, a, b };
    }
    return cond;
  }

  parseOr() {
    let left = this.parseAnd();
    while (this.match('||')) left = { kind: 'bin', op: '||', left, right: this.parseAnd() };
    if (this.match('>>')) {
      const target = this.parseAdd();
      return { kind: 'stream_in', stream: left, target };
    }
    return left;
  }

  parseAnd() {
    let left = this.parseEq();
    while (this.match('&&')) left = { kind: 'bin', op: '&&', left, right: this.parseEq() };
    return left;
  }

  parseEq() {
    let left = this.parseRel();
    while (this.is('==') || this.is('!=')) {
      const op = this.next().value;
      left = { kind: 'bin', op, left, right: this.parseRel() };
    }
    return left;
  }

  parseRel() {
    let left = this.parseAdd();
    while (this.is('<') || this.is('<=') || this.is('>') || this.is('>=')) {
      const op = this.next().value;
      left = { kind: 'bin', op, left, right: this.parseAdd() };
    }
    return left;
  }

  parseAdd() {
    let left = this.parseMul();
    while (this.is('+') || this.is('-')) {
      const op = this.next().value;
      left = { kind: 'bin', op, left, right: this.parseMul() };
    }
    return left;
  }

  parseMul() {
    let left = this.parseUnary();
    while (this.is('*') || this.is('/') || this.is('%')) {
      const op = this.next().value;
      left = { kind: 'bin', op, left, right: this.parseUnary() };
    }
    return left;
  }

  parseUnary() {
    const t = this.peek();
    if (t && t.type === 'OP' && ['!', '-', '+', '++', '--'].includes(t.value)) {
      const op = this.next().value;
      return { kind: 'unary', op, expr: this.parseUnary(), line: t.line };
    }
    return this.parsePostfix();
  }

  parsePostfix() {
    let expr = this.parsePrimary();
    while (this.peek()) {
      if (this.match('[')) {
        const idx = this.parseExpr();
        this.expect(']');
        expr = { kind: 'index', target: expr, index: idx };
      } else if (this.match('.') || this.match('->')) {
        const mem = this.next();
        if (this.match('(')) {
          const args = [];
          while (!this.is(')') && this.peek()) {
            args.push(this.parseExpr());
            this.match(',');
          }
          this.expect(')');
          expr = { kind: 'method', target: expr, method: mem.value, args, line: mem.line };
        } else {
          expr = { kind: 'member', target: expr, member: mem.value };
        }
      } else if (this.is('++') || this.is('--')) {
        const op = this.next().value;
        expr = { kind: 'postfix', op, target: expr };
      } else {
        break;
      }
    }
    return expr;
  }

  parsePrimary() {
    const t = this.peek();
    if (!t) throw new Error('Biểu thức kết thúc đột ngột.');

    if (this.match('(')) {
      // ignore simple C-style cast like (int)x
      if (this.isTypeStart() && this.is(')', 1)) {
        this.next();
        this.expect(')');
        return this.parseUnary();
      }
      const expr = this.parseExpr();
      this.expect(')');
      return expr;
    }

    if (t.type === 'NUMBER') { this.next(); return { kind: 'lit', value: t.value }; }
    if (t.type === 'STRING') { this.next(); return { kind: 'lit', value: t.value, isStr: true }; }
    if (t.type === 'CHAR') { this.next(); return { kind: 'lit', value: t.value, isChar: true }; }
    if (t.type === 'IDENT') {
      this.next();
      if (t.value === 'true') return { kind: 'lit', value: 1 };
      if (t.value === 'false') return { kind: 'lit', value: 0 };
      if (t.value === 'NULL' || t.value === 'nullptr') return { kind: 'lit', value: null };
      if (t.value === 'endl') return { kind: 'lit', value: '\n', isStr: true };
      if (t.value === 'new') {
        const typeTok = this.next();
        const args = [];
        if (this.match('(')) {
          while (!this.is(')') && this.peek()) {
            args.push(this.parseExpr());
            this.match(',');
          }
          this.expect(')');
        }
        return { kind: 'new', typeName: typeTok.value, args, line: t.line };
      }
      if ((t.value === 'std' || t.value === 'ios' || t.value === 'ios_base') && this.match('::')) {
        const sub = this.next();
        if (sub.value === 'endl') return { kind: 'lit', value: '\n', isStr: true };
        if (this.match('(')) {
          const args = [];
          while (!this.is(')') && this.peek()) { args.push(this.parseExpr()); this.match(','); }
          this.expect(')');
          return { kind: 'call', name: sub.value, args, line: sub.line };
        }
        return { kind: 'var', name: sub.value, line: sub.line };
      }
      if (this.match('(')) {
        const args = [];
        while (!this.is(')') && this.peek()) {
          args.push(this.parseExpr());
          this.match(',');
        }
        this.expect(')');
        return { kind: 'call', name: t.value, args, line: t.line };
      }
      return { kind: 'var', name: t.value, line: t.line };
    }

    throw new Error(`Token không hợp lệ ở dòng ${t.line}: '${t.value}'.`);
  }
}

function makeDefault(type, dims = []) {
  if (dims.length > 0) {
    const size = Math.min(Math.max(dims[0] || 0, 0), 60);
    const rest = dims.slice(1);
    return Array.from({ length: size }, () => makeDefault(type, rest));
  }
  if (type.kind === 'vector') return [];
  if (type.kind === 'stack') return [];
  if (type.kind === 'queue') return [];
  if (type.kind === 'map' || type.kind === 'unordered_map') return new Map();
  if (type.kind === 'set' || type.kind === 'multiset' || type.kind === 'unordered_set') return new Set();
  if (type.base === 'string') return '';
  return 0;
}

function cloneVal(v) {
  if (v instanceof Map) return new Map(v);
  if (v instanceof Set) return new Set(v);
  if (Array.isArray(v)) return v.map(cloneVal);
  return v;
}

function formatVal(v) {
  if (v === null || v === undefined) return 'NULL';
  if (typeof v === 'object' && v.__struct) {
    const key = ['d', 'val', 'data', 'key', 'x'].find(k => k in v);
    if (key !== undefined) return `${v.__struct}(${v[key]})`;
    return `${v.__struct}#${v.__id}`;
  }
  return String(v);
}

/**
 * Compile and trace C++ source code with given stdin text.
 */
export function runCppJudge(sourceCode, stdinText = '') {
  const res = runCppTrace(sourceCode, stdinText, { judgeMode: true });
  return {
    stdout: res.rawOutput,
    timeMs: res.timeMs,
    truncated: res.truncated
  };
}

export function runCppTrace(sourceCode, stdinText = '', opts = {}) {
  const judgeMode = !!opts.judgeMode;
  const maxSteps = judgeMode ? 0 : MAX_STEPS;
  const maxDepth = judgeMode ? 400 : MAX_DEPTH;
  const maxLoopIters = judgeMode ? 150000 : MAX_LOOP_ITERS;
  const timeLimitMs = judgeMode ? 1800 : 4000;
  const startTime = Date.now();
  let opCount = 0;
  let rawOutput = '';

  const rawLines = sourceCode.split('\n');
  const preprocessed = stripCommentsAndDirectives(sourceCode);
  const tokens = tokenize(preprocessed);
  const parser = new Parser(tokens);
  const program = parser.parseProgram();

  const structMap = new Map((program.structs || []).map(s => [s.name, s]));
  const fnMap = new Map(program.functions.map(f => [f.name, f]));
  if (!fnMap.has('main')) {
    throw new Error('Không tìm thấy hàm main() trong code C++.');
  }

  let objSeq = 0;

  const stdinStr = stdinText.replace(/\r\n/g, '\n');
  let stdinPos = 0;

  function readStdinToken() {
    while (stdinPos < stdinStr.length && /\s/.test(stdinStr[stdinPos])) stdinPos++;
    if (stdinPos >= stdinStr.length) return undefined;
    let tok = '';
    while (stdinPos < stdinStr.length && !/\s/.test(stdinStr[stdinPos])) tok += stdinStr[stdinPos++];
    return tok;
  }

  function readStdinLine() {
    if (stdinPos >= stdinStr.length) return undefined;
    const nl = stdinStr.indexOf('\n', stdinPos);
    if (nl === -1) {
      const line = stdinStr.slice(stdinPos);
      stdinPos = stdinStr.length;
      return line;
    }
    const line = stdinStr.slice(stdinPos, nl);
    stdinPos = nl + 1;
    return line;
  }

  function hasStdinMore() {
    return stdinPos < stdinStr.length;
  }

  const globalEnv = new Map();
  const varTypes = new Map();
  globalEnv.set('cin', { __stream: 'cin' });
  globalEnv.set('cout', { __stream: 'cout' });
  const output = [];
  let currentLineOut = '';

  const treeNodes = [];
  const treeEdges = [];
  const callStack = [];
  const callFnNames = [];
  const seenFns = [];
  const seenFnSet = new Set();
  let lastRootObj = null;
  let activeDataNodeId = null;
  const visitedNodes = new Set();
  const doneLeaves = new Set();
  const steps = [];
  let nodeSeq = 0;
  let truncated = false;

  function isTreeNodeObj(v) {
    return v && typeof v === 'object' && v.__struct && (('l' in v && 'r' in v) || ('left' in v && 'right' in v));
  }

  function findDataTreeRoot(scopes) {
    // Prefer any local/global variable named 'root' pointing to a tree node
    for (let i = scopes.length - 1; i >= 1; i--) {
      const r = scopes[i].get('root');
      const unwrapped = r && r.__reference ? r.__reference.get() : r;
      if (isTreeNodeObj(unwrapped)) { lastRootObj = unwrapped; return unwrapped; }
    }
    if (isTreeNodeObj(lastRootObj)) return lastRootObj;
    for (let i = scopes.length - 1; i >= 0; i--) {
      for (const [, v] of scopes[i].entries()) {
        const u = v && v.__reference ? v.__reference.get() : v;
        if (isTreeNodeObj(u)) { lastRootObj = u; return u; }
      }
    }
    return null;
  }

  function extractDataTree(scopes) {
    const root = findDataTreeRoot(scopes);
    if (!root) return null;
    const nodes = [];
    const edges = [];
    const seen = new Set();
    let maxD = 0;

    function walk(obj, depth, parentId, side) {
      if (!obj || typeof obj !== 'object' || !obj.__struct) return;
      const nid = `dt_${obj.__id}`;
      if (seen.has(nid)) return;
      seen.add(nid);
      if (depth > maxD) maxD = depth;
      const valKey = ['data', 'd', 'val', 'key', 'x'].find(k => k in obj);
      const lbl = valKey !== undefined ? String(obj[valKey]) : `${obj.__struct}#${obj.__id}`;
      const lc = 'l' in obj ? obj.l : obj.left;
      const rc = 'r' in obj ? obj.r : obj.right;
      nodes.push({ id: nid, label: lbl, depth, isLeaf: !lc && !rc });
      if (parentId) edges.push({ from: parentId, to: nid, label: side });
      if (lc) walk(lc, depth + 1, nid, 'L');
      if (rc) walk(rc, depth + 1, nid, 'R');
    }
    walk(root, 0, null, '');
    if (!nodes.length) return null;
    const depthLabels = Array.from({ length: maxD + 1 }, (_, i) => `mức ${i}`);
    return { nodes, edges, depthLabels, maxDepth: maxD };
  }

  function snapshotScope(envMap, prefix = '') {
    const arrays = [];
    const vars = [];
    for (const [k, rawV] of envMap.entries()) {
      if (k === 'this') continue;
      const v = rawV && rawV.__reference ? rawV.__reference.get() : rawV;
      if (v && typeof v === 'object' && v.__stream) continue;
      const name = prefix ? `${prefix}${k}` : k;
      if (v instanceof Map) {
        const entries = Array.from(v.entries()).slice(0, 10).map(([mk, mv]) => `${formatVal(mk)}:${formatVal(mv)}`);
        arrays.push({ name, kind: 'map', values: entries });
      } else if (v instanceof Set) {
        const entries = Array.from(v.values()).slice(0, 10).map(sv => formatVal(sv));
        arrays.push({ name, kind: 'set', values: entries });
      } else if (Array.isArray(v)) {
        if (v.length === 0 || !Array.isArray(v[0])) {
          const cap = Math.min(v.length, 10);
          arrays.push({
            name,
            kind: varTypes.get(k) || 'array',
            values: v.slice(0, cap).map(x => (typeof x === 'boolean' ? (x ? 1 : 0) : formatVal(x)))
          });
        }
      } else {
        vars.push({ name, value: formatVal(v) });
      }
    }
    return { arrays, vars };
  }

  function snapshotGlobals(activeScopes) {
    const g = snapshotScope(globalEnv);
    const arrays = [...g.arrays];
    const vars = [...g.vars];
    if (activeScopes && activeScopes.length > 1) {
      for (let i = 1; i < activeScopes.length; i++) {
        const ls = snapshotScope(activeScopes[i]);
        arrays.push(...ls.arrays);
        vars.push(...ls.vars);
      }
    }
    return { arrays, vars };
  }

  let currentScopes = [globalEnv];

  function pushStep(line, title, desc, extra = {}) {
    if (judgeMode) return;
    if (steps.length >= maxSteps) {
      truncated = true;
      return;
    }
    const sc = extra.scopes || currentScopes;
    const snap = snapshotGlobals(sc);
    const curFn = callFnNames.length ? callFnNames[callFnNames.length - 1] : 'main';
    const dTree = extractDataTree(sc);
    steps.push({
      line,
      fnName: curFn,
      title,
      desc,
      activeNode: extra.activeNode ?? (callStack.length ? callStack[callStack.length - 1] : null),
      visitedNodes: Array.from(visitedNodes),
      doneLeaves: Array.from(doneLeaves),
      activeEdge: extra.activeEdge || null,
      returnArrow: extra.returnArrow || null,
      dataTree: dTree,
      activeDataNode: extra.activeDataNode || activeDataNodeId,
      output: [...output],
      memory: {
        arrays: snap.arrays,
        vars: [...snap.vars, ...(extra.locals || [])],
        hint: extra.hint || ''
      }
    });
  }

  function getEnv(scopes, name) {
    for (let i = scopes.length - 1; i >= 0; i--) {
      if (scopes[i].has(name)) return scopes[i];
    }
    return null;
  }

  function instantiateStruct(name, args, scopes) {
    const def = structMap.get(name);
    if (!def) throw new Error(`Không tìm thấy struct '${name}'.`);
    const obj = { __struct: name, __id: ++objSeq };
    for (const fDecl of def.fields) {
      for (const d of fDecl.decls) {
        if (d.init) {
          obj[d.name] = d.init.kind === 'initlist' ? evalInitList(d.init, scopes) : cloneVal(evalExpr(d.init, scopes));
        } else if (d.isPtr) {
          obj[d.name] = null;
        } else {
          obj[d.name] = makeDefault(fDecl.type, []);
        }
      }
    }
    const ctor = def.ctors.find(c => c.params.length === args.length);
    if (ctor) {
      const ctorScope = new Map();
      ctorScope.set('this', obj);
      ctor.params.forEach((p, idx) => ctorScope.set(p.name, args[idx] ?? 0));
      try {
        execStmt(ctor.body, [globalEnv, ctorScope]);
      } catch (sig) {
        if (!(sig instanceof ReturnSignal)) throw sig;
      }
    }
    return obj;
  }

  function readLValRef(expr, scopes) {
    if (expr.kind === 'var') {
      const env = getEnv(scopes, expr.name);
      if (!env) throw new Error(`Biến '${expr.name}' chưa được khai báo.`);
      const value = env.get(expr.name);
      if (value && value.__reference) {
        return { get: () => value.__reference.get(), set: (v) => value.__reference.set(v), name: expr.name };
      }
      return { get: () => env.get(expr.name), set: (v) => env.set(expr.name, v), name: expr.name };
    }
    if (expr.kind === 'member') {
      const obj = evalExpr(expr.target, scopes);
      if (!obj || typeof obj !== 'object') {
        throw new Error(`Không thể truy cập thuộc tính '${expr.member}' của NULL.`);
      }
      return {
        get: () => obj[expr.member],
        set: (v) => { obj[expr.member] = v; },
        name: `${formatVal(obj)}->${expr.member}`
      };
    }
    if (expr.kind === 'index') {
      const baseRef = readLValRef(expr.target, scopes);
      const key = evalExpr(expr.index, scopes);
      const arr = baseRef.get();
      if (arr instanceof Map) {
        return {
          get: () => arr.get(key) ?? 0,
          set: (v) => { arr.set(key, v); },
          name: `${baseRef.name}[${formatVal(key)}]`
        };
      }
      const idx = Math.trunc(key);
      if (!Array.isArray(arr) && typeof arr !== 'string') {
        throw new Error(`'${baseRef.name}' không phải mảng/vector/map.`);
      }
      return {
        get: () => arr[idx] ?? 0,
        set: (v) => {
          if (typeof arr === 'string') {
            const chars = arr.split('');
            chars[idx] = String(v);
            baseRef.set(chars.join(''));
          } else {
            while (arr.length <= idx) arr.push(0);
            arr[idx] = v;
          }
        },
        name: `${baseRef.name}[${idx}]`
      };
    }
    throw new Error('Không thể gán giá trị cho biểu thức này.');
  }

  function evalInitList(node, scopes) {
    return node.items.map(it => it.kind === 'initlist' ? evalInitList(it, scopes) : evalExpr(it, scopes));
  }

  function evalExpr(expr, scopes) {
    if (!expr) return 0;
    if (++opCount % 1024 === 0 && Date.now() - startTime > timeLimitMs) {
      throw new Error('TLE: Quá thời gian thực thi cho phép (1.8s).');
    }
    if (!judgeMode && steps.length >= maxSteps) { truncated = true; return 0; }

    switch (expr.kind) {
      case 'lit': return expr.value;
      case 'var': {
        const env = getEnv(scopes, expr.name);
        if (!env) return 0;
        const value = env.get(expr.name);
        return value && value.__reference ? value.__reference.get() : value;
      }
      case 'member': {
        const obj = evalExpr(expr.target, scopes);
        if (!obj || typeof obj !== 'object') return null;
        return obj[expr.member] ?? null;
      }
      case 'new': {
        if (expr.name === 'sync_with_stdio') return 0;
        if (expr.name === 'bin') return 0;
        const resolveRange = (arg0, arg1) => {
          // Recursively resolve pointer or iterator arithmetic:
          // e.g. a, a+n, a+1, a+n+1, v.begin(), v.begin()+k, v.end(), v.end()-1
          const resolveEndpoint = (node) => {
            if (!node) return null;
            if (node.kind === 'method' && ['begin', 'end'].includes(node.method)) {
              const ref0 = readLValRef(node.target, scopes);
              const target = ref0.get();
              if (Array.isArray(target) || typeof target === 'string') {
                return { ref0, target, isStr: typeof target === 'string', idx: node.method === 'end' ? target.length : 0 };
              }
              return null;
            }
            if (node.kind === 'var') {
              const env = getEnv(scopes, node.name);
              if (!env) return null;
              const val = env.get(node.name);
              if (Array.isArray(val) || typeof val === 'string') {
                const ref0 = { get: () => env.get(node.name), set: (v) => env.set(node.name, v), name: node.name };
                return { ref0, target: val, isStr: typeof val === 'string', idx: 0 };
              }
              return null;
            }
            if (node.kind === 'bin' && (node.op === '+' || node.op === '-')) {
              const leftPtr = resolveEndpoint(node.left);
              if (leftPtr) {
                const delta = Math.trunc(evalExpr(node.right, scopes));
                return { ...leftPtr, idx: leftPtr.idx + (node.op === '+' ? delta : -delta) };
              }
            }
            return null;
          };

          const p0 = resolveEndpoint(arg0);
          const p1 = resolveEndpoint(arg1);
          if (p0 && p1) {
            const start = Math.max(0, p0.idx);
            const end = Math.max(start, Math.min(p1.idx, p0.target.length));
            return { target: p0.target, isStr: p0.isStr, ref0: p0.ref0, start, end };
          }
          return null;
        };
        if (expr.name === 'string') {
          if (expr.args.length >= 2) {
            const cnt = Math.max(0, Math.trunc(evalExpr(expr.args[0], scopes)));
            const ch = String(evalExpr(expr.args[1], scopes));
            return ch.repeat(cnt);
          }
          return expr.args.length ? String(evalExpr(expr.args[0], scopes)) : '';
        }
        if (expr.name === 'count' && expr.args.length >= 3) {
          const rg = resolveRange(expr.args[0], expr.args[1]);
          const val = evalExpr(expr.args[2], scopes);
          if (!rg) return 0;
          let c = 0;
          for (let i = rg.start; i < rg.end; i++) if (rg.target[i] == val) c++;
          return c;
        }
        if (expr.name === 'next_permutation' && expr.args.length >= 2) {
          const rg = resolveRange(expr.args[0], expr.args[1]);
          if (!rg) return 0;
          const arr = rg.isStr ? rg.target.split('') : rg.target;
          const lo = rg.start, hi = rg.end;
          if (hi - lo < 2) return 0;
          const cmp = (x, y) => (typeof x === 'string' || typeof y === 'string')
            ? (String(x) < String(y) ? -1 : String(x) > String(y) ? 1 : 0)
            : (x - y);
          let i = hi - 2;
          while (i >= lo && cmp(arr[i], arr[i + 1]) >= 0) i--;
          if (i < lo) {
            let l = lo, r = hi - 1;
            while (l < r) { const t = arr[l]; arr[l] = arr[r]; arr[r] = t; l++; r--; }
            if (rg.isStr && rg.ref0) rg.ref0.set(arr.join(''));
            return 0;
          }
          let j = hi - 1;
          while (cmp(arr[j], arr[i]) <= 0) j--;
          const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
          let l = i + 1, r = hi - 1;
          while (l < r) { const t = arr[l]; arr[l] = arr[r]; arr[r] = t; l++; r--; }
          if (rg.isStr && rg.ref0) rg.ref0.set(arr.join(''));
          return 1;
        }
        if (expr.name === 'prev_permutation' && expr.args.length >= 2) {
          const rg = resolveRange(expr.args[0], expr.args[1]);
          if (!rg) return 0;
          const arr = rg.isStr ? rg.target.split('') : rg.target;
          const lo = rg.start, hi = rg.end;
          if (hi - lo < 2) return 0;
          const cmp = (x, y) => (typeof x === 'string' || typeof y === 'string')
            ? (String(x) < String(y) ? -1 : String(x) > String(y) ? 1 : 0)
            : (x - y);
          let i = hi - 2;
          while (i >= lo && cmp(arr[i], arr[i + 1]) <= 0) i--;
          if (i < lo) {
            let l = lo, r = hi - 1;
            while (l < r) { const t = arr[l]; arr[l] = arr[r]; arr[r] = t; l++; r--; }
            if (rg.isStr && rg.ref0) rg.ref0.set(arr.join(''));
            return 0;
          }
          let j = hi - 1;
          while (cmp(arr[j], arr[i]) >= 0) j--;
          const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
          let l = i + 1, r = hi - 1;
          while (l < r) { const t = arr[l]; arr[l] = arr[r]; arr[r] = t; l++; r--; }
          if (rg.isStr && rg.ref0) rg.ref0.set(arr.join(''));
          return 1;
        }
        if (expr.name === 'sort' && expr.args.length >= 2) {
          const rg = resolveRange(expr.args[0], expr.args[1]);
          if (!rg) return 0;
          const cmp = (x, y) => (typeof x === 'string' || typeof y === 'string')
            ? (String(x) < String(y) ? -1 : String(x) > String(y) ? 1 : 0)
            : (x - y);
          if (rg.isStr) {
            const arr = rg.target.split('');
            const sub = arr.slice(rg.start, rg.end).sort(cmp);
            arr.splice(rg.start, sub.length, ...sub);
            if (rg.ref0) rg.ref0.set(arr.join(''));
          } else {
            const sub = rg.target.slice(rg.start, rg.end).sort(cmp);
            for (let i = 0; i < sub.length; i++) rg.target[rg.start + i] = sub[i];
          }
          return 0;
        }
        if (expr.name === 'reverse' && expr.args.length >= 2) {
          const rg = resolveRange(expr.args[0], expr.args[1]);
          if (!rg) return 0;
          if (rg.isStr) {
            const arr = rg.target.split('');
            const sub = arr.slice(rg.start, rg.end).reverse();
            arr.splice(rg.start, sub.length, ...sub);
            if (rg.ref0) rg.ref0.set(arr.join(''));
          } else {
            let l = rg.start, r = rg.end - 1;
            while (l < r) { const t = rg.target[l]; rg.target[l] = rg.target[r]; rg.target[r] = t; l++; r--; }
          }
          return 0;
        }
        if (expr.name === 'memset' && expr.args.length >= 2) {
          const ref = readLValRef(expr.args[0], scopes);
          const val = Math.trunc(evalExpr(expr.args[1], scopes));
          const arr = ref.get();
          if (Array.isArray(arr)) {
            const fill = (a) => a.forEach((el, idx) => Array.isArray(el) ? fill(el) : (a[idx] = val));
            fill(arr);
          }
          return 0;
        }
        const args = expr.args.map(a => evalExpr(a, scopes));
        const obj = instantiateStruct(expr.typeName, args, scopes);
        pushStep(expr.line, `Tạo ${formatVal(obj)}`, `Cấp phát node mới <code>new ${expr.typeName}(${args.map(formatVal).join(', ')})</code>.`);
        return obj;
      }
      case 'index': {
        const arr = evalExpr(expr.target, scopes);
        const key = evalExpr(expr.index, scopes);
        if (arr instanceof Map) return arr.has(key) ? arr.get(key) : 0;
        const idx = Math.trunc(key);
        if (typeof arr === 'string') return arr[idx] ?? '';
        if (Array.isArray(arr)) return arr[idx] ?? 0;
        return 0;
      }
      case 'unary': {
        if (expr.op === '++' || expr.op === '--') {
          const ref = readLValRef(expr.expr, scopes);
          const cur = ref.get();
          let nv;
          if (typeof cur === 'string' && cur.length === 1 && isNaN(Number(cur))) {
            nv = String.fromCharCode(cur.charCodeAt(0) + (expr.op === '++' ? 1 : -1));
          } else {
            nv = (Number(cur) || 0) + (expr.op === '++' ? 1 : -1);
          }
          ref.set(nv);
          return nv;
        }
        const v = evalExpr(expr.expr, scopes);
        if (expr.op === '!') return v ? 0 : 1;
        if (expr.op === '-') return -Number(v);
        return +Number(v);
      }
      case 'postfix': {
        const ref = readLValRef(expr.target, scopes);
        const cur = ref.get();
        if (typeof cur === 'string' && cur.length === 1 && isNaN(Number(cur))) {
          ref.set(String.fromCharCode(cur.charCodeAt(0) + (expr.op === '++' ? 1 : -1)));
          return cur;
        }
        const old = Number(cur) || 0;
        ref.set(old + (expr.op === '++' ? 1 : -1));
        return old;
      }
      case 'bin': {
        if (expr.op === '&&') return evalExpr(expr.left, scopes) ? (evalExpr(expr.right, scopes) ? 1 : 0) : 0;
        if (expr.op === '||') return evalExpr(expr.left, scopes) ? 1 : (evalExpr(expr.right, scopes) ? 1 : 0);
        const l = evalExpr(expr.left, scopes);
        const r = evalExpr(expr.right, scopes);
        switch (expr.op) {
          case '+': return (typeof l === 'string' || typeof r === 'string') ? String(l) + String(r) : l + r;
          case '-': return Number(l) - Number(r);
          case '*': return Number(l) * Number(r);
          case '/': return (Number.isInteger(l) && Number.isInteger(r) && r !== 0) ? Math.trunc(l / r) : (r === 0 ? 0 : l / r);
          case '%': return r === 0 ? 0 : Math.trunc(l) % Math.trunc(r);
          case '==': return (l === null || r === null) ? (l === r ? 1 : 0) : (l == r ? 1 : 0);
          case '!=': return (l === null || r === null) ? (l !== r ? 1 : 0) : (l != r ? 1 : 0);
          case '<': return l < r ? 1 : 0;
          case '<=': return l <= r ? 1 : 0;
          case '>': return l > r ? 1 : 0;
          case '>=': return l >= r ? 1 : 0;
        }
        return 0;
      }
      case 'stream_in': {
        const streamObj = evalExpr(expr.stream, scopes);
        const ref = readLValRef(expr.target, scopes);
        if (streamObj && streamObj.__stream === 'ss') {
          if (streamObj.idx >= streamObj.tokens.length) return 0;
          const tok = streamObj.tokens[streamObj.idx++];
          const isStrVar = varTypes.get(ref.name) === 'string';
          const num = Number(tok);
          ref.set(!isStrVar && tok !== '' && !isNaN(num) ? num : tok);
          return 1;
        }
        const tok = readStdinToken();
        if (tok === undefined) return 0;
        const isStrVar = varTypes.get(ref.name) === 'string';
        const num = Number(tok);
        ref.set(!isStrVar && tok !== '' && !isNaN(num) ? num : tok);
        return 1;
      }
      case 'ternary':
        return evalExpr(expr.cond, scopes) ? evalExpr(expr.a, scopes) : evalExpr(expr.b, scopes);
      case 'assign': {
        const ref = readLValRef(expr.left, scopes);
        const rv = evalExpr(expr.right, scopes);
        let nv = rv;
        if (expr.op !== '=') {
          const cur = ref.get();
          if (expr.op === '+=') nv = (typeof cur === 'string' || typeof rv === 'string') ? String(cur) + String(rv) : Number(cur) + Number(rv);
          else if (expr.op === '-=') nv = Number(cur) - Number(rv);
          else if (expr.op === '*=') nv = Number(cur) * Number(rv);
          else if (expr.op === '/=') nv = rv === 0 ? 0 : Math.trunc(Number(cur) / Number(rv));
          else if (expr.op === '%=') nv = rv === 0 ? 0 : Math.trunc(Number(cur)) % Math.trunc(Number(rv));
        }
        ref.set(cloneVal(nv));
        if (!judgeMode && expr.left.kind === 'member' && ['l', 'r', 'left', 'right'].includes(expr.left.member) && nv && nv.__struct) {
          activeDataNodeId = `dt_${nv.__id}`;
          pushStep(
            expr.line,
            `Gắn ${ref.name} = ${formatVal(nv)}`,
            `Nối nhánh <strong>${expr.left.member.toUpperCase()}</strong> tới <code>${formatVal(nv)}</code> trên cây dữ liệu.`,
            { scopes, activeDataNode: activeDataNodeId }
          );
        }
        return nv;
      }
      case 'method': {
        let objRef = null;
        let obj;
        try {
          objRef = readLValRef(expr.target, scopes);
          obj = objRef.get();
        } catch {
          obj = evalExpr(expr.target, scopes);
          objRef = { name: 'expr', get: () => obj, set: (v) => { obj = v; } };
        }
        const m = expr.method;
        const args = expr.args.map(a => evalExpr(a, scopes));
        if (obj && obj.__stream === 'cin') {
          if (m === 'ignore') {
            if (stdinPos < stdinStr.length) {
              if (stdinStr[stdinPos] === '\n') stdinPos++;
              else stdinPos += Math.max(1, Math.trunc(args[0] || 1));
            }
            return 0;
          }
          if (m === 'good') return hasStdinMore() ? 1 : 0;
          if (m === 'eof') return hasStdinMore() ? 0 : 1;
          if (m === 'tie') return 0;
          return 0;
        }
        if (obj && obj.__stream === 'cout') {
          return 0;
        }
        if (m === 'insert' && obj instanceof Set) {
          obj.add(cloneVal(args[0]));
          pushStep(expr.line, `${objRef.name}.insert(${formatVal(args[0])})`, `Thêm <strong>${formatVal(args[0])}</strong> vào tập <code>${objRef.name}</code>.`, { scopes });
          return 0;
        }
        if (m === 'erase' && obj instanceof Set) {
          obj.delete(args[0]);
          return 0;
        }
        if (m === 'erase' && obj instanceof Map) {
          obj.delete(args[0]);
          return 0;
        }
        if (m === 'begin' || m === 'end' || m === 'rbegin' || m === 'rend') {
          return { __iter: m, obj };
        }
        if (m === 'push_back' || m === 'push') {
          if (typeof obj === 'string') {
            objRef.set(obj + String(args[0]));
          } else if (Array.isArray(obj)) {
            obj.push(cloneVal(args[0]));
          }
          pushStep(expr.line, `${objRef.name}.${m}(${formatVal(args[0])})`, `Thêm phần tử <strong>${formatVal(args[0])}</strong> vào <code>${objRef.name}</code>.`, { scopes });
          return 0;
        }
        if (m === 'pop_back') {
          if (typeof obj === 'string') objRef.set(obj.slice(0, -1));
          else if (Array.isArray(obj)) obj.pop();
          return 0;
        }
        if (m === 'pop') {
          const k = varTypes.get(objRef.name);
          if (Array.isArray(obj)) {
            const removed = k === 'queue' ? obj.shift() : obj.pop();
            pushStep(expr.line, `${objRef.name}.pop()`, `Lấy phần tử <strong>${formatVal(removed)}</strong> ra khỏi <code>${objRef.name}</code>.`, { scopes });
          }
          return 0;
        }
        if (m === 'top' || m === 'back') return Array.isArray(obj) ? obj[obj.length - 1] : 0;
        if (m === 'front') return Array.isArray(obj) ? obj[0] : 0;
        if (m === 'size' || m === 'length') return (obj instanceof Map || obj instanceof Set) ? obj.size : (obj?.length ?? 0);
        if (m === 'empty') return (obj instanceof Map || obj instanceof Set) ? (obj.size === 0 ? 1 : 0) : ((!obj || obj.length === 0) ? 1 : 0);
        if (m === 'clear') { if (obj instanceof Map || obj instanceof Set) obj.clear(); else if (Array.isArray(obj)) obj.length = 0; return 0; }
        if (m === 'substr' && typeof obj === 'string') {
          const st = Math.max(0, Math.trunc(args[0] || 0));
          const len = args.length > 1 ? Math.trunc(args[1]) : obj.length;
          return obj.substr(st, len);
        }
        if (m === 'count' || m === 'find') {
          if (obj instanceof Map || obj instanceof Set) return obj.has(args[0]) ? 1 : 0;
        }
        return 0;
      }
      case 'call': {
        if (expr.name === 'getline' && expr.args.length >= 2) {
          const line = readStdinLine();
          const ref = readLValRef(expr.args[1], scopes);
          if (line === undefined) { ref.set(''); return 0; }
          ref.set(line);
          return 1;
        }
        if (expr.name === 'sync_with_stdio') return 0;
        if (expr.name === 'bin') return 0;
        const resolveRange = (arg0, arg1) => {
          // Recursively resolve pointer or iterator arithmetic:
          // e.g. a, a+n, a+1, a+n+1, v.begin(), v.begin()+k, v.end(), v.end()-1
          const resolveEndpoint = (node) => {
            if (!node) return null;
            if (node.kind === 'method' && ['begin', 'end'].includes(node.method)) {
              const ref0 = readLValRef(node.target, scopes);
              const target = ref0.get();
              if (Array.isArray(target) || typeof target === 'string') {
                return { ref0, target, isStr: typeof target === 'string', idx: node.method === 'end' ? target.length : 0 };
              }
              return null;
            }
            if (node.kind === 'var') {
              const env = getEnv(scopes, node.name);
              if (!env) return null;
              const val = env.get(node.name);
              if (Array.isArray(val) || typeof val === 'string') {
                const ref0 = { get: () => env.get(node.name), set: (v) => env.set(node.name, v), name: node.name };
                return { ref0, target: val, isStr: typeof val === 'string', idx: 0 };
              }
              return null;
            }
            if (node.kind === 'bin' && (node.op === '+' || node.op === '-')) {
              const leftPtr = resolveEndpoint(node.left);
              if (leftPtr) {
                const delta = Math.trunc(evalExpr(node.right, scopes));
                return { ...leftPtr, idx: leftPtr.idx + (node.op === '+' ? delta : -delta) };
              }
            }
            return null;
          };

          const p0 = resolveEndpoint(arg0);
          const p1 = resolveEndpoint(arg1);
          if (p0 && p1) {
            const start = Math.max(0, p0.idx);
            const end = Math.max(start, Math.min(p1.idx, p0.target.length));
            return { target: p0.target, isStr: p0.isStr, ref0: p0.ref0, start, end };
          }
          return null;
        };
        if (expr.name === 'string') {
          if (expr.args.length >= 2) {
            const cnt = Math.max(0, Math.trunc(evalExpr(expr.args[0], scopes)));
            const ch = String(evalExpr(expr.args[1], scopes));
            return ch.repeat(cnt);
          }
          return expr.args.length ? String(evalExpr(expr.args[0], scopes)) : '';
        }
        if (expr.name === 'count' && expr.args.length >= 3) {
          const rg = resolveRange(expr.args[0], expr.args[1]);
          const val = evalExpr(expr.args[2], scopes);
          if (!rg) return 0;
          let c = 0;
          for (let i = rg.start; i < rg.end; i++) if (rg.target[i] == val) c++;
          return c;
        }
        if (expr.name === 'next_permutation' && expr.args.length >= 2) {
          const rg = resolveRange(expr.args[0], expr.args[1]);
          if (!rg) return 0;
          const arr = rg.isStr ? rg.target.split('') : rg.target;
          const lo = rg.start, hi = rg.end;
          if (hi - lo < 2) return 0;
          const cmp = (x, y) => (typeof x === 'string' || typeof y === 'string')
            ? (String(x) < String(y) ? -1 : String(x) > String(y) ? 1 : 0)
            : (x - y);
          let i = hi - 2;
          while (i >= lo && cmp(arr[i], arr[i + 1]) >= 0) i--;
          if (i < lo) {
            let l = lo, r = hi - 1;
            while (l < r) { const t = arr[l]; arr[l] = arr[r]; arr[r] = t; l++; r--; }
            if (rg.isStr && rg.ref0) rg.ref0.set(arr.join(''));
            return 0;
          }
          let j = hi - 1;
          while (cmp(arr[j], arr[i]) <= 0) j--;
          const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
          let l = i + 1, r = hi - 1;
          while (l < r) { const t = arr[l]; arr[l] = arr[r]; arr[r] = t; l++; r--; }
          if (rg.isStr && rg.ref0) rg.ref0.set(arr.join(''));
          return 1;
        }
        if (expr.name === 'prev_permutation' && expr.args.length >= 2) {
          const rg = resolveRange(expr.args[0], expr.args[1]);
          if (!rg) return 0;
          const arr = rg.isStr ? rg.target.split('') : rg.target;
          const lo = rg.start, hi = rg.end;
          if (hi - lo < 2) return 0;
          const cmp = (x, y) => (typeof x === 'string' || typeof y === 'string')
            ? (String(x) < String(y) ? -1 : String(x) > String(y) ? 1 : 0)
            : (x - y);
          let i = hi - 2;
          while (i >= lo && cmp(arr[i], arr[i + 1]) <= 0) i--;
          if (i < lo) {
            let l = lo, r = hi - 1;
            while (l < r) { const t = arr[l]; arr[l] = arr[r]; arr[r] = t; l++; r--; }
            if (rg.isStr && rg.ref0) rg.ref0.set(arr.join(''));
            return 0;
          }
          let j = hi - 1;
          while (cmp(arr[j], arr[i]) >= 0) j--;
          const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
          let l = i + 1, r = hi - 1;
          while (l < r) { const t = arr[l]; arr[l] = arr[r]; arr[r] = t; l++; r--; }
          if (rg.isStr && rg.ref0) rg.ref0.set(arr.join(''));
          return 1;
        }
        if (expr.name === 'sort' && expr.args.length >= 2) {
          const rg = resolveRange(expr.args[0], expr.args[1]);
          if (!rg) return 0;
          const cmp = (x, y) => (typeof x === 'string' || typeof y === 'string')
            ? (String(x) < String(y) ? -1 : String(x) > String(y) ? 1 : 0)
            : (x - y);
          if (rg.isStr) {
            const arr = rg.target.split('');
            const sub = arr.slice(rg.start, rg.end).sort(cmp);
            arr.splice(rg.start, sub.length, ...sub);
            if (rg.ref0) rg.ref0.set(arr.join(''));
          } else {
            const sub = rg.target.slice(rg.start, rg.end).sort(cmp);
            for (let i = 0; i < sub.length; i++) rg.target[rg.start + i] = sub[i];
          }
          return 0;
        }
        if (expr.name === 'reverse' && expr.args.length >= 2) {
          const rg = resolveRange(expr.args[0], expr.args[1]);
          if (!rg) return 0;
          if (rg.isStr) {
            const arr = rg.target.split('');
            const sub = arr.slice(rg.start, rg.end).reverse();
            arr.splice(rg.start, sub.length, ...sub);
            if (rg.ref0) rg.ref0.set(arr.join(''));
          } else {
            let l = rg.start, r = rg.end - 1;
            while (l < r) { const t = rg.target[l]; rg.target[l] = rg.target[r]; rg.target[r] = t; l++; r--; }
          }
          return 0;
        }
        if (expr.name === 'memset' && expr.args.length >= 2) {
          const ref = readLValRef(expr.args[0], scopes);
          const val = Math.trunc(evalExpr(expr.args[1], scopes));
          const arr = ref.get();
          if (Array.isArray(arr)) {
            const fill = (a) => a.forEach((el, idx) => Array.isArray(el) ? fill(el) : (a[idx] = val));
            fill(arr);
          }
          return 0;
        }
        const args = expr.args.map(a => evalExpr(a, scopes));
        if (expr.name === 'min') return Math.min(...args);
        if (expr.name === 'max') return Math.max(...args);
        if (expr.name === 'abs') return Math.abs(args[0]);
        if (expr.name === 'sqrt') return Math.sqrt(args[0]);
        if (expr.name === 'pow') return Math.pow(args[0], args[1]);
        if (expr.name === 'to_string') return String(args[0]);
        if (expr.name === 'stoi' || expr.name === 'stoll' || expr.name === 'atoi') return parseInt(args[0], 10) || 0;
        if (expr.name === 'isdigit') return /^[0-9]$/.test(String(args[0])) ? 1 : 0;
        if (expr.name === 'isalpha') return /^[A-Za-z]$/.test(String(args[0])) ? 1 : 0;
        if (expr.name === 'isupper') return /^[A-Z]$/.test(String(args[0])) ? 1 : 0;
        if (expr.name === 'islower') return /^[a-z]$/.test(String(args[0])) ? 1 : 0;
        if (expr.name === 'toupper') return String(args[0]).toUpperCase();
        if (expr.name === 'tolower') return String(args[0]).toLowerCase();
        if (expr.name === 'gcd' || expr.name === '__gcd') {
          let a = Math.abs(Math.trunc(args[0])), b = Math.abs(Math.trunc(args[1]));
          while (b) { const t = a % b; a = b; b = t; }
          return a;
        }
        if (expr.name === 'swap' && expr.args.length === 2) {
          const r1 = readLValRef(expr.args[0], scopes);
          const r2 = readLValRef(expr.args[1], scopes);
          const tmp = r1.get();
          r1.set(r2.get());
          r2.set(tmp);
          return 0;
        }
        const fn = fnMap.get(expr.name);
        if (!fn) throw new Error(`Không tìm thấy hàm '${expr.name}()' ở dòng ${expr.line}.`);
        const argRefs = fn.params.map((p, i) => p.isRef && expr.args[i]
          ? readLValRef(expr.args[i], scopes)
          : null);
        return callFunction(fn, args, expr.line, argRefs);
      }
    }
    return 0;
  }

  function execVarDecl(stmt, scopes, targetEnv) {
    for (const d of stmt.decls) {
      const dims = d.dims.map(dm => dm ? Math.trunc(evalExpr(dm, scopes)) : 0);
      let val;
      if (stmt.type.base === 'stringstream' || stmt.type.base === 'istringstream') {
        const src = d.ctorArgs && d.ctorArgs.length ? String(evalExpr(d.ctorArgs[0], scopes)) : '';
        val = { __stream: 'ss', tokens: src.trim() ? src.trim().split(/\s+/) : [], idx: 0 };
      } else if (stmt.type.kind === 'vector' && d.ctorArgs && d.ctorArgs.length >= 1) {
        const sz = Math.max(0, Math.min(Math.trunc(evalExpr(d.ctorArgs[0], scopes)), 20000));
        const fill = d.ctorArgs.length >= 2 ? evalExpr(d.ctorArgs[1], scopes) : 0;
        val = Array.from({ length: sz }, () => cloneVal(fill));
      } else if (d.init) {
        if (d.init.kind === 'initlist') val = evalInitList(d.init, scopes);
        else val = cloneVal(evalExpr(d.init, scopes));
      } else if (d.ctorArgs && d.ctorArgs.length) {
        val = cloneVal(evalExpr(d.ctorArgs[0], scopes));
      } else if (d.isPtr) {
        val = null;
      } else {
        val = makeDefault(stmt.type, dims);
      }
      targetEnv.set(d.name, val);
      if (stmt.type.kind === 'stack' || stmt.type.kind === 'queue' || stmt.type.kind === 'vector') {
        varTypes.set(d.name, stmt.type.kind);
      } else if (stmt.type.base === 'string') {
        varTypes.set(d.name, 'string');
      }
    }
  }

  function execStmt(stmt, scopes) {
    if (!stmt) return;
    if (!judgeMode && steps.length >= maxSteps) { truncated = true; return; }
    if (++opCount % 1024 === 0 && Date.now() - startTime > timeLimitMs) {
      throw new Error('TLE: Quá thời gian thực thi cho phép (1.8s).');
    }

    switch (stmt.kind) {
      case 'empty': return;
      case 'block': {
        const inner = new Map();
        scopes.push(inner);
        try {
          for (const s of stmt.stmts) execStmt(s, scopes);
        } finally {
          scopes.pop();
        }
        return;
      }
      case 'vardecl':
        execVarDecl(stmt, scopes, scopes[scopes.length - 1]);
        return;
      case 'expr':
        evalExpr(stmt.expr, scopes);
        return;
      case 'if': {
        const c = evalExpr(stmt.cond, scopes);
        if (c) execStmt(stmt.thenStmt, scopes);
        else if (stmt.elseStmt) execStmt(stmt.elseStmt, scopes);
        return;
      }
      case 'for_range': {
        const container = evalExpr(stmt.iterable, scopes);
        const cmpSort = (x, y) => (typeof x === 'string' || typeof y === 'string')
          ? (String(x) < String(y) ? -1 : String(x) > String(y) ? 1 : 0)
          : (x - y);
        let items = [];
        if (typeof container === 'string') items = container.split('');
        else if (Array.isArray(container)) items = [...container];
        else if (container instanceof Set) items = Array.from(container.values()).sort(cmpSort);
        else if (container instanceof Map) items = Array.from(container.entries()).sort((a, b) => cmpSort(a[0], b[0])).map(([k, v]) => ({ first: k, second: v }));
        for (let idx = 0; idx < items.length; idx++) {
          const it = items[idx];
          if (!judgeMode && steps.length >= maxSteps) { truncated = true; break; }
          const loopScope = new Map();
          if (stmt.varIsRef && Array.isArray(container)) {
            const ci = idx;
            loopScope.set(stmt.varName, { __reference: { get: () => container[ci], set: (v) => { container[ci] = v; }, name: stmt.varName } });
          } else {
            loopScope.set(stmt.varName, it);
          }
          scopes.push(loopScope);
          try {
            execStmt(stmt.body, scopes);
          } catch (sig) {
            if (sig instanceof BreakSignal) { scopes.pop(); break; }
            if (sig instanceof ContinueSignal) { /* continue */ }
            else { scopes.pop(); throw sig; }
          }
          scopes.pop();
        }
        return;
      }
      case 'for': {
        const loopScope = new Map();
        scopes.push(loopScope);
        try {
          if (stmt.init) {
            if (stmt.init.kind === 'vardecl') execVarDecl(stmt.init, scopes, loopScope);
            else evalExpr(stmt.init, scopes);
          }
          let iter = 0;
          while (!stmt.cond || evalExpr(stmt.cond, scopes)) {
            if (++iter > maxLoopIters || (!judgeMode && steps.length >= maxSteps)) { truncated = true; break; }
            try {
              execStmt(stmt.body, scopes);
            } catch (sig) {
              if (sig instanceof BreakSignal) break;
              if (sig instanceof ContinueSignal) { /* fallthrough to update */ }
              else throw sig;
            }
            if (stmt.update) evalExpr(stmt.update, scopes);
          }
        } finally {
          scopes.pop();
        }
        return;
      }
      case 'do_while': {
        let iter = 0;
        do {
          if (++iter > maxLoopIters || (!judgeMode && steps.length >= maxSteps)) { truncated = true; break; }
          try {
            execStmt(stmt.body, scopes);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) continue;
            throw sig;
          }
        } while (evalExpr(stmt.cond, scopes));
        return;
      }
      case 'while': {
        let iter = 0;
        while (evalExpr(stmt.cond, scopes)) {
          if (++iter > maxLoopIters || (!judgeMode && steps.length >= maxSteps)) { truncated = true; break; }
          try {
            execStmt(stmt.body, scopes);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) continue;
            throw sig;
          }
        }
        return;
      }
      case 'break': throw new BreakSignal();
      case 'continue': throw new ContinueSignal();
      case 'return': {
        const val = stmt.expr ? evalExpr(stmt.expr, scopes) : undefined;
        throw new ReturnSignal(val);
      }
      case 'cin': {
        for (const t of stmt.targets) {
          const ref = readLValRef(t, scopes);
          const tok = readStdinToken();
          if (tok === undefined) {
            ref.set(varTypes.get(ref.name) === 'string' ? '' : 0);
          } else {
            const isStrVar = varTypes.get(ref.name) === 'string';
            const num = Number(tok);
            ref.set(!isStrVar && tok !== '' && !isNaN(num) ? num : tok);
          }
        }
        pushStep(stmt.line, 'Đọc input (cin)', `Nạp dữ liệu từ ô INPUT vào bộ nhớ.`);
        return;
      }
      case 'cout': {
        let flushed = false;
        for (const p of stmt.parts) {
          const val = evalExpr(p, scopes);
          const s = String(val);
          rawOutput += s;
          if (!judgeMode) {
            if (s.includes('\n')) {
              const chunks = s.split('\n');
              currentLineOut += chunks[0];
              if (currentLineOut.trim()) {
                output.push(currentLineOut.trim());
                flushed = true;
              }
              currentLineOut = chunks.slice(1).join(' ');
            } else {
              currentLineOut += s;
            }
          }
        }
        if (!judgeMode) {
          const curNodeId = callStack.length ? callStack[callStack.length - 1] : null;
          if (curNodeId && flushed) {
            doneLeaves.add(curNodeId);
            const nObj = treeNodes.find(n => n.id === curNodeId);
            if (nObj && !nObj.isLeaf && callStack.length >= 2) {
              nObj.isLeaf = true;
              nObj.label = output[output.length - 1];
            }
          }
          pushStep(
            stmt.line,
            `In kết quả: ${output[output.length - 1] ?? currentLineOut.trim()}`,
            `Thực hiện lệnh <code>cout</code> xuất nghiệm ra màn hình.`,
            { activeNode: curNodeId }
          );
        }
        return;
      }
    }
  }

  function callFunction(fn, args, callLine, argRefs = []) {
    if (callStack.length >= maxDepth) {
      truncated = true;
      return 0;
    }

    const parentId = callStack.length ? callStack[callStack.length - 1] : null;
    const isMain = fn.name === 'main';
    const nodeId = `n_${++nodeSeq}`;
    const argLabel = args.map(a => formatVal(a)).join(',');
    const label = `${fn.name}(${argLabel})`;
    const depth = callStack.length;

    if (!judgeMode) {
      treeNodes.push({
        id: nodeId,
        label,
        sublabel: isMain ? 'Bắt đầu' : `d=${depth}`,
        depth,
        isLeaf: false
      });
      if (parentId) {
        treeEdges.push({
          from: parentId,
          to: nodeId,
          label: args.length ? `${fn.params[0]?.name || ''}=${formatVal(args[0])}` : ''
        });
      }
      visitedNodes.add(nodeId);
    }
    callStack.push(nodeId);
    callFnNames.push(fn.name);
    if (!seenFnSet.has(fn.name)) { seenFnSet.add(fn.name); seenFns.push(fn.name); }

    const fnScope = new Map();
    const localChips = [];
    fn.params.forEach((p, idx) => {
      const val = args[idx] !== undefined ? args[idx] : 0;
      fnScope.set(p.name, p.isRef && argRefs[idx] ? { __reference: argRefs[idx] } : val);
      if (!judgeMode) localChips.push({ name: p.name, value: formatVal(val) });
      if (isTreeNodeObj(val)) activeDataNodeId = `dt_${val.__id}`;
    });

    const scopes = [globalEnv, fnScope];
    const prevScopes = currentScopes;
    currentScopes = scopes;
    if (!judgeMode) {
      pushStep(
        fn.line,
        `Gọi hàm ${label}`,
        parentId
          ? `Đi sâu từ node cha xuống tầng <strong>${depth + 1}</strong> với tham số <code>${label}</code>.`
          : `Khởi chạy chương trình từ hàm <code>main()</code>.`,
        {
          scopes,
          activeNode: nodeId,
          activeEdge: parentId ? { from: parentId, to: nodeId } : null,
          locals: localChips,
          hint: `depth = ${depth}`
        }
      );
    }

    let retVal = 0;
    try {
      execStmt(fn.body, scopes);
    } catch (sig) {
      if (sig instanceof ReturnSignal) {
        retVal = sig.value !== undefined ? sig.value : 0;
      } else {
        throw sig;
      }
    }

    currentScopes = prevScopes;
    callFnNames.pop();
    callStack.pop();
    if (!judgeMode && parentId) {
      pushStep(
        callLine || fn.line,
        `Quay lui (Return) từ ${label}`,
        `Hàm <code>${label}</code> kết thúc${retVal !== undefined ? ` (trả về <code>${retVal}</code>)` : ''} và quay về node cha.`,
        {
          scopes: prevScopes,
          activeNode: parentId,
          returnArrow: { from: nodeId, to: parentId, label: (retVal !== 0 && retVal !== undefined) ? `ret ${formatVal(retVal)}` : 'return' },
          hint: `quay về tầng ${depth}`
        }
      );
    }
    return retVal;
  }

  // Initialize globals
  for (const g of program.globals) {
    execVarDecl(g, [globalEnv], globalEnv);
  }

  // Run main
  callFunction(fnMap.get('main'), [], fnMap.get('main').line);

  if (!judgeMode && currentLineOut.trim()) {
    output.push(currentLineOut.trim());
    pushStep(fnMap.get('main').line, 'Kết thúc chương trình', `Hoàn tất mô phỏng. Tổng cộng ${output.length} kết quả in ra.`);
  }

  const maxDepthFound = treeNodes.reduce((m, n) => Math.max(m, n.depth), 0);
  const depthLabels = Array.from({ length: maxDepthFound + 1 }, (_, i) =>
    i === 0 ? 'main()' : `tầng ${i}${i === maxDepthFound ? ' (Đáy)' : ''}`
  );

  return {
    codeLines: rawLines,
    tree: { nodes: treeNodes, edges: treeEdges, depthLabels, maxDepth: maxDepthFound },
    fnList: seenFns,
    hasDataTree: steps.some(s => s.dataTree && s.dataTree.nodes.length > 0),
    steps,
    output,
    rawOutput,
    timeMs: Date.now() - startTime,
    truncated,
    nodeCount: treeNodes.length
  };
}
