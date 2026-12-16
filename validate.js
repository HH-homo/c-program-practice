const fs = require('fs');
const path = require('path');
const base = 'http://127.0.0.1:8787';

(async () => {
  const ids = ['31', '32', '33', '34', '35'];
  let allOk = true;
  for (const id of ids) {
    const code = fs.readFileSync(path.join(__dirname, 'solutions', id + '.c'), 'utf8');
    const res = await fetch(base + '/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, code }),
    });
    const data = await res.json();
    const passed = data.cases.filter((c) => c.ok).length;
    console.log(`题 ${id}: ${data.ok ? 'PASS' : 'FAIL'}  ${passed}/${data.cases.length}` + (data.compileError ? ' 编译错误' : ''));
    if (!data.ok) {
      allOk = false;
      if (data.compileError) console.log(data.compileError);
      for (const c of data.cases.filter((x) => !x.ok)) {
        console.log('  - ' + c.name);
        console.log('    期望: ' + JSON.stringify(c.expected));
        console.log('    实际: ' + JSON.stringify(c.actual));
      }
    }
  }
  // 故意写错的代码应被判为未通过
  const bad = await fetch(base + '/api/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: '31', code: '#include <stdio.h>\nint main(void){ printf("[wrong]\\n"); return 0; }\n' }),
  });
  const badData = await bad.json();
  console.log('错误代码判题: ' + (badData.ok ? 'PASS (异常)' : 'FAIL (符合预期)'));
  if (badData.ok) allOk = false;
  process.exit(allOk ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
