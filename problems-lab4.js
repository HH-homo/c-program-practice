/* 第四次上机练习 · 指针 程序题 41~45 题库与测试数据 */

const P = (obj) => Object.assign({ set: 'lab4', points: 10 }, obj);

const Q41 = P({
  id: '41',
  nav: '41',
  title: '将字符串逆序存放',
  desc: '输入一行字符串到一个字符数组中，编写程序将其在该数组中逆序存放后输出。',
  inputFmt: [
    '一行字符串（不含空格，长度不超过 100）。',
  ],
  outputFmt: [
    '输出逆序后的字符串，单独一行。',
  ],
  samples: [
    { input: 'abcd\n', output: 'dcba\n' },
  ],
  tests: [
    { name: '样例', input: 'abcd\n', expect: 'dcba\n' },
    { name: '单个字符', input: 'a\n', expect: 'a\n' },
    { name: '英文单词', input: 'hello\n', expect: 'olleh\n' },
    { name: '数字串', input: '12345\n', expect: '54321\n' },
    { name: '大小写混合', input: 'AbCde\n', expect: 'edCbA\n' },
    { name: '偶数长度', input: 'xyzw\n', expect: 'wzyx\n' },
  ],
});

const Q42 = P({
  id: '42',
  nav: '42',
  title: '奇数在左、偶数在右（指针访问）',
  desc: '输入 N 个整数，要求使用指针访问数组元素。把奇数放在左边、偶数放在右边，偶数按从小到大顺序输出，奇数保持原来的先后顺序。',
  inputFmt: [
    '第一行是一个整数 N（0 < N < 20）。',
    '第二行是 N 个整数，用空格分隔。',
  ],
  outputFmt: [
    '输出一行：先输出所有奇数（保持原顺序），再输出所有偶数（从小到大），相邻两数用一个空格分隔。',
  ],
  samples: [
    { input: '8\n12 34 65 79 76 91 88 55\n', output: '65 79 91 55 12 34 76 88\n' },
  ],
  tests: [
    { name: '样例', input: '8\n12 34 65 79 76 91 88 55\n', expect: '65 79 91 55 12 34 76 88\n' },
    { name: '全奇数', input: '3\n3 1 7\n', expect: '3 1 7\n' },
    { name: '全偶数', input: '4\n8 2 6 4\n', expect: '2 4 6 8\n' },
    { name: '混合', input: '6\n5 2 9 4 1 8\n', expect: '5 9 1 2 4 8\n' },
    { name: '含 0 与重复偶数', input: '5\n0 7 0 3 2\n', expect: '7 3 0 0 2\n' },
    { name: '单个偶数', input: '1\n4\n', expect: '4\n' },
    { name: '单个奇数', input: '1\n5\n', expect: '5\n' },
  ],
});

const Q43 = P({
  id: '43',
  nav: '43',
  title: '单词按长度排序',
  desc: '输入一行包含若干单词的字符串，单词之间用空格分开，要求按单词长短从小到大的次序排序后形成新字符串输出。形成单词序列、排序、形成新串并输出请用不同的函数实现。',
  inputFmt: [
    '一行字符串，单词之间用一个或多个空格分隔，单词个数不超过 10，字符串长度不超过 200。',
  ],
  outputFmt: [
    '输出排序后的单词，单词之间用一个空格分隔，单独一行。',
  ],
  samples: [
    { input: 'a abc ab abcd\n', output: 'a ab abc abcd\n' },
  ],
  tests: [
    { name: '样例', input: 'a abc ab abcd\n', expect: 'a ab abc abcd\n' },
    { name: '长度交错', input: 'one three nine\n', expect: 'one nine three\n' },
    { name: '三词排序', input: 'banana kiwi fig\n', expect: 'fig kiwi banana\n' },
    { name: '另一组三词', input: 'alpha be char\n', expect: 'be char alpha\n' },
    { name: '单个单词', input: 'hello\n', expect: 'hello\n' },
    { name: '两个单词', input: 'world hi\n', expect: 'hi world\n' },
    { name: '长度递增', input: 'a bb ccc dddd eeeee ffffff ggggggg hhhhhhhh\n', expect: 'a bb ccc dddd eeeee ffffff ggggggg hhhhhhhh\n' },
    { name: '多个空格', input: 'aa  bbb c\n', expect: 'c aa bbb\n' },
  ],
});

const Q44 = P({
  id: '44',
  nav: '44',
  title: '五个单词按字典序排序',
  desc: '已知五个单词分别是 break、cat、apple、china、heat。请编写一个函数对这五个单词按字典顺序（字母顺序）从小到大排序并输出。本题要求真正实现排序算法，不能按顺序直接输出。',
  inputFmt: [
    '无输入。',
  ],
  outputFmt: [
    '输出排序后的五个单词，每个单词占一行。',
  ],
  samples: [
    { input: '', output: 'apple\nbreak\ncat\nchina\nheat\n' },
  ],
  tests: [
    { name: '固定五词', input: '', expect: 'apple\nbreak\ncat\nchina\nheat\n' },
  ],
});

const Q45 = P({
  id: '45',
  nav: '45',
  title: '提取字符串中的整数',
  desc: '输入一个字符串，其中有数字字符和非数字字符。将其中连续的数字字符作为一个整数，依次存放到数组 a 中（如 123 放到 a[0]，456 放到 a[1]……），统计共有多少个整数，并依次输出这些整数。',
  inputFmt: [
    '一行字符串（长度小于 50），可包含空格、字母、符号和数字。',
  ],
  outputFmt: [
    '每个整数占一行，按在原字符串中出现的顺序输出。不输出整数个数；没有整数时什么也不输出。',
  ],
  samples: [
    { input: 'a12b345 c 678\n', output: '12\n345\n678\n' },
  ],
  tests: [
    { name: '样例', input: 'a12b345 c 678\n', expect: '12\n345\n678\n' },
    { name: '题目示例', input: 'a123x456 17935? 098tab58374\n', expect: '123\n456\n17935\n98\n58374\n' },
    { name: '没有数字', input: 'abc def!\n', expect: '' },
    { name: '单个 0', input: 'x0y\n', expect: '0\n' },
    { name: '连续多位', input: 'n=12345;\n', expect: '12345\n' },
    { name: '多种分隔', input: 'a1 b22 c333\n', expect: '1\n22\n333\n' },
    { name: '前导零', input: 'x007y0080z\n', expect: '7\n80\n' },
    { name: '空格分隔', input: '12 345\n', expect: '12\n345\n' },
  ],
});

module.exports = [Q41, Q42, Q43, Q44, Q45];
