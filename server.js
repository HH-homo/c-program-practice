/* 指针与字符串 · 编程题本地判题网站
 * 用法： node server.js   （默认 http://127.0.0.1:8787）
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawn, execFileSync } = require('child_process');

const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, 'public');
const SAVE_DIR = path.join(ROOT, 'saved');
const problems = require('./problems.js');

const SETS = [
  {
    id: 'exam',
    short: '第四次测试',
    title: '2026级第四次测试 · 指针与字符串',
    range: '程序题 31 ~ 35',
  },
  {
    id: 'ch6',
    short: '第六章课后作业',
    title: '第六章 指针 · 课后编程题',
    range: '习题 6 编程题 1 ~ 9',
  },
  {
    id: 'ch7',
    short: '第七章课后作业',
    title: '第七章 字符串 · 课后编程题',
    range: '习题 7 编程题 1 ~ 12',
  },
  {
    id: 'lab4',
    short: '第四次上机练习',
    title: '第四次上机练习 · 指针',
    range: '程序题 41 ~ 45',
  },
  {
    id: 'ch8',
    short: '第八章课后作业',
    title: '第八章 结构体与链表 · 课后编程题',
    range: '习题 8 编程题 1 ~ 10',
  },
  {
    id: 'past24',
    short: '2024-2025 期末',
    title: '2024-2025 · 期末编程题',
    range: '期末编程题 1 ~ 4',
  },
  {
    id: 'past23',
    short: '2023-2024 期末',
    title: '2023-2024 · 期末编程题',
    range: '期末编程题 1 ~ 4',
  },
  {
    id: 'past22',
    short: '2021-2022 期末',
    title: '2021-2022 · 期末编程题',
    range: '期末编程题 1 ~ 3',
  },
  {
    id: 'past20',
    short: '2019-2020 期末',
    title: '2019-2020 · 期末编程题',
    range: '期末编程题 1 ~ 3',
  },
  {
    id: 'past17',
    short: '2016-2017 期末',
    title: '2016-2017 · 期末编程题',
    range: '期末编程题 1 ~ 4',
  },
  {
    id: 'past15',
    short: '2014-2015 期末',
    title: '2014-2015 · 期末编程题',
    range: '期末编程题 1 ~ 3',
  },
  {
    id: 'past14',
    short: '2013-2014 期末',
    title: '2013-2014 · 期末编程题',
    range: '期末编程题 1 ~ 2',
  },
  {
    id: 'past13',
    short: '2012-2013 期末',
    title: '2012-2013 · 期末编程题',
    range: '期末编程题 1 ~ 4',
  },
];

function publicSet(s) {
  const list = problems.filter((p) => p.set === s.id);
  return {
    id: s.id,
    short: s.short,
    title: s.title,
    range: s.range,
    count: list.length,
    points: list.reduce((sum, p) => sum + (p.points || 0), 0),
    problemIds: list.map((p) => p.id),
  };
}

if (!fs.existsSync(SAVE_DIR)) fs.mkdirSync(SAVE_DIR, { recursive: true });

/* ---------- 编译器发现 ---------- */
function findGcc() {
  const tried = [];
  const add = (p) => { if (p && !tried.includes(p)) tried.push(p); };
  add(process.env.GCC);
  add('D:\\tools\\w64devkit\\bin\\gcc.exe');
  add('C:\\tools\\w64devkit\\bin\\gcc.exe');
  add(path.join(ROOT, 'tools', 'w64devkit', 'bin', 'gcc.exe'));
  add(path.join(ROOT, 'tools', 'mingw64', 'bin', 'gcc.exe'));
  if (process.platform === 'win32') {
    try {
      const out = execFileSync('where', ['gcc'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
      for (const line of out.split(/\r?\n/)) add(line.trim());
    } catch (e) { /* ignore */ }
  } else {
    add('/usr/bin/gcc');
    add('/usr/local/bin/gcc');
    try {
      const out = execFileSync('sh', ['-c', 'command -v gcc'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
      add(out);
    } catch (e) { /* ignore */ }
  }
  for (const p of tried) {
    try { if (p && fs.existsSync(p)) return p; } catch (e) { /* ignore */ }
  }
  return null;
}
const GCC = findGcc();
const COMPILER_LABEL = GCC ? (process.platform === 'win32' ? 'GCC (MinGW-w64)' : 'GCC') : null;

/* ---------- clang-format（VS 自带） ---------- */
function findClangFormat() {
  const tried = [];
  const add = (p) => { if (p && !tried.includes(p)) tried.push(p); };
  add(process.env.CLANG_FORMAT);
  if (process.platform !== 'win32') {
    add('/usr/bin/clang-format');
    add('/usr/local/bin/clang-format');
  }
  try {
    const vswhere = 'C:\\Program Files (x86)\\Microsoft Visual Studio\\Installer\\vswhere.exe';
    if (fs.existsSync(vswhere)) {
      const out = execFileSync(vswhere, ['-latest', '-products', '*', '-property', 'installationPath'], { encoding: 'utf8' }).trim();
      if (out) {
        add(path.join(out, 'VC', 'Tools', 'Llvm', 'x64', 'bin', 'clang-format.exe'));
        add(path.join(out, 'VC', 'Tools', 'Llvm', 'bin', 'clang-format.exe'));
      }
    }
  } catch (e) { /* ignore */ }
  for (const base of ['C:\\Program Files\\Microsoft Visual Studio', 'D:\\Visual Studio']) {
    try {
      for (const d of fs.readdirSync(base)) {
        const dir = path.join(base, d);
        add(path.join(dir, 'VC', 'Tools', 'Llvm', 'x64', 'bin', 'clang-format.exe'));
        add(path.join(dir, 'VC', 'Tools', 'Llvm', 'bin', 'clang-format.exe'));
        try {
          for (const e of fs.readdirSync(dir)) {
            add(path.join(dir, e, 'VC', 'Tools', 'Llvm', 'x64', 'bin', 'clang-format.exe'));
            add(path.join(dir, e, 'VC', 'Tools', 'Llvm', 'bin', 'clang-format.exe'));
          }
        } catch (e2) { /* ignore */ }
      }
    } catch (e) { /* ignore */ }
  }
  for (const p of tried) {
    try { if (fs.existsSync(p)) return p; } catch (e) { /* ignore */ }
  }
  return null;
}
const CLANG_FORMAT = findClangFormat();

/* 控制语句的大括号保持在原来那一行，函数的左大括号单独成行（与题面模板一致） */
const FORMAT_STYLE = '{BasedOnStyle: Microsoft, IndentWidth: 4, TabWidth: 4, UseTab: Never, ColumnLimit: 0, PointerAlignment: Right, AllowShortIfStatementsOnASingleLine: Never, AllowShortLoopsOnASingleLine: false, AllowShortFunctionsOnASingleLine: None, AllowShortBlocksOnASingleLine: Never, BreakBeforeBraces: Custom, BraceWrapping: {AfterFunction: true, AfterControlStatement: Never, AfterClass: true, AfterStruct: true, AfterUnion: true, AfterEnum: true, AfterExternBlock: true, AfterNamespace: true, BeforeCatch: false, BeforeElse: false, BeforeWhile: false}, KeepEmptyLinesAtTheStartOfBlocks: true}';

const BLANK_PLACEHOLDER = '/*__DSH_KEEP_BLANK__*/';

/* clang-format 会把空块里的空白缩进行吃掉（例如刚在 { 后回车、还没录入代码的内层行），
   这会让光标跑到 { 那一行。格式化前把空白行换成临时占位注释，格式化后再原样还原。 */
function protectBlankLines(code, targetLine) {
  const saved = [];
  const lines = code.split('\n');
  const masked = lines.map((ln, i) => {
    const isTarget = Number.isInteger(targetLine) && i === targetLine - 1;
    if (!isTarget && /^[ \t]*$/.test(ln)) {
      saved.push(ln);
      const lead = (ln.match(/^[ \t]*/) || [''])[0];
      return lead + BLANK_PLACEHOLDER;
    }
    return ln;
  });
  return { code: masked.join('\n'), saved };
}

function restoreBlankLines(text, saved) {
  let k = 0;
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].indexOf(BLANK_PLACEHOLDER) !== -1) {
      lines[i] = k < saved.length ? saved[k] : '';
      k++;
    }
  }
  return lines.join('\n');
}

function formatC(code, line) {
  return new Promise((resolve) => {
    if (!CLANG_FORMAT) return resolve({ ok: false, code, error: '未找到 clang-format（Visual Studio 的 LLVM 组件）' });
    const args = ['--style=' + FORMAT_STYLE, '--assume-filename=main.c'];
    if (Number.isInteger(line) && line > 0) args.push('--lines=' + line + ':' + line);
    const protectedInput = protectBlankLines(code, line);
    const child = spawn(CLANG_FORMAT, args, { windowsHide: true });
    const out = [];
    const err = [];
    const timer = setTimeout(() => { try { child.kill(); } catch (e) {} }, 15000);
    child.stdout.on('data', (d) => out.push(d));
    child.stderr.on('data', (d) => err.push(d));
    child.on('close', (c) => {
      clearTimeout(timer);
      const text = restoreBlankLines(Buffer.concat(out).toString('utf8'), protectedInput.saved);
      if (c === 0 && text.length > 0) resolve({ ok: true, code: text });
      else resolve({ ok: false, code, error: Buffer.concat(err).toString('utf8').trim() || 'clang-format 运行失败' });
    });
    child.on('error', (e) => { clearTimeout(timer); resolve({ ok: false, code, error: String(e) }); });
    try { child.stdin.write(protectedInput.code); child.stdin.end(); } catch (e) { /* ignore */ }
  });
}

/* ---------- 编译与运行 ---------- */
function compileC(dir) {
  const exeName = process.platform === 'win32' ? 'main.exe' : 'main';
  const exe = path.join(dir, exeName);
  if (!GCC) return Promise.resolve({ ok: false, output: '未找到 GCC（请安装 gcc / MinGW-w64）。', exe });
  // 考试环境使用旧版 CRT，stdio.h 中仍有 gets。为了与考试保持一致，强制补上 gets 声明。
  const compat = [
    '#ifndef DSH_COMPAT_GETS_H',
    '#define DSH_COMPAT_GETS_H',
    '#ifdef __cplusplus',
    'extern "C" {',
    '#endif',
    'char *gets(char *);',
    '#ifdef __cplusplus',
    '}',
    '#endif',
    '#endif',
  ].join('\r\n') + '\r\n';
  fs.writeFileSync(path.join(dir, 'gets_compat.h'), compat, 'ascii');
  const gccDir = path.dirname(GCC);
  const env = Object.assign({}, process.env);
  env.PATH = gccDir + path.delimiter + (env.PATH || '');
  const args = ['-std=gnu17', '-O0', '-w', '-fdiagnostics-color=never', '-include', 'gets_compat.h', 'main.c', '-o', exeName];
  return new Promise((resolve) => {
    const child = spawn(GCC, args, { cwd: dir, windowsHide: true, env });
    const out = [];
    child.stdout.on('data', (d) => out.push(d));
    child.stderr.on('data', (d) => out.push(d));
    const timer = setTimeout(() => { try { child.kill(); } catch (e) {} }, 120000);
    child.on('close', (code) => {
      clearTimeout(timer);
      const text = Buffer.concat(out).toString('utf8');
      const ok = code === 0 && fs.existsSync(exe);
      resolve({ ok, output: text, exe });
    });
    child.on('error', (err) => {
      clearTimeout(timer);
      resolve({ ok: false, output: String(err), exe });
    });
  });
}

function runExe(dir, exe, input) {
  return new Promise((resolve) => {
    const child = spawn(exe, [], { cwd: dir, windowsHide: true });
    const out = [];
    const err = [];
    let timedOut = false;
    const timer = setTimeout(() => { timedOut = true; try { child.kill(); } catch (e) {} }, 5000);
    child.stdout.on('data', (d) => out.push(d));
    child.stderr.on('data', (d) => err.push(d));
    try { child.stdin.write(input || ''); child.stdin.end(); } catch (e) { /* ignore */ }
    child.on('close', (code) => {
      clearTimeout(timer);
      resolve({
        stdout: Buffer.concat(out).toString('utf8'),
        stderr: Buffer.concat(err).toString('utf8'),
        code,
        timedOut,
      });
    });
    child.on('error', (e) => {
      clearTimeout(timer);
      resolve({ stdout: '', stderr: String(e), code: -1, timedOut });
    });
  });
}

function normalizeOutput(s) {
  return String(s || '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/, ''))
    .join('\n')
    .replace(/\n+$/, '') + '\n';
}

async function judge(problem, code) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-c-'));
  try {
    fs.writeFileSync(path.join(dir, 'main.c'), code, 'utf8');
    const compiled = await compileC(dir);
    if (!compiled.ok) {
      return { ok: false, compileError: compiled.output || '编译失败', cases: [] };
    }
    const cases = [];
    for (const t of problem.tests) {
      const run = await runExe(dir, compiled.exe, t.input);
      const actual = run.stdout;
      const ok = !run.timedOut && normalizeOutput(actual) === normalizeOutput(t.expect);
      cases.push({
        name: t.name,
        ok,
        timedOut: run.timedOut,
        input: t.input,
        expected: t.expect,
        actual,
        stderr: run.stderr,
        exitCode: run.code,
      });
    }
    return { ok: cases.every((c) => c.ok), cases };
  } finally {
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) { /* ignore */ }
  }
}

/* ---------- HTTP ---------- */
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(body);
}

function readBody(req, limit = 512 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (d) => {
      size += d.length;
      if (size > limit) { reject(new Error('请求过大')); req.destroy(); return; }
      chunks.push(d);
    });
    req.on('end', () => {
      try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); }
      catch (e) { reject(new Error('JSON 解析失败')); }
    });
    req.on('error', reject);
  });
}

function publicProblem(p) {
  return {
    id: p.id,
    set: p.set,
    nav: p.nav || p.id,
    title: p.title,
    points: p.points,
    desc: p.desc,
    inputFmt: p.inputFmt,
    outputFmt: p.outputFmt,
    samples: p.samples,
    testCount: p.tests.length,
  };
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://127.0.0.1');
    const pn = url.pathname;

    if (pn === '/api/sets' && req.method === 'GET') {
      return sendJson(res, 200, {
        sets: SETS.map(publicSet),
        compiler: COMPILER_LABEL,
        formatter: CLANG_FORMAT ? 'clang-format' : null,
      });
    }
    if (pn === '/api/problems' && req.method === 'GET') {
      const setId = url.searchParams.get('set');
      let list = problems;
      let setInfo = null;
      if (setId) {
        const s = SETS.find((x) => x.id === setId);
        if (!s) return sendJson(res, 404, { error: '测试题集不存在：' + setId });
        list = problems.filter((p) => p.set === setId);
        setInfo = publicSet(s);
      }
      return sendJson(res, 200, {
        problems: list.map(publicProblem),
        set: setInfo,
        sets: SETS.map(publicSet),
        compiler: COMPILER_LABEL,
        formatter: CLANG_FORMAT ? 'clang-format' : null,
      });
    }
    if (pn === '/api/health' && req.method === 'GET') {
      return sendJson(res, 200, { ok: true, compiler: COMPILER_LABEL, formatter: CLANG_FORMAT ? 'clang-format' : null });
    }
    if (pn === '/api/format' && req.method === 'POST') {
      const body = await readBody(req);
      const line = Number.isInteger(body.line) ? body.line : 0;
      const result = await formatC(String(body.code || ''), line);
      return sendJson(res, 200, result);
    }
    if (pn === '/api/code' && req.method === 'GET') {
      const id = url.searchParams.get('id');
      const p = problems.find((x) => x.id === id);
      if (!p) return sendJson(res, 404, { error: '题目不存在' });
      const file = path.join(SAVE_DIR, p.id + '.c');
      return sendJson(res, 200, { id: p.id, code: fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '' });
    }
    if (pn === '/api/save' && req.method === 'POST') {
      const body = await readBody(req);
      const p = problems.find((x) => x.id === body.id);
      if (!p) return sendJson(res, 404, { error: '题目不存在' });
      const file = path.join(SAVE_DIR, p.id + '.c');
      fs.writeFileSync(file, String(body.code || ''), 'utf8');
      return sendJson(res, 200, { ok: true, id: p.id, savedAt: new Date().toISOString() });
    }
    if (pn === '/api/submit' && req.method === 'POST') {
      const body = await readBody(req);
      const p = problems.find((x) => x.id === body.id);
      if (!p) return sendJson(res, 404, { error: '题目不存在' });
      const code = String(body.code || '');
      const file = path.join(SAVE_DIR, p.id + '.c');
      fs.writeFileSync(file, code, 'utf8');
      const result = await judge(p, code);
      return sendJson(res, 200, { id: p.id, ...result });
    }

    // 静态文件
    let file = path.join(PUBLIC_DIR, pn === '/' ? 'index.html' : pn.replace(/^\/+/, ''));
    if (!file.startsWith(PUBLIC_DIR)) { res.writeHead(403); return res.end('forbidden'); }
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end('not found'); }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    fs.createReadStream(file).pipe(res);
  } catch (err) {
    sendJson(res, 500, { error: String(err && err.message ? err.message : err) });
  }
});

function listen(port, attemptsLeft) {
  server.listen(port, '0.0.0.0', () => {
    console.log('编程题网站已启动： http://127.0.0.1:' + port + '/');
    console.log('编译器： ' + (GCC ? 'GCC (' + GCC + ')' : '未找到 GCC'));
    console.log('格式化： ' + (CLANG_FORMAT ? 'clang-format (' + CLANG_FORMAT + ')' : '未找到 clang-format'));
    console.log('按 Ctrl+C 停止。');
  });
  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE' && attemptsLeft > 0) {
      console.log('端口 ' + port + ' 被占用，尝试 ' + (port + 1));
      listen(port + 1, attemptsLeft - 1);
    } else {
      console.error('启动失败：', err.message);
      process.exit(1);
    }
  });
}

const startPort = Number(process.env.PORT || 8787);
listen(startPort, 20);
