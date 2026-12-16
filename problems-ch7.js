/* 第七章 字符串 · 习题 7 四、编程题 1~12 题库与测试数据 */

const P = (obj) => Object.assign({ set: 'ch7', points: 10 }, obj);

const Q1 = P({
  id: '7-1',
  nav: '1',
  title: '统计字符类别',
  desc: '编写函数统计一个字符串中英文字母、数字字符、空格和其他字符的个数。在主函数中读入字符串并输出统计结果。输入按整行读入，直到换行结束。',
  inputFmt: [
    '一行字符串（可包含空格，长度不超过 200），以换行结束。',
  ],
  outputFmt: [
    '输出一行四个整数，用一个空格分隔，依次表示：字母个数、数字个数、空格个数、其他字符个数。',
  ],
  samples: [
    { input: 'Hello World 123!\n', output: '10 3 2 1\n' },
  ],
  tests: [
    { name: '样例', input: 'Hello World 123!\n', expect: '10 3 2 1\n' },
    { name: '符号与空格', input: 'abcXYZ09  !@#\n', expect: '6 2 2 3\n' },
    { name: '全是空格', input: '   \n', expect: '0 0 3 0\n' },
    { name: '全是数字', input: '12345\n', expect: '0 5 0 0\n' },
    { name: '普通字母', input: 'A B\n', expect: '2 0 1 0\n' },
    { name: '混合内容', input: 'C/C++ 2026!\n', expect: '2 4 1 4\n' },
  ],
});

const Q2 = P({
  id: '7-2',
  nav: '2',
  title: '在指定位置插入子串',
  desc: '编写函数在字符串的指定位置插入一个子串。位置 pos 表示“在第 pos 个字符之后插入”：pos=0 表示插在最前面，pos 等于原串长度表示插在最后。若 pos 小于 0 或大于原串长度，视为位置不合法，原字符串保持不变。',
  inputFmt: [
    '第一行是原字符串（不含空格）。',
    '第二行是一个整数 pos。',
    '第三行是要插入的子串（不含空格）。',
  ],
  outputFmt: [
    '输出插入后的字符串（一行）。若插入位置不合法，输出原字符串。',
  ],
  samples: [
    { input: 'abcghi\n3\ndef\n', output: 'abcdefghi\n' },
  ],
  tests: [
    { name: '样例', input: 'abcghi\n3\ndef\n', expect: 'abcdefghi\n' },
    { name: '插在开头', input: 'abc\n0\nX\n', expect: 'Xabc\n' },
    { name: '插在末尾', input: 'abc\n3\nXYZ\n', expect: 'abcXYZ\n' },
    { name: '中间插入', input: 'hello\n2\n--\n', expect: 'he--llo\n' },
    { name: '位置过大', input: 'abc\n4\nX\n', expect: 'abc\n' },
    { name: '位置为负', input: 'abc\n-1\nX\n', expect: 'abc\n' },
  ],
});

const Q3 = P({
  id: '7-3',
  nav: '3',
  title: '判断回文字符串',
  desc: '编写函数 fun，判断字符串是否为回文：顺读和倒读都相同则返回 1，否则返回 0。主函数根据返回值输出 YES 或 NO。区分大小写。',
  inputFmt: [
    '一行字符串（不含空格）。',
  ],
  outputFmt: [
    '若为回文输出 YES，否则输出 NO，单独一行。',
  ],
  samples: [
    { input: 'LEVEL\n', output: 'YES\n' },
  ],
  tests: [
    { name: '样例', input: 'LEVEL\n', expect: 'YES\n' },
    { name: '全小写回文', input: 'level\n', expect: 'YES\n' },
    { name: '大小写混合', input: 'LeveL\n', expect: 'YES\n' },
    { name: '大小写不同', input: 'Level\n', expect: 'NO\n' },
    { name: '奇数长度', input: 'abcba\n', expect: 'YES\n' },
    { name: '偶数长度', input: 'ab\n', expect: 'NO\n' },
    { name: '单字符', input: 'a\n', expect: 'YES\n' },
    { name: '数字回文', input: '12321\n', expect: 'YES\n' },
  ],
});

const Q4 = P({
  id: '7-4',
  nav: '4',
  title: '八进制字符串转十进制字符串',
  desc: '输入一个表示八进制数的字符串，把它转换成等价的十进制数，并以字符串形式输出。字符串只含 0~7，长度不超过 10。',
  inputFmt: [
    '一行八进制数字字符串（仅含 0~7，长度不超过 10）。',
  ],
  outputFmt: [
    '输出转换后的十进制数字字符串（无前导 0，数值为 0 时输出 0），一行。',
  ],
  samples: [
    { input: '1732\n', output: '986\n' },
  ],
  tests: [
    { name: '样例', input: '1732\n', expect: '986\n' },
    { name: '零', input: '0\n', expect: '0\n' },
    { name: '一位数', input: '7\n', expect: '7\n' },
    { name: '八进制 10', input: '10\n', expect: '8\n' },
    { name: '三连七', input: '777\n', expect: '511\n' },
    { name: '较大数', input: '7777777777\n', expect: '1073741823\n' },
    { name: '前导零', input: '00017\n', expect: '15\n' },
    { name: '前导零二', input: '012\n', expect: '10\n' },
  ],
});

const Q5 = P({
  id: '7-5',
  nav: '5',
  title: '求字符串长度并逆序存放',
  desc: '编写程序求输入字符串的长度，并把字符串按逆序方式存入原位置（原地反转），分别显示输入字符串和它的逆字符串。字符串可以包含空格，整行读入。',
  inputFmt: [
    '一行字符串（可含空格，长度不超过 200），以换行结束。',
  ],
  outputFmt: [
    '第一行输出字符串长度（整数）。',
    '第二行输出原字符串。',
    '第三行输出逆序后的字符串。',
  ],
  samples: [
    { input: 'hello\n', output: '5\nhello\nolleh\n' },
  ],
  tests: [
    { name: '样例', input: 'hello\n', expect: '5\nhello\nolleh\n' },
    { name: '含空格', input: 'abc def\n', expect: '7\nabc def\nfed cba\n' },
    { name: '单字符', input: 'A\n', expect: '1\nA\nA\n' },
    { name: '数字串', input: '12345\n', expect: '5\n12345\n54321\n' },
    { name: '回文串', input: 'racecar\n', expect: '7\nracecar\nracecar\n' },
  ],
});

const Q6 = P({
  id: '7-6',
  nav: '6',
  title: '不用 strcat 连接两个字符串',
  desc: '编写程序把两个字符串连接起来，不使用 strcat 函数，并返回连接后字符串的长度。',
  inputFmt: [
    '第一行是第一个字符串（不含空格）。',
    '第二行是第二个字符串（不含空格）。',
  ],
  outputFmt: [
    '第一行输出连接后的字符串。',
    '第二行输出连接后的字符串长度（整数）。',
  ],
  samples: [
    { input: 'abc\ndef\n', output: 'abcdef\n6\n' },
  ],
  tests: [
    { name: '样例', input: 'abc\ndef\n', expect: 'abcdef\n6\n' },
    { name: '两个短串', input: 'a\nb\n', expect: 'ab\n2\n' },
    { name: '两个单词', input: 'Hello\nWorld\n', expect: 'HelloWorld\n10\n' },
    { name: '数字串', input: '123\n4567\n', expect: '1234567\n7\n' },
    { name: '长短组合', input: 'C\nProgramming\n', expect: 'CProgramming\n12\n' },
  ],
});

const Q7 = P({
  id: '7-7',
  nav: '7',
  title: '按指定规则排序 10 个字符串',
  desc: '输入 10 个字符串和一个排序方式：方式为 0 时按字符串对应的整数值从小到大排序；方式非 0 时按字典顺序（ASCII 码逐个比较）排序。要求输入、输出、排序分别由函数完成。',
  inputFmt: [
    '第一行是一个整数 mode：0 表示按整数值排序，非 0 表示按字典顺序排序。',
    '接下来 10 行，每行一个字符串（不含空格）。mode=0 时每个字符串是一个十进制整数（可为负数）。',
  ],
  outputFmt: [
    '输出排序后的 10 个字符串，每行一个。',
  ],
  samples: [
    {
      input: '0\n5\n100\n10\n2\n33\n7\n0\n9\n1\n20\n',
      output: '0\n1\n2\n5\n7\n9\n10\n20\n33\n100\n',
    },
  ],
  tests: [
    {
      name: '样例（按数值）',
      input: '0\n5\n100\n10\n2\n33\n7\n0\n9\n1\n20\n',
      expect: '0\n1\n2\n5\n7\n9\n10\n20\n33\n100\n',
    },
    {
      name: '字典序（大小写）',
      input: '1\nbanana\nApple\ncherry\napple\nBanana\ndate\nfig\ngrape\nice\njam\n',
      expect: 'Apple\nBanana\napple\nbanana\ncherry\ndate\nfig\ngrape\nice\njam\n',
    },
    {
      name: '负数按数值',
      input: '0\n-5\n3\n0\n-2\n10\n7\n-10\n4\n1\n9\n',
      expect: '-10\n-5\n-2\n0\n1\n3\n4\n7\n9\n10\n',
    },
    {
      name: '数字串按字典序',
      input: '1\n10\n2\n1\n100\n20\n3\n30\n11\n21\n12\n',
      expect: '1\n10\n100\n11\n12\n2\n20\n21\n3\n30\n',
    },
    {
      name: '按数值大数',
      input: '0\n1000\n999\n10000\n20\n30\n400\n5\n60\n7\n80\n',
      expect: '5\n7\n20\n30\n60\n80\n400\n999\n1000\n10000\n',
    },
  ],
});

const Q8 = P({
  id: '7-8',
  nav: '8',
  title: '递归逆序字符串',
  desc: '用递归函数将字符串逆转，函数原型为 void reverse(char *s)。主函数读入字符串，调用递归函数后输出逆序结果。',
  inputFmt: [
    '一行字符串（不含空格）。',
  ],
  outputFmt: [
    '输出逆序后的字符串，一行。',
  ],
  samples: [
    { input: 'abcde\n', output: 'edcba\n' },
  ],
  tests: [
    { name: '样例', input: 'abcde\n', expect: 'edcba\n' },
    { name: '单字符', input: 'a\n', expect: 'a\n' },
    { name: '两个字符', input: 'ab\n', expect: 'ba\n' },
    { name: '回文串', input: 'level\n', expect: 'level\n' },
    { name: '数字串', input: '12345\n', expect: '54321\n' },
    { name: '英文串', input: 'HelloWorld\n', expect: 'dlroWolleH\n' },
  ],
});

const Q9 = P({
  id: '7-9',
  nav: '9',
  title: '求字典序最大的单词',
  desc: '输入一行英文，求该行英文中字典序最大的单词（按 ASCII 码逐个比较，区分大小写）。单词之间用一个或多个空格分隔。',
  inputFmt: [
    '一行只含英文字母和空格的字符串（长度不超过 200），以换行结束。',
  ],
  outputFmt: [
    '输出字典序最大的单词，一行。',
  ],
  samples: [
    { input: 'I love programming in C\n', output: 'programming\n' },
  ],
  tests: [
    { name: '样例', input: 'I love programming in C\n', expect: 'programming\n' },
    { name: '常见单词', input: 'apple banana cherry\n', expect: 'cherry\n' },
    { name: '大小写比较', input: 'Zoo apple\n', expect: 'apple\n' },
    { name: '两个单词', input: 'cat dog\n', expect: 'dog\n' },
    { name: '多个空格', input: 'multiple   spaces   here\n', expect: 'spaces\n' },
    { name: '同类大写', input: 'Alpha Beta Gamma\n', expect: 'Gamma\n' },
    { name: '单个单词', input: 'Only\n', expect: 'Only\n' },
  ],
});

const Q10 = P({
  id: '7-10',
  nav: '10',
  title: '学生姓名序列的增删与排序显示',
  desc: '维护一个学生姓名序列，支持添加姓名、删除姓名、按字母顺序显示全部姓名。用字符数组保存姓名。每次显示时，把当前所有姓名按字母顺序（strcmp 升序）输出。',
  inputFmt: [
    '第一行是一个整数 q（操作数，1 ≤ q ≤ 100）。',
    '接下来 q 行，每行是以下三种操作之一：',
    'A 姓名：添加一个姓名（姓名由英文字母组成，不含空格）。',
    'D 姓名：删除一个姓名（若同名记录有多条，只删除其中一条；若不存在则忽略）。',
    'L：按姓名字母顺序输出当前全部姓名，每行一个；若序列为空则不输出任何内容。',
  ],
  outputFmt: [
    '按出现顺序输出每次 L 操作的结果，每个姓名占一行。所有 L 操作的输出直接依次写出。',
  ],
  samples: [
    {
      input: '7\nA Bob\nA Alice\nA Carol\nL\nD Bob\nL\nL\n',
      output: 'Alice\nBob\nCarol\nAlice\nCarol\nAlice\nCarol\n',
    },
  ],
  tests: [
    {
      name: '样例',
      input: '7\nA Bob\nA Alice\nA Carol\nL\nD Bob\nL\nL\n',
      expect: 'Alice\nBob\nCarol\nAlice\nCarol\nAlice\nCarol\n',
    },
    {
      name: '重名处理',
      input: '6\nA Tom\nA Tom\nA Amy\nL\nD Tom\nL\n',
      expect: 'Amy\nTom\nTom\nAmy\nTom\n',
    },
    {
      name: '删除不存在',
      input: '3\nA B\nD C\nL\n',
      expect: 'B\n',
    },
    {
      name: '空列表与清空',
      input: '5\nL\nA Sam\nL\nD Sam\nL\n',
      expect: 'Sam\n',
    },
    {
      name: '大小写排序',
      input: '4\nA Bob\nA bob\nA Alice\nL\n',
      expect: 'Alice\nBob\nbob\n',
    },
    {
      name: '删除到空', input: '7\nA b\nA a\nD a\nD b\nL\nA c\nL\n',
      expect: 'c\n',
    },
    {
      name: '多次排序',
      input: '5\nA delta\nA charlie\nL\nA bravo\nL\n',
      expect: 'charlie\ndelta\nbravo\ncharlie\ndelta\n',
    },
    {
      name: '前缀排序',
      input: '4\nA Ann\nA Anna\nA Annabel\nL\n',
      expect: 'Ann\nAnna\nAnnabel\n',
    },
  ],
});

const Q11 = P({
  id: '7-11',
  nav: '11',
  title: '数字子串中的最大数',
  desc: '输入一个含数字和非数字字符的字符串，找出其中所有数字子串并求数值最大的一个。数字子串指一段连续数字，或者形如“整数部分.小数部分”的数字（小数点两侧都必须有数字，且一个小数最多包含一个小数点）；数字子串不含正负号，- 等符号视为分隔字符。数字子串最多 10 个。比较数值大小时按十进制实数比较；若最大值出现多次，输出最先出现的那一个。输出时原样输出该数字子串的文本。',
  inputFmt: [
    '一行字符串（不含空格，长度不超过 200）。',
  ],
  outputFmt: [
    '输出数值最大的数字子串（原样输出），一行。',
    '若字符串中没有数字子串，输出 NONE。',
  ],
  samples: [
    { input: 'a123b345.6x876.1y76t\n', output: '876.1\n' },
  ],
  tests: [
    { name: '样例', input: 'a123b345.6x876.1y76t\n', expect: '876.1\n' },
    { name: '整数更大', input: 'abc12.5def99\n', expect: '99\n' },
    { name: '原样输出带前导零', input: 'x007y100.20z\n', expect: '100.20\n' },
    { name: '没有数字', input: 'hello\n', expect: 'NONE\n' },
    { name: '多个小数', input: 'v1.5w2.25x2.3\n', expect: '2.3\n' },
    { name: '并列取最先', input: 'x0.5y0.50z\n', expect: '0.5\n' },
    { name: '负号作为分隔', input: 'a-12.75b-3c45\n', expect: '45\n' },
    { name: '纯数字段', input: '123abc456\n', expect: '456\n' },
    { name: '接近的大数', input: '999.99x999.98\n', expect: '999.99\n' },
    { name: '小数比较', input: '0.001x0.01\n', expect: '0.01\n' },
  ],
});

const Q12 = P({
  id: '7-12',
  nav: '12',
  title: '按单词长度排序',
  desc: '输入一行由若干单词组成的字符串，单词之间用一个或多个空格分隔（单词数不超过 10 个）。按单词长度从小到大的顺序重新排列，长度相同的单词保持原来的先后顺序，最后用一个空格分隔各单词形成新字符串输出。',
  inputFmt: [
    '一行只含英文字母和空格的字符串（长度不超过 200），以换行结束。',
  ],
  outputFmt: [
    '输出按长度从小到大排序后的字符串，单词之间用一个空格分隔，行末不加空格。',
  ],
  samples: [
    { input: 'a abc ab abcd\n', output: 'a ab abc abcd\n' },
  ],
  tests: [
    { name: '样例', input: 'a abc ab abcd\n', expect: 'a ab abc abcd\n' },
    {
      name: '稳定排序',
      input: 'the quick brown fox jumps over lazy dog\n',
      expect: 'the fox dog over lazy quick brown jumps\n',
    },
    { name: '同等长度', input: 'one two three\n', expect: 'one two three\n' },
    { name: '倒序输入', input: 'abcd ab abc a\n', expect: 'a ab abc abcd\n' },
    { name: '重复长度', input: 'x yy zzz ww\n', expect: 'x yy ww zzz\n' },
    { name: '多个空格', input: 'a   bb  c\n', expect: 'a c bb\n' },
    { name: '大小写无关长度', input: 'Hello world\n', expect: 'Hello world\n' },
  ],
});

module.exports = [Q1, Q2, Q3, Q4, Q5, Q6, Q7, Q8, Q9, Q10, Q11, Q12];
