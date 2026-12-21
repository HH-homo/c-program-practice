/* 指针与字符串 · 编程题 31~35 题库与测试数据 */

const P31 = {
  id: '31',
  set: 'exam',
  title: '删去一行文字中的指定字符',
  points: 5,
  desc: '读入一个字符和一行文字，删去这一行中所有与指定字符相同的字符，其余保留。字符比较区分大小写。',
  inputFmt: [
    '第一行是一个可打印的 ASCII 字符，且该字符不是空格。',
    '第二行是待处理的文字，由可打印的 ASCII 字符组成，可含空格。',
    '两行的换行符都不计入文字。',
  ],
  outputFmt: [
    '输出一行，把处理后的文字放在一对括号中。方括号内保留剩余文字中的所有字符（包括空格）。',
    '如果删完后没有剩下的字符，输出 []。每行末尾不加空格，输出后换行。',
  ],
  samples: [
    { input: '-\nA- B-C\n', output: '[A BC]\n' },
  ],
  tests: [
    { name: '样例', input: '-\nA- B-C\n', expect: '[A BC]\n' },
    { name: '全删光', input: '-\n---\n', expect: '[]\n' },
    { name: '删除多个', input: 'a\nbanana bread\n', expect: '[bnn bred]\n' },
    { name: '区分大小写', input: 'A\nAbAca\n', expect: '[bca]\n' },
    { name: '字符不存在', input: 'x\nhello world\n', expect: '[hello world]\n' },
  ],
};

const P32 = {
  id: '32',
  set: 'exam',
  title: '修改指定行段内的第一个匹配表项',
  points: 8,
  desc: '一张整数表固定有 5 列，只在第 first 行到第 last 行（含两端）查找值 old。同一行中先查列号较小的列。找到第一个 old 就把该项改成 new，其他表项保持不变。段里找不到 old，原表照原样输出。',
  inputFmt: [
    '第一行是五个以空格分隔的整数 m、first、last、old、new，其中 m 是行数，行号从 1 开始，1 ≤ first ≤ last ≤ m。',
    '随后输入 m 行，每行恰有 5 个整数。',
    'old、new 的取值范围是 -1000 到 1000。',
  ],
  outputFmt: [
    '输出处理后的整张表，共 m 行。每行打印 5 个整数，相邻整数用一个空格分隔。',
    '每行末尾换行，无多余空行。',
  ],
  samples: [
    {
      input: '3 2 3 8 -5\n8 1 2 3 4\n0 8 8 6 7\n8 9 10 11 12\n',
      output: '8 1 2 3 4\n0 -5 8 6 7\n8 9 10 11 12\n',
    },
  ],
  tests: [
    {
      name: '样例',
      input: '3 2 3 8 -5\n8 1 2 3 4\n0 8 8 6 7\n8 9 10 11 12\n',
      expect: '8 1 2 3 4\n0 -5 8 6 7\n8 9 10 11 12\n',
    },
    {
      name: '单行单列',
      input: '1 1 1 7 9\n7 1 2 3 4\n',
      expect: '9 1 2 3 4\n',
    },
    {
      name: '只改第一个',
      input: '2 1 2 5 -1\n1 2 5 4 3\n9 5 7 6 5\n',
      expect: '1 2 -1 4 3\n9 5 7 6 5\n',
    },
    {
      name: '找不到',
      input: '2 2 2 99 1\n1 2 3 4 5\n6 7 8 9 10\n',
      expect: '1 2 3 4 5\n6 7 8 9 10\n',
    },
    {
      name: '同行多个匹配',
      input: '1 1 1 3 8\n3 3 3 3 3\n',
      expect: '8 3 3 3 3\n',
    },
    {
      name: '负数',
      input: '2 1 2 -4 -9\n1 -4 2 -4 3\n5 6 -4 8 9\n',
      expect: '1 -9 2 -4 3\n5 6 -4 8 9\n',
    },
    {
      name: '段末行命中',
      input: '3 2 3 10 0\n1 2 3 4 5\n6 7 8 9 10\n11 10 12 13 14\n',
      expect: '1 2 3 4 5\n6 7 8 9 0\n11 10 12 13 14\n',
    },
  ],
};

const P33 = {
  id: '33',
  set: 'exam',
  title: '统计与给定内容完全相同的字段',
  points: 8,
  desc: '用竖线 | 将一行文字分成若干字段，统计其中有多少个字段与给定内容完全相同。区分大小写，字段中的空格也参与比较。每个竖线都把左右两段分开。一行有 k 个竖线，就有 k + 1 个字段。没有任何字符的字段是空字段，只含空格的字段也按原样比较。',
  inputFmt: [
    '第一行是一行文字，由可打印的 ASCII 字符组成。',
    '第二行是给定内容，用一对方括号括起来；[] 表示给定内容为空。',
    '两行的换行符都不计入内容。',
  ],
  outputFmt: [
    '输出一行，写出与给定内容完全相同的字段数。',
    '每行末尾不加空格，输出后换行。',
  ],
  samples: [
    { input: 'Lab A|Lab|Lab A|lab A\n[Lab A]\n', output: '2\n' },
    { input: '|\n[]\n', output: '2\n' },
    { input: '|A||\n[]\n', output: '3\n' },
    { input: 'A| |B|\n[ ]\n', output: '1\n' },
  ],
  tests: [
    { name: '样例 1', input: 'Lab A|Lab|Lab A|lab A\n[Lab A]\n', expect: '2\n' },
    { name: '样例 2（空字段）', input: '|\n[]\n', expect: '2\n' },
    { name: '样例 3（连续竖线）', input: '|A||\n[]\n', expect: '3\n' },
    { name: '样例 4（空格字段）', input: 'A| |B|\n[ ]\n', expect: '1\n' },
    { name: '重复字段', input: 'a|b|a\n[a]\n', expect: '2\n' },
    { name: '全空字段', input: '|||\n[]\n', expect: '4\n' },
    { name: '区分大小写', input: 'Abc|abc|Abc\n[abc]\n', expect: '1\n' },
    { name: '单个字段', input: 'abc\n[abc]\n', expect: '1\n' },
  ],
};

const P34 = {
  id: '34',
  set: 'exam',
  title: '整理一组可能重复的名称',
  points: 8,
  desc: '对一组名称去重，并按字典顺序（按 ASCII 码逐个比较，区分大小写）排序后输出。每个名称占一整行，行内空格也是名称的一部分，比较时区分大小写。',
  inputFmt: [
    '第一行是名称个数 n，1 ≤ n ≤ 60。',
    '随后 n 行，每行一个名称。名称由字母、数字和空格组成，首尾均无空格。',
  ],
  outputFmt: [
    '依次输出去掉重复项后的名称，每个名称占一行，名称内部连续的空格原样输出。',
    '输出后换行，无多余空行。',
  ],
  samples: [
    {
      input: '6\nBeam Lab\nLab\nBeam\nBeam Lab\nLab 2\nbeam\n',
      output: 'Beam\nBeam Lab\nLab\nLab 2\nbeam\n',
    },
  ],
  tests: [
    {
      name: '样例',
      input: '6\nBeam Lab\nLab\nBeam\nBeam Lab\nLab 2\nbeam\n',
      expect: 'Beam\nBeam Lab\nLab\nLab 2\nbeam\n',
    },
    {
      name: '基本去重排序',
      input: '3\nb\na\nb\n',
      expect: 'a\nb\n',
    },
    {
      name: '单个名称',
      input: '1\nSolo\n',
      expect: 'Solo\n',
    },
    {
      name: '数字与空格参与比较',
      input: '4\nLab 2\nLab 10\nLab 2\nlab\n',
      expect: 'Lab 10\nLab 2\nlab\n',
    },
    {
      name: '内部多个空格',
      input: '3\nA B\nA B\nA  B\n',
      expect: 'A  B\nA B\n',
    },
    {
      name: '大小写敏感',
      input: '3\nBeam\nbeam\nBeam\n',
      expect: 'Beam\nbeam\n',
    },
  ],
};

const P35 = {
  id: '35',
  set: 'exam',
  title: '调整批次顺序并修改记录',
  points: 11,
  desc: '把 n 批整数记录按输入顺序编号为 1 到 n。各批记录的条数可以不同。开始时，批次的访问顺序与编号顺序相同。依次执行两种操作：S a b 交换当前访问顺序中第 a 个位置与第 b 个位置上的批次；U p k x 把当前排在第 p 个位置的批次中第 k 条记录改为 x。批次编号由输入顺序决定。交换位置后，各批的编号仍与本批记录对应。修改记录后，按访问顺序查看和按原编号查看，看到的应该是同一份修改后的记录。',
  inputFmt: [
    '第一行是整数 n 和 q，分别表示批次数和操作数。1 ≤ n ≤ 60，0 ≤ q ≤ 200。',
    '随后 n 行，每行先给一个整数 m，表示本批次条数，1 ≤ m ≤ 100，接着给出本批的 m 个整数。',
    '最后输入 q 行操作，每行按上面的格式给出。访问位置和批内记录序号均从 1 开始，a 和 b 可以相等。k 在操作当前该批的记录范围内，x 在 -1000 到 1000 之间。',
  ],
  outputFmt: [
    '先输出一行 ORDER，随后按操作结束后的访问顺序输出 n 批记录。',
    '再输出一行 ORIGINAL，按原编号从小到大输出 n 批记录。',
    '每批占一行，先输出原编号，再输出本批的全部记录，所有数用一个空格分隔，行首和行尾均不加空格。',
    '每行末尾换行，无多余空行。',
  ],
  samples: [
    {
      input: '3 3\n2 7 8\n1 3\n3 4 5 6\nS 1 3\nU 1 3 9\nU 3 2 0\n',
      output: 'ORDER\n3 4 5 9\n2 3\n1 7 0\nORIGINAL\n1 7 0\n2 3\n3 4 5 9\n',
    },
  ],
  tests: [
    {
      name: '样例',
      input: '3 3\n2 7 8\n1 3\n3 4 5 6\nS 1 3\nU 1 3 9\nU 3 2 0\n',
      expect: 'ORDER\n3 4 5 9\n2 3\n1 7 0\nORIGINAL\n1 7 0\n2 3\n3 4 5 9\n',
    },
    {
      name: '无操作',
      input: '2 0\n2 1 2\n1 3\n',
      expect: 'ORDER\n1 1 2\n2 3\nORIGINAL\n1 1 2\n2 3\n',
    },
    {
      name: '只交换',
      input: '3 1\n2 1 2\n1 3\n1 5\nS 1 2\n',
      expect: 'ORDER\n2 3\n1 1 2\n3 5\nORIGINAL\n1 1 2\n2 3\n3 5\n',
    },
    {
      name: '交换与修改混合',
      input: '2 3\n2 1 2\n2 3 4\nU 2 2 9\nS 1 2\nU 1 1 -1\n',
      expect: 'ORDER\n2 -1 9\n1 1 2\nORIGINAL\n1 1 2\n2 -1 9\n',
    },
    {
      name: 's 相等位置',
      input: '2 2\n1 7\n2 8 9\nS 2 2\nU 1 1 5\n',
      expect: 'ORDER\n1 5\n2 8 9\nORIGINAL\n1 5\n2 8 9\n',
    },
    {
      name: '多次交换',
      input: '2 2\n1 1\n1 2\nS 1 2\nS 2 1\n',
      expect: 'ORDER\n1 1\n2 2\nORIGINAL\n1 1\n2 2\n',
    },
  ],
};

const ch7 = require('./problems-ch7.js');
const lab4 = require('./problems-lab4.js');
const ch8 = require('./problems-ch8.js');
const ch6 = require('./problems-ch6.js');
const past = require('./problems-past.js');

module.exports = [P31, P32, P33, P34, P35, ...ch6, ...ch7, ...lab4, ...ch8, ...past];
