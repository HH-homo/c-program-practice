/* 第八章 结构和联合 · 习题 8 三、编程题 1~10 题库与测试数据 */

const P = (obj) => Object.assign({ set: 'ch8', points: 10 }, obj);

const Q1 = P({
  id: '8-1',
  nav: '1',
  title: '定义并输出职工信息',
  desc: '定义一个结构体变量，其成员项包括工作证号、姓名、工龄、职务、工资。通过键盘输入这些具体数据，再进行打印输出。',
  inputFmt: [
    '一行 5 项：工作证号 姓名 工龄 职务 工资。',
    '姓名和职务不含空格；工资为实数。',
  ],
  outputFmt: [
    '输出一行：工作证号 姓名 工龄 职务 工资，用单个空格分隔，工资保留两位小数。',
  ],
  samples: [
    { input: '1001 Zhang 8 Engineer 8500.50\n', output: '1001 Zhang 8 Engineer 8500.50\n' },
  ],
  tests: [
    { name: '样例', input: '1001 Zhang 8 Engineer 8500.50\n', expect: '1001 Zhang 8 Engineer 8500.50\n' },
    { name: '普通职工', input: '2002 Li 3 Clerk 4500.00\n', expect: '2002 Li 3 Clerk 4500.00\n' },
    { name: '高工龄', input: '3003 Wang 25 Manager 12000.75\n', expect: '3003 Wang 25 Manager 12000.75\n' },
  ],
});

const Q2 = P({
  id: '8-2',
  nav: '2',
  title: '统计职工总工资和平均工资',
  desc: '按上一题的结构体类型定义一个含有 N 名职工的结构体数组，计算这 N 名职工的总工资和平均工资。',
  inputFmt: [
    '第一行是职工人数 N（1 ≤ N ≤ 50）。',
    '随后 N 行，每行：工作证号 姓名 工龄 职务 工资。',
  ],
  outputFmt: [
    '输出一行两个实数，用单个空格分隔：总工资、平均工资，均保留两位小数。',
  ],
  samples: [
    {
      input: '3\n1001 Zhang 8 Engineer 8500.50\n1002 Li 3 Clerk 4500.00\n1003 Wang 20 Manager 12000.75\n',
      output: '25001.25 8333.75\n',
    },
  ],
  tests: [
    {
      name: '样例',
      input: '3\n1001 Zhang 8 Engineer 8500.50\n1002 Li 3 Clerk 4500.00\n1003 Wang 20 Manager 12000.75\n',
      expect: '25001.25 8333.75\n',
    },
    { name: '单个职工', input: '1\n1001 A 5 X 3000.00\n', expect: '3000.00 3000.00\n' },
    { name: '小数相加', input: '2\n1 A 1 X 1000.10\n2 B 2 Y 2000.20\n', expect: '3000.30 1500.15\n' },
    { name: '四名职工', input: '4\n1 A 1 X 1000\n2 B 2 Y 2000\n3 C 3 Z 3000\n4 D 4 W 4000\n', expect: '10000.00 2500.00\n' },
  ],
});

const Q3 = P({
  id: '8-3',
  nav: '3',
  title: '女性考生中成绩最高者',
  desc: '有 N 名考生，每个考生的数据包括考生号、姓名、性别和成绩。要求用指针方法找出女性考生中成绩最高的考生并输出。性别为 M 表示男、F 表示女；成绩并列时取最先出现者。',
  inputFmt: [
    '第一行是考生人数 N（1 ≤ N ≤ 50）。',
    '随后 N 行：考生号 姓名 性别 成绩。',
  ],
  outputFmt: [
    '输出一行：考生号 姓名 成绩，成绩保留两位小数。',
    '若没有女性考生，输出 NONE。',
  ],
  samples: [
    {
      input: '4\nC001 Zhang M 88.5\nC002 Li F 92.25\nC003 Wang F 95.0\nC004 Zhao F 92.25\n',
      output: 'C003 Wang 95.00\n',
    },
  ],
  tests: [
    {
      name: '样例',
      input: '4\nC001 Zhang M 88.5\nC002 Li F 92.25\nC003 Wang F 95.0\nC004 Zhao F 92.25\n',
      expect: 'C003 Wang 95.00\n',
    },
    { name: '并列取先出现', input: '3\n1 A F 80\n2 B F 80\n3 C M 99\n', expect: '1 A 80.00\n' },
    { name: '没有女性', input: '2\n1 A M 90\n2 B M 85\n', expect: 'NONE\n' },
    { name: '只有一名女性', input: '1\n1 A F 60.5\n', expect: '1 A 60.50\n' },
    { name: '男性成绩更高', input: '2\n1 A M 99.9\n2 B F 77.7\n', expect: '2 B 77.70\n' },
  ],
});

const Q4 = P({
  id: '8-4',
  nav: '4',
  title: '班级成绩登记与名次表',
  desc: '建立学生班成绩登记表，包含班号、总人数、制表日期和每个学生的学号、姓名、四门课程成绩。统计每个学生四门课程的平均成绩，再按平均成绩从高到低输出学号、姓名、平均成绩和名次。平均成绩保留两位小数；平均成绩相同者名次相同，后续名次跳过（如 1、2、2、4）；平均成绩相同时保持输入顺序。',
  inputFmt: [
    '第一行：班号 总人数 N 制表日期（三个字段，无空格）。',
    '随后 N 行：学号 姓名 四门课程成绩。',
  ],
  outputFmt: [
    '按平均成绩从高到低输出 N 行，每行：学号 姓名 平均成绩 名次。',
    '平均成绩保留两位小数。',
  ],
  samples: [
    {
      input: 'C01 4 2026-12-16\n1001 Zhang 90 85 80 75\n1002 Li 70 80 90 100\n1003 Wang 90 85 80 75\n1004 Zhao 60 60 60 60\n',
      output: '1002 Li 85.00 1\n1001 Zhang 82.50 2\n1003 Wang 82.50 2\n1004 Zhao 60.00 4\n',
    },
  ],
  tests: [
    {
      name: '样例',
      input: 'C01 4 2026-12-16\n1001 Zhang 90 85 80 75\n1002 Li 70 80 90 100\n1003 Wang 90 85 80 75\n1004 Zhao 60 60 60 60\n',
      expect: '1002 Li 85.00 1\n1001 Zhang 82.50 2\n1003 Wang 82.50 2\n1004 Zhao 60.00 4\n',
    },
    {
      name: '三人不同分',
      input: 'C02 3 2026-01-01\n1 A 100 100 100 100\n2 B 90 90 90 90\n3 C 80 80 80 80\n',
      expect: '1 A 100.00 1\n2 B 90.00 2\n3 C 80.00 3\n',
    },
    {
      name: '全部并列',
      input: 'C03 3 2026-02-02\n1 A 70 70 70 70\n2 B 70 70 70 70\n3 C 70 70 70 70\n',
      expect: '1 A 70.00 1\n2 B 70.00 1\n3 C 70.00 1\n',
    },
    {
      name: '小数平均',
      input: 'C04 3 2026-03-03\n1 A 91.5 82.25 73.75 64.5\n2 B 80 80 80 80\n3 C 60 70 80 90\n',
      expect: '2 B 80.00 1\n1 A 78.00 2\n3 C 75.00 3\n',
    },
  ],
});

const Q5 = P({
  id: '8-5',
  nav: '5',
  title: '最高分与不及格人数统计',
  desc: '在上一题的成绩表基础上增加功能：(1) 找出平均成绩的最高分，输出所有平均成绩等于最高分的学生（按输入顺序）；(2) 统计平均成绩在 60 分以下（不包含 60）的学生人数，并输出这些学生的学号、姓名和平均成绩。要求功能 1 和功能 2 分别定义成函数。',
  inputFmt: [
    '第一行：班号 总人数 N 制表日期。',
    '随后 N 行：学号 姓名 四门课程成绩。',
  ],
  outputFmt: [
    '先输出上一题格式的成绩名次表；',
    '然后输出一行 MAX，再按输入顺序输出平均成绩最高的所有学生，每行：学号 姓名 平均成绩；',
    '再输出一行 BELOW 人数，随后按输入顺序输出平均成绩低于 60 的学生，每行：学号 姓名 平均成绩。',
  ],
  samples: [
    {
      input: 'C01 4 2026-12-16\n1001 Zhang 90 85 80 75\n1002 Li 70 80 90 100\n1003 Wang 50 50 50 50\n1004 Zhao 90 85 80 75\n',
      output: '1002 Li 85.00 1\n1001 Zhang 82.50 2\n1004 Zhao 82.50 2\n1003 Wang 50.00 4\nMAX\n1002 Li 85.00\nBELOW 1\n1003 Wang 50.00\n',
    },
  ],
  tests: [
    {
      name: '样例',
      input: 'C01 4 2026-12-16\n1001 Zhang 90 85 80 75\n1002 Li 70 80 90 100\n1003 Wang 50 50 50 50\n1004 Zhao 90 85 80 75\n',
      expect: '1002 Li 85.00 1\n1001 Zhang 82.50 2\n1004 Zhao 82.50 2\n1003 Wang 50.00 4\nMAX\n1002 Li 85.00\nBELOW 1\n1003 Wang 50.00\n',
    },
    {
      name: '无人不及格',
      input: 'C02 2 2026-01-01\n1 A 90 90 90 90\n2 B 60 60 60 60\n',
      expect: '1 A 90.00 1\n2 B 60.00 2\nMAX\n1 A 90.00\nBELOW 0\n',
    },
    {
      name: '最高分并列',
      input: 'C03 3 2026-02-02\n1 A 95 95 95 95\n2 B 95 95 95 95\n3 C 40 40 40 40\n',
      expect: '1 A 95.00 1\n2 B 95.00 1\n3 C 40.00 3\nMAX\n1 A 95.00\n2 B 95.00\nBELOW 1\n3 C 40.00\n',
    },
  ],
});

const Q6 = P({
  id: '8-6',
  nav: '6',
  title: '删除链表中相同学号的节点',
  desc: '有两个链表 a 和 b，节点中包含学号和姓名。从链表 a 中删去与链表 b 中有相同学号的那些节点，其余节点保持原来的顺序。',
  inputFmt: [
    '第一行 n1，随后 n1 行是链表 a 的节点：学号 姓名。',
    '接着一行 n2，随后 n2 行是链表 b 的节点：学号 姓名。',
    '学号和姓名不含空格。',
  ],
  outputFmt: [
    '按原顺序输出链表 a 中剩余节点，每行：学号 姓名。',
    '若全部删除，输出 EMPTY。',
  ],
  samples: [
    {
      input: '5\n101 A\n102 B\n103 C\n104 D\n105 E\n3\n102 X\n104 Y\n106 Z\n',
      output: '101 A\n103 C\n105 E\n',
    },
  ],
  tests: [
    {
      name: '样例',
      input: '5\n101 A\n102 B\n103 C\n104 D\n105 E\n3\n102 X\n104 Y\n106 Z\n',
      expect: '101 A\n103 C\n105 E\n',
    },
    { name: '全部删除', input: '2\n1 A\n2 B\n2\n1 X\n2 Y\n', expect: 'EMPTY\n' },
    { name: '没有相同学号', input: '2\n1 A\n2 B\n1\n3 C\n', expect: '1 A\n2 B\n' },
    { name: 'a 中重复学号', input: '4\n1 A\n2 B\n1 C\n3 D\n1\n1 X\n', expect: '2 B\n3 D\n' },
    { name: 'a 为空', input: '0\n1\n1 A\n', expect: 'EMPTY\n' },
  ],
});

const Q7 = P({
  id: '8-7',
  nav: '7',
  title: '链表逆序',
  desc: '将一个链表按逆序排列，即将链头当链尾、链尾当链头。',
  inputFmt: [
    '第一行 n（0 ≤ n ≤ 100），随后 n 行：学号 姓名。',
  ],
  outputFmt: [
    '按逆序后的顺序输出链表，每行：学号 姓名。',
    'n 为 0 时不输出内容。',
  ],
  samples: [
    { input: '3\n1 A\n2 B\n3 C\n', output: '3 C\n2 B\n1 A\n' },
  ],
  tests: [
    { name: '样例', input: '3\n1 A\n2 B\n3 C\n', expect: '3 C\n2 B\n1 A\n' },
    { name: '单个节点', input: '1\n1 A\n', expect: '1 A\n' },
    { name: '空链表', input: '0\n', expect: '' },
    { name: '五个节点', input: '5\n1 A\n2 B\n3 C\n4 D\n5 E\n', expect: '5 E\n4 D\n3 C\n2 B\n1 A\n' },
  ],
});

const Q8 = P({
  id: '8-8',
  nav: '8',
  title: '考生人员情况登记表',
  desc: '建立考生人员情况登记表：学生证号（无符号整型）、姓名（字符数组）、性别（字符，M 为男、W 为女）、出生日期（结构类型，含年、月、日）。输入 3 名考生的数据并打印输出。',
  inputFmt: [
    '共 3 行，每行：学生证号 姓名 性别 出生年 出生月 出生日。',
  ],
  outputFmt: [
    '输出 3 行，每行：学生证号 姓名 性别 出生日期，日期格式为 yyyy-mm-dd，月和日不足两位时前面补 0。',
  ],
  samples: [
    {
      input: '2026001 Zhang M 2007 3 5\n2026002 Li W 2007 11 20\n2026003 Wang M 2006 9 1\n',
      output: '2026001 Zhang M 2007-03-05\n2026002 Li W 2007-11-20\n2026003 Wang M 2006-09-01\n',
    },
  ],
  tests: [
    {
      name: '样例',
      input: '2026001 Zhang M 2007 3 5\n2026002 Li W 2007 11 20\n2026003 Wang M 2006 9 1\n',
      expect: '2026001 Zhang M 2007-03-05\n2026002 Li W 2007-11-20\n2026003 Wang M 2006-09-01\n',
    },
    {
      name: '另一组考生',
      input: '1 A W 2000 12 31\n2 B M 2001 1 1\n3 C W 1999 6 15\n',
      expect: '1 A W 2000-12-31\n2 B M 2001-01-01\n3 C W 1999-06-15\n',
    },
    {
      name: '日期补零',
      input: '10 X M 2005 2 3\n20 Y W 2005 10 9\n30 Z M 2005 12 10\n',
      expect: '10 X M 2005-02-03\n20 Y W 2005-10-09\n30 Z M 2005-12-10\n',
    },
  ],
});

const Q9 = P({
  id: '8-9',
  nav: '9',
  title: '计算学期天数（闰年）',
  desc: '应用结构体 struct Date { int day; int month; int year; int yearday; char month_name[4]; };，编写函数 day_of_year(struct Date *pd) 计算某日在本年中是第几天。闰年规则：能被 4 整除且不能被 100 整除，或能被 400 整除。输入两个同一年份的日期，输出各自在本年中的天数及两天数之差。',
  inputFmt: [
    '两行，每行：年 月 日。两个日期在同一年。',
  ],
  outputFmt: [
    '输出三行：第一个日期在本年中的第几天、第二个日期在本年中的第几天、两者之差（第二个减第一个）。',
  ],
  samples: [
    { input: '2001 2 12\n2001 7 6\n', output: '43\n187\n144\n' },
  ],
  tests: [
    { name: '样例', input: '2001 2 12\n2001 7 6\n', expect: '43\n187\n144\n' },
    { name: '闰年末', input: '2000 1 1\n2000 12 31\n', expect: '1\n366\n365\n' },
    { name: '闰年二月后', input: '2000 2 29\n2000 3 1\n', expect: '60\n61\n1\n' },
    { name: '百年非闰年', input: '1900 2 28\n1900 3 1\n', expect: '59\n60\n1\n' },
    { name: '四百年闰年', input: '2004 2 29\n2004 3 1\n', expect: '60\n61\n1\n' },
  ],
});

const Q10 = P({
  id: '8-10',
  nav: '10',
  title: '工资发放钞票数',
  desc: '公司有若干名员工，每名员工有姓名、性别、工龄、工资。输入员工档案信息，对工龄大于 20 年且工资高于 5000 元的男员工，输出其信息和工资发放的各种钞票张数。工资为整数，钞票面额为 100、50、20、10、5、1 元，要求钞票张数最少。要求输入和输出分别用不同的函数实现。',
  inputFmt: [
    '第一行 n（1 ≤ n ≤ 100）。',
    '随后 n 行：姓名 性别 工龄 工资。性别为 M（男）或 F（女）；工龄和工资为整数。',
  ],
  outputFmt: [
    '按输入顺序，每名符合条件的男员工输出一行：姓名 工龄 工资 n100 n50 n20 n10 n5 n1，其中 n100~n1 为 100、50、20、10、5、1 元钞票的张数，用单个空格分隔。',
    '没有符合条件的员工时输出 NONE。',
  ],
  samples: [
    {
      input: '4\nZhangsan M 25 5386\nLisi M 21 5000\nWangwu F 30 8000\nZhaoliu M 18 7000\n',
      output: 'Zhangsan 25 5386 53 1 1 1 1 1\n',
    },
  ],
  tests: [
    {
      name: '样例',
      input: '4\nZhangsan M 25 5386\nLisi M 21 5000\nWangwu F 30 8000\nZhaoliu M 18 7000\n',
      expect: 'Zhangsan 25 5386 53 1 1 1 1 1\n',
    },
    {
      name: '无人符合条件',
      input: '3\nA M 20 6000\nB M 25 5000\nC F 30 9000\n',
      expect: 'NONE\n',
    },
    {
      name: '钞票组合',
      input: '1\nZhao M 30 5234\n',
      expect: 'Zhao 30 5234 52 0 1 1 0 4\n',
    },
    {
      name: '多名符合',
      input: '3\nA M 21 5001\nB M 35 6000\nC F 40 10000\n',
      expect: 'A 21 5001 50 0 0 0 0 1\nB 35 6000 60 0 0 0 0 0\n',
    },
  ],
});

module.exports = [Q1, Q2, Q3, Q4, Q5, Q6, Q7, Q8, Q9, Q10];
