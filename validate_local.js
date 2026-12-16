/* 本地校验全部参考答案（不经过 HTTP，不写入 saved/ 目录） */
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawnSync } = require('child_process');
const problems = require('./problems.js');

const candidates = [
  process.env.GCC,
  'D:\\tools\\w64devkit\\bin\\gcc.exe',
  'C:\\tools\\w64devkit\\bin\\gcc.exe',
  path.join(__dirname, 'tools', 'w64devkit', 'bin', 'gcc.exe'),
  path.join(__dirname, 'tools', 'mingw64', 'bin', 'gcc.exe'),
].filter(Boolean);
const gcc = candidates.find((p) => {
  try { return fs.existsSync(p); } catch (e) { return false; }
});
if (!gcc) {
  console.error('未找到 GCC');
  process.exit(1);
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

let allOk = true;
for (const p of problems) {
  const file = path.join(__dirname, 'solutions', p.id + '.c');
  if (!fs.existsSync(file)) {
    console.log('题 ' + p.id + ': 缺少 solutions/' + p.id + '.c');
    allOk = false;
    continue;
  }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-val-'));
  try {
    fs.writeFileSync(path.join(dir, 'main.c'), fs.readFileSync(file, 'utf8'), 'utf8');
    const env = Object.assign({}, process.env);
    env.PATH = path.dirname(gcc) + ';' + (env.PATH || '');
    const comp = spawnSync(gcc, ['-std=gnu17', '-O0', '-w', '-fdiagnostics-color=never', 'main.c', '-o', 'main.exe'], {
      cwd: dir, encoding: 'utf8', env,
    });
    if (comp.status !== 0) {
      console.log('题 ' + p.id + ' [' + p.set + ']: 编译失败');
      console.log(comp.stderr || comp.stdout);
      allOk = false;
      continue;
    }
    let passed = 0;
    const fails = [];
    for (const t of p.tests) {
      const run = spawnSync(path.join(dir, 'main.exe'), [], {
        cwd: dir, input: t.input, encoding: 'utf8', timeout: 5000,
      });
      const actual = run.stdout || '';
      const ok = run.status === 0 && !run.error && normalizeOutput(actual) === normalizeOutput(t.expect);
      if (ok) passed++;
      else fails.push({ name: t.name, expect: t.expect, actual, status: run.status, stderr: run.stderr, error: run.error && String(run.error) });
    }
    console.log('题 ' + p.id + ' [' + p.set + ']: ' + passed + '/' + p.tests.length + (passed === p.tests.length ? ' PASS' : ' FAIL'));
    if (fails.length) {
      allOk = false;
      for (const f of fails) {
        console.log('  - ' + f.name + '  期望 ' + JSON.stringify(f.expect) + '  实际 ' + JSON.stringify(f.actual)
          + '  status=' + f.status + (f.stderr ? ' stderr=' + JSON.stringify(f.stderr) : '') + (f.error ? ' error=' + f.error : ''));
      }
    }
  } finally {
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) { /* ignore */ }
  }
}
process.exit(allOk ? 0 : 1);
