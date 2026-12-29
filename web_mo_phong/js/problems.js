// Ngân hàng đề thi Code PTIT (đầy đủ toàn bộ bài từ bộ đề PDF & ảnh người dùng cung cấp)
// Mỗi bài có test ví dụ (hiển thị) + test ẩn (chấm điểm tự động AC/WA/TLE/RE)
import { EXTRA_SINH_QUAYLUI } from './problems_extra_sinh.js?v=16';
import { EXTRA_DSA_ALL } from './problems_extra_dsa.js?v=16';
import { HIDDEN_TESTS } from './hidden_tests.js?v=16';
import { FULL_STATEMENTS_A } from './full_statements_a.js?v=16';
import { FULL_STATEMENTS_B } from './full_statements_b.js?v=16';

export const PROBLEM_TOPICS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'sinh', label: 'Sinh kế tiếp' },
  { id: 'quaylui', label: 'Quay lui - Tối ưu' },
  { id: 'stack', label: 'Ngăn xếp (Stack)' },
  { id: 'queue', label: 'Hàng đợi (Queue)' },
  { id: 'tree', label: 'Cây nhị phân' },
  { id: 'dp', label: 'DP & Đề thi' }
];

export const PROBLEMS = [
  // ===================== SINH KẾ TIẾP =====================
  {
    code: 'DSA_P001',
    title: 'TỔ HỢP “NGƯỢC”',
    topic: 'sinh',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Liệt kê tất cả các tổ hợp chập K của N số nguyên dương đầu tiên theo thứ tự ngược (tức là thứ tự giảm dần).',
    inputDesc: 'Dòng đầu ghi số bộ test T (T < 10).\nMỗi bộ test viết trên một dòng 2 số N và K (1 < K < N < 20).',
    outputDesc: 'Với mỗi bộ test, ghi lần lượt các tổ hợp theo thứ tự ngược. Mỗi tổ hợp trên một dòng.',
    samples: [
      {
        input: '1\n5 3',
        output: '3 4 5\n2 4 5\n2 3 5\n2 3 4\n1 4 5\n1 3 5\n1 3 4\n1 2 5\n1 2 4\n1 2 3'
      }
    ],
    tests: [
      { input: '1\n5 3', output: '3 4 5\n2 4 5\n2 3 5\n2 3 4\n1 4 5\n1 3 5\n1 3 4\n1 2 5\n1 2 4\n1 2 3', isSample: true },
      { input: '1\n4 2', output: '3 4\n2 4\n2 3\n1 4\n1 3\n1 2' },
      { input: '2\n3 2\n4 3', output: '2 3\n1 3\n1 2\n2 3 4\n1 3 4\n1 2 4\n1 2 3' }
    ]
  },
  {
    code: 'DSA_P002',
    title: 'LIỆT KÊ HOÁN VỊ - 1',
    topic: 'sinh',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho số nguyên dương N. Liệt kê các hoán vị của N số tự nhiên đầu tiên theo thứ tự từ điển tăng dần, kèm số thứ tự tính từ 1.',
    inputDesc: 'Chỉ có 1 dòng ghi số N (1 < N < 10).',
    outputDesc: 'Ghi ra các hoán vị kèm số thứ tự theo dạng "k: x1 x2 ... xN".',
    samples: [
      {
        input: '3',
        output: '1: 1 2 3\n2: 1 3 2\n3: 2 1 3\n4: 2 3 1\n5: 3 1 2\n6: 3 2 1'
      }
    ],
    tests: [
      { input: '3', output: '1: 1 2 3\n2: 1 3 2\n3: 2 1 3\n4: 2 3 1\n5: 3 1 2\n6: 3 2 1', isSample: true },
      { input: '2', output: '1: 1 2\n2: 2 1' }
    ]
  },
  {
    code: 'DSA_P003',
    title: 'MÃ SỐ',
    topic: 'sinh',
    difficulty: 'Trung bình',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Để gán mã cho các máy tính phòng thực hành A3 PTIT, người ta dùng mã gồm 2*N ký tự:\n- N ký tự đầu là hoán vị của N chữ cái in hoa đầu tiên tính từ A.\n- N ký tự sau là các chữ số bất kỳ từ 1 đến N (có thể trùng nhau).',
    inputDesc: 'Chỉ có duy nhất số N (1 < N < 6).',
    outputDesc: 'Ghi lần lượt các mã khác nhau theo thứ tự từ điển, mỗi mã trên một dòng.',
    samples: [
      {
        input: '2',
        output: 'AB11\nAB12\nAB21\nAB22\nBA11\nBA12\nBA21\nBA22'
      }
    ],
    tests: [
      { input: '2', output: 'AB11\nAB12\nAB21\nAB22\nBA11\nBA12\nBA21\nBA22', isSample: true }
    ]
  },
  {
    code: 'DSA_P004',
    title: 'TỔNG CÁC SỐ TỰ NHIÊN',
    topic: 'sinh',
    difficulty: 'Trung bình',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho số nguyên dương N. Liệt kê tất cả các cách phân tích N thành tổng các số tự nhiên nhỏ hơn hoặc bằng N (không tính thứ tự khác nhau).',
    inputDesc: 'Dòng đầu là số lượng test T (1 ≤ T ≤ 10).\nMỗi bộ test là một số nguyên N (1 ≤ N ≤ 10).',
    outputDesc: 'Dòng đầu là số lượng cách phân tích. Dòng tiếp theo liệt kê đáp án dạng (a b c) cách nhau dấu cách.',
    samples: [
      {
        input: '2\n4\n5',
        output: '5\n(4) (3 1) (2 2) (2 1 1) (1 1 1 1)\n7\n(5) (4 1) (3 2) (3 1 1) (2 2 1) (2 1 1 1) (1 1 1 1 1)'
      }
    ],
    tests: [
      { input: '2\n4\n5', output: '5\n(4) (3 1) (2 2) (2 1 1) (1 1 1 1)\n7\n(5) (4 1) (3 2) (3 1 1) (2 2 1) (2 1 1 1) (1 1 1 1 1)', isSample: true },
      { input: '1\n3', output: '3\n(3) (2 1) (1 1 1)' }
    ]
  },
  {
    code: 'DSA_P015',
    title: 'LIỆT KÊ HOÁN VỊ - 2',
    topic: 'sinh',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho hai số N và M (0 < M ≤ N < 10). Liệt kê tất cả các hoán vị của N số nguyên dương đầu tiên mà số M luôn đứng cuối, theo thứ tự từ điển.',
    inputDesc: 'Chỉ có 1 dòng ghi 2 số N và M.',
    outputDesc: 'Mỗi hoán vị trên 1 dòng, các số cách nhau 1 dấu cách.',
    samples: [
      {
        input: '4 2',
        output: '1 3 4 2\n1 4 3 2\n3 1 4 2\n3 4 1 2\n4 1 3 2\n4 3 1 2'
      }
    ],
    tests: [
      { input: '4 2', output: '1 3 4 2\n1 4 3 2\n3 1 4 2\n3 4 1 2\n4 1 3 2\n4 3 1 2', isSample: true },
      { input: '3 1', output: '2 3 1\n3 2 1' }
    ]
  },
  {
    code: 'XA01',
    title: 'LIỆT KÊ HOÁN VỊ 1 (M ĐỨNG ĐẦU)',
    topic: 'sinh',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho hai số N và M với 0 < M ≤ N < 10. Liệt kê các hoán vị của N số nguyên dương đầu tiên mà số M luôn đứng đầu, theo thứ tự từ điển.',
    inputDesc: 'Chỉ có 1 dòng ghi 2 số N và M.',
    outputDesc: 'Mỗi hoán vị trên 1 dòng, các số cách nhau 1 dấu cách.',
    samples: [
      {
        input: '4 2',
        output: '2 1 3 4\n2 1 4 3\n2 3 1 4\n2 3 4 1\n2 4 1 3\n2 4 3 1'
      }
    ],
    tests: [
      { input: '4 2', output: '2 1 3 4\n2 1 4 3\n2 3 1 4\n2 3 4 1\n2 4 1 3\n2 4 3 1', isSample: true },
      { input: '3 3', output: '3 1 2\n3 2 1' }
    ]
  },
  {
    code: 'DSA_P017',
    title: 'SỐ LỘC PHÁT',
    topic: 'sinh',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Số lộc phát là số chỉ có hai chữ số 6 và 8. Cho số tự nhiên N (≤ 12), liệt kê tất cả các số lộc phát độ dài đúng bằng N theo thứ tự tăng dần.',
    inputDesc: 'Dòng đầu là T (1 ≤ T ≤ 10).\nMỗi bộ test là một số tự nhiên N.',
    outputDesc: 'Với mỗi test in 2 dòng:\n- Dòng 1: số lượng số lộc phát.\n- Dòng 2: các số lộc phát cách nhau dấu cách.',
    samples: [
      {
        input: '2\n2\n3',
        output: '4\n66 68 86 88\n8\n666 668 686 688 866 868 886 888'
      }
    ],
    tests: [
      { input: '2\n2\n3', output: '4\n66 68 86 88\n8\n666 668 686 688 866 868 886 888', isSample: true },
      { input: '1\n1', output: '2\n6 8' }
    ]
  },
  {
    code: 'DSA_P021',
    title: 'XÂU AB',
    topic: 'sinh',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Xâu AB là xâu chỉ gồm ký tự A hoặc B. Liệt kê tất cả các xâu AB có độ dài n theo thứ tự từ điển, cách nhau 1 dấu phẩy.',
    inputDesc: 'Dòng đầu là số bộ test T.\nMỗi bộ test là số tự nhiên n (1 ≤ n ≤ 10).',
    outputDesc: 'Mỗi test trên 1 dòng, các xâu cách nhau bởi dấu phẩy (,).',
    samples: [
      {
        input: '2\n2\n3',
        output: 'AA,AB,BA,BB\nAAA,AAB,ABA,ABB,BAA,BAB,BBA,BBB'
      }
    ],
    tests: [
      { input: '2\n2\n3', output: 'AA,AB,BA,BB\nAAA,AAB,ABA,ABB,BAA,BAB,BBA,BBB', isSample: true },
      { input: '1\n1', output: 'A,B' }
    ]
  },
  {
    code: 'DSA_P023',
    title: 'TỔ HỢP CÓ THỨ TỰ NGUYÊN TỐ',
    topic: 'sinh',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Đánh số thứ tự tất cả các tổ hợp chập K của N từ 1 đến C(N, K). Hãy liệt kê các tổ hợp có thứ tự là số nguyên tố.',
    inputDesc: 'Chỉ có 1 dòng ghi N và K (1 < K < N < 20).',
    outputDesc: 'Mỗi tổ hợp thỏa mãn trên 1 dòng theo mẫu "stt: x1 x2 ... xK".',
    samples: [
      {
        input: '5 3',
        output: '2: 1 2 4\n3: 1 2 5\n5: 1 3 5\n7: 2 3 4'
      }
    ],
    tests: [
      { input: '5 3', output: '2: 1 2 4\n3: 1 2 5\n5: 1 3 5\n7: 2 3 4', isSample: true },
      { input: '4 2', output: '2: 1 3\n3: 1 4\n5: 2 4' }
    ]
  },
  {
    code: 'DSA_P031',
    title: 'HOÁN VỊ NGƯỢC',
    topic: 'sinh',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho số nguyên dương N. Liệt kê tất cả các hoán vị của 1..N theo thứ tự ngược, cách nhau bởi dấu phẩy.',
    inputDesc: 'Dòng đầu là T.\nMỗi test là số nguyên N (1 ≤ N ≤ 10).',
    outputDesc: 'Mỗi test trên 1 dòng, các hoán vị cách nhau dấu phẩy.',
    samples: [
      {
        input: '2\n2\n3',
        output: '21,12\n321,312,231,213,132,123'
      }
    ],
    tests: [
      { input: '2\n2\n3', output: '21,12\n321,312,231,213,132,123', isSample: true }
    ]
  },
  {
    code: 'DSA_P117',
    title: 'XÂU NHỊ PHÂN CHẴN',
    topic: 'sinh',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Một dãy bít 0-1 được gọi là xâu nhị phân chẵn nếu số lượng số 1 là số chẵn (kể cả 0 số 1). Liệt kê theo thứ tự từ điển.',
    inputDesc: 'Chỉ có 1 số n (2 < n < 16).',
    outputDesc: 'Mỗi xâu trên 1 dòng, các bít cách nhau 1 dấu cách.',
    samples: [
      {
        input: '4',
        output: '0 0 0 0\n0 0 1 1\n0 1 0 1\n0 1 1 0\n1 0 0 1\n1 0 1 0\n1 1 0 0\n1 1 1 1'
      }
    ],
    tests: [
      { input: '4', output: '0 0 0 0\n0 0 1 1\n0 1 0 1\n0 1 1 0\n1 0 0 1\n1 0 1 0\n1 1 0 0\n1 1 1 1', isSample: true },
      { input: '3', output: '0 0 0\n0 1 1\n1 0 1\n1 1 0' }
    ]
  },
  {
    code: 'DSA_P118',
    title: 'TỔ HỢP CHẴN',
    topic: 'sinh',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho hai số n và k (k < n). Một tổ hợp chập k của n số nguyên dương đầu tiên là tổ hợp chẵn nếu tổng các giá trị trong tổ hợp là số chẵn.',
    inputDesc: '1 dòng ghi n và k (1 < k < n < 16).',
    outputDesc: 'Mỗi tổ hợp chẵn trên 1 dòng theo thứ tự từ điển.',
    samples: [
      {
        input: '5 3',
        output: '1 2 3\n1 2 5\n1 3 4\n1 4 5\n2 3 5\n3 4 5'
      }
    ],
    tests: [
      { input: '5 3', output: '1 2 3\n1 2 5\n1 3 4\n1 4 5\n2 3 5\n3 4 5', isSample: true },
      { input: '4 2', output: '1 3\n2 4' }
    ]
  },
  {
    code: 'BS0101',
    title: 'TỔ HỢP NGUYÊN TỐ',
    topic: 'sinh',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Liệt kê các tổ hợp chập K của N số nguyên dương đầu tiên sao cho tổng các số trong tổ hợp là một số nguyên tố.',
    inputDesc: 'Chỉ có 1 dòng ghi N và K (2 < N < 30; 1 < K < N).',
    outputDesc: 'Mỗi tổ hợp thỏa mãn trên 1 dòng theo thứ tự từ điển.',
    samples: [
      {
        input: '5 3',
        output: '1 2 4\n2 4 5'
      }
    ],
    tests: [
      { input: '5 3', output: '1 2 4\n2 4 5', isSample: true },
      { input: '4 2', output: '1 2\n1 4\n2 3\n3 4' }
    ]
  },
  {
    code: 'DSA_P495',
    title: 'TỔ HỢP ƯU TIÊN CHẴN',
    topic: 'sinh',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Liệt kê các tổ hợp chập K của N số tự nhiên đầu tiên sao cho số lượng số chẵn trong tổ hợp nhiều hơn số lượng số lẻ.',
    inputDesc: '1 dòng ghi N và K (1 < K < N < 20).',
    outputDesc: 'Mỗi tổ hợp trên 1 dòng theo thứ tự từ điển.',
    samples: [
      {
        input: '5 3',
        output: '1 2 4\n2 3 4\n2 4 5'
      }
    ],
    tests: [
      { input: '5 3', output: '1 2 4\n2 3 4\n2 4 5', isSample: true }
    ]
  },
  {
    code: 'DSA_P500',
    title: 'TỔ HỢP XA CÁCH',
    topic: 'sinh',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Một tổ hợp chập K của N được gọi là "xa cách" nếu tổng khoảng cách giữa các số cạnh nhau lớn hơn K (ví dụ 1 2 5 có tổng |2-1| + |5-2| = 4).',
    inputDesc: '1 dòng ghi N và K (1 < K < N < 20).',
    outputDesc: 'Mỗi tổ hợp thỏa mãn trên 1 dòng theo thứ tự từ điển.',
    samples: [
      {
        input: '6 3',
        output: '1 2 5\n1 2 6\n1 3 5\n1 3 6\n1 4 5\n1 4 6\n1 5 6\n2 3 6\n2 4 6\n2 5 6'
      }
    ],
    tests: [
      { input: '6 3', output: '1 2 5\n1 2 6\n1 3 5\n1 3 6\n1 4 5\n1 4 6\n1 5 6\n2 3 6\n2 4 6\n2 5 6', isSample: true }
    ]
  },

  // ===================== QUAY LUI - TỐI ƯU =====================
  {
    code: 'DSA_P066',
    title: 'CÂN BẰNG',
    topic: 'quaylui',
    difficulty: 'Khó',
    timeLimit: '2s',
    memoryLimit: '65536 KB',
    desc: 'Công viên PTIT có trò đu quay 4 góc, mỗi góc ngồi tối đa 3 người. Có đúng 12 người chơi. Hãy chia thành 4 nhóm 3 người sao cho chênh lệch giữa tổng khối lượng nhóm nặng nhất và nhẹ nhất là nhỏ nhất.',
    inputDesc: 'Gồm 12 số nguyên là khối lượng của 12 người chơi (giá trị ≤ 10^6).',
    outputDesc: 'In ra giá trị chênh lệch ít nhất.',
    samples: [
      {
        input: '2 3 4\n5 6 7 8 9 10\n11 12 13',
        output: '1'
      }
    ],
    tests: [
      { input: '2 3 4\n5 6 7 8 9 10\n11 12 13', output: '1', isSample: true }
    ]
  },

  // ===================== NGĂN XẾP (STACK) =====================
  {
    code: 'DSA_P061',
    title: 'KIỂM TRA CÁC CẶP DẤU NGOẶC',
    topic: 'stack',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho biểu thức được tạo bởi các cặp dấu ngoặc (), [], {}. Hãy kiểm tra xem biểu thức có đúng quy tắc đóng mở ngoặc hay không.',
    inputDesc: 'Dòng đầu là số lượng test T.\nMỗi dòng sau là một xâu ngoặc.',
    outputDesc: 'Mỗi test in "true" nếu hợp lệ, ngược lại in "false".',
    samples: [
      {
        input: '2\n[()]{}{[()()]()}\n[(])',
        output: 'true\nfalse'
      }
    ],
    tests: [
      { input: '2\n[()]{}{[()()]()}\n[(])', output: 'true\nfalse', isSample: true },
      { input: '3\n((()))\n([)]\n{}[]()', output: 'true\nfalse\ntrue' }
    ]
  },
  {
    code: 'DSA_P052',
    title: 'ĐÁNH SỐ THỨ TỰ CẶP DẤU NGOẶC',
    topic: 'stack',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho một biểu thức ngoặc đúng. Hãy viết chương trình đánh số thứ tự các cặp dấu ngoặc đơn ( và ) theo thứ tự xuất hiện tính từ 1.',
    inputDesc: 'Dòng đầu là số bộ test T.\nMỗi test là một biểu thức số học trên một dòng.',
    outputDesc: 'Với mỗi test, in thứ tự các dấu ngoặc cách nhau 1 dấu cách.',
    samples: [
      {
        input: '2\n(a+(b*c))+(d/e)\n((())(()))',
        output: '1 2 2 1 3 3\n1 2 3 3 2 4 5 5 4 1'
      }
    ],
    tests: [
      { input: '2\n(a+(b*c))+(d/e)\n((())(()))', output: '1 2 2 1 3 3\n1 2 3 3 2 4 5 5 4 1', isSample: true }
    ]
  },
  {
    code: 'DSA_P053',
    title: 'ĐOẠN LIÊN TIẾP',
    topic: 'stack',
    difficulty: 'Trung bình',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho dãy số A[] có N phần tử. Với mỗi vị trí i, tính độ dài đoạn liên tiếp tính từ i trở về phía trước mà các giá trị đều nhỏ hơn hoặc bằng A[i] (Stock Span).',
    inputDesc: 'Dòng đầu là số test T.\nMỗi test gồm N và dãy N số nguyên A[].',
    outputDesc: 'In ra N số kết quả trên một dòng.',
    samples: [
      {
        input: '1\n7\n100 80 60 70 60 75 85',
        output: '1 1 1 2 1 4 6'
      }
    ],
    tests: [
      { input: '1\n7\n100 80 60 70 60 75 85', output: '1 1 1 2 1 4 6', isSample: true },
      { input: '1\n5\n10 20 30 20 40', output: '1 2 3 1 5' }
    ]
  },
  {
    code: 'DSA_P062',
    title: 'SỐ LƯỢNG DẤU NGOẶC VUÔNG LỚN NHẤT',
    topic: 'stack',
    difficulty: 'Trung bình',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho xâu S chỉ gồm (, ), [, ]. Tìm xâu con liên tiếp là dãy ngoặc đúng có nhiều dấu "[" nhất.',
    inputDesc: 'Duy nhất xâu S (độ dài ≤ 1000).',
    outputDesc: 'In ra số lượng dấu "[" lớn nhất tìm được.',
    samples: [
      { input: '[()]', output: '1' },
      { input: '[()])', output: '0' },
      { input: '[[[]]()', output: '2' }
    ],
    tests: [
      { input: '[()]', output: '1', isSample: true },
      { input: '[()]()', output: '1' },
      { input: '[[[]]()', output: '2' }
    ]
  },
  {
    code: 'DSA_P063',
    title: 'BIỂU THỨC TĂNG GIẢM',
    topic: 'stack',
    difficulty: 'Trung bình',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho xâu chỉ gồm I (tăng) và D (giảm). Dùng các chữ số từ 1..9 không lặp lại, tìm số nhỏ nhất thỏa mãn quy tắc.',
    inputDesc: 'Dòng đầu là T.\nMỗi test là một xâu gồm I và D (độ dài ≤ 9).',
    outputDesc: 'Mỗi test in số nhỏ nhất tìm được trên 1 dòng.',
    samples: [
      {
        input: '4\nI\nD\nDD\nDDIDDIID',
        output: '12\n21\n321\n321654798'
      }
    ],
    tests: [
      { input: '4\nI\nD\nDD\nDDIDDIID', output: '12\n21\n321\n321654798', isSample: true },
      { input: '2\nIII\nDIDI', output: '1234\n21435' }
    ]
  },
  {
    code: 'DSA_P091',
    title: 'THAY THẾ DẤU NGOẶC',
    topic: 'stack',
    difficulty: 'Trung bình',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Với mỗi cặp ngoặc đúng, thay "(" thành 0 và ")" thành 1. Với dấu ngoặc không đúng, thay bằng -1.',
    inputDesc: 'Dòng đầu là số bộ test T.\nMỗi test là một biểu thức trên 1 dòng.',
    outputDesc: 'In ra xâu ký tự sau khi thay thế dấu ngoặc.',
    samples: [
      {
        input: '3\n((a)\n(a))\n(((abc))((d)))))',
        output: '-10a1\n0a1-1\n000abc1100d111-1-1'
      }
    ],
    tests: [
      { input: '3\n((a)\n(a))\n(((abc))((d)))))', output: '-10a1\n0a1-1\n000abc1100d111-1-1', isSample: true }
    ]
  },
  {
    code: 'DSA_P203',
    title: 'HẬU TỐ',
    topic: 'stack',
    difficulty: 'Trung bình',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Tính giá trị biểu thức hậu tố. Các toán hạng có thể nhiều chữ số, có thể là số âm, phép chia lấy phần nguyên.',
    inputDesc: 'Dòng đầu là T.\nMỗi test gồm N (số token) và dòng tiếp theo là N token cách nhau dấu cách.',
    outputDesc: 'In ra giá trị biểu thức hậu tố.',
    samples: [
      {
        input: '3\n7\n2 3 1 * + 9 -\n7\n8 7 5 * + 9 -\n3\n-10 -4 +',
        output: '-4\n34\n-14'
      }
    ],
    tests: [
      { input: '3\n7\n2 3 1 * + 9 -\n7\n8 7 5 * + 9 -\n3\n-10 -4 +', output: '-4\n34\n-14', isSample: true }
    ]
  },
  {
    code: 'DSA_P204',
    title: 'TIỀN TỐ',
    topic: 'stack',
    difficulty: 'Trung bình',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Tính giá trị biểu thức tiền tố. Các toán hạng có thể nhiều chữ số, có thể là số âm, phép chia lấy phần nguyên.',
    inputDesc: 'Dòng đầu là T.\nMỗi test gồm N (số token) và dòng tiếp theo là N token cách nhau dấu cách.',
    outputDesc: 'In ra giá trị biểu thức tiền tố.',
    samples: [
      {
        input: '3\n7\n- + 2 * 3 1 9\n7\n- + 8 * 7 5 9\n3\n+ -10 -4',
        output: '-4\n34\n-14'
      }
    ],
    tests: [
      { input: '3\n7\n- + 2 * 3 1 9\n7\n- + 8 * 7 5 9\n3\n+ -10 -4', output: '-4\n34\n-14', isSample: true }
    ]
  },
  {
    code: 'DSAKT081',
    title: 'BIỂU THỨC ĐÚNG',
    topic: 'stack',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Xác định độ sâu lồng nhau lớn nhất của các cặp dấu ngoặc đơn () trong biểu thức. Nếu ngoặc không hợp lệ, in ra -1.',
    inputDesc: 'Dòng đầu là số bộ test T.\nMỗi test là một biểu thức số học.',
    outputDesc: 'In độ sâu lớn nhất hoặc -1.',
    samples: [
      {
        input: '2\n(((X))(((Y))))\n(b)((c)()',
        output: '4\n-1'
      }
    ],
    tests: [
      { input: '2\n(((X))(((Y))))\n(b)((c)()', output: '4\n-1', isSample: true }
    ]
  },

  // ===================== HÀNG ĐỢI (QUEUE) =====================
  {
    code: 'DSA_P006',
    title: 'QUÂN VUA TRÊN BÀN CỜ',
    topic: 'queue',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Trên bàn cờ vua 8x8, quân vua đi được cả 8 hướng xung quanh. Cho ô bắt đầu (s1, s2) và ô kết thúc (f1, f2), tìm số bước ít nhất để quân vua di chuyển tới đích.',
    inputDesc: 'Chỉ có 1 dòng gồm 4 số nguyên s1 s2 f1 f2.',
    outputDesc: 'Số bước đi ít nhất của quân vua.',
    samples: [
      { input: '4 3 1 6', output: '3' },
      { input: '5 5 5 6', output: '1' }
    ],
    tests: [
      { input: '4 3 1 6', output: '3', isSample: true },
      { input: '5 5 5 6', output: '1' },
      { input: '1 1 8 8', output: '7' }
    ]
  },
  {
    code: 'DSA_P058',
    title: 'SỐ BƯỚC DI CHUYỂN ÍT NHẤT',
    topic: 'queue',
    difficulty: 'Trung bình',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho ma trận A kích thước N x M. Từ (i, j) có thể nhảy xuống dưới |A[i][j]-A[i+1][j]| bước, sang phải |A[i][j]-A[i][j+1]| bước, hoặc chéo xuống |A[i][j]-A[i+1][j+1]| bước. Tìm số bước ít nhất từ (1,1) đến (N,M), không đến được in -1.',
    inputDesc: 'Dòng đầu là T.\nMỗi test gồm N, M và ma trận A[N][M].',
    outputDesc: 'Số bước ít nhất hoặc -1.',
    samples: [
      {
        input: '1\n3 3\n2 1 2\n1 2 4\n1 3 2',
        output: '3'
      }
    ],
    tests: [
      { input: '1\n3 3\n2 1 2\n1 2 4\n1 3 2', output: '3', isSample: true }
    ]
  },

  // ===================== CÂY NHỊ PHÂN =====================
  {
    code: 'DSA_P092',
    title: 'DUYỆT CÂY THEO MỨC ĐẢO NGƯỢC',
    topic: 'tree',
    difficulty: 'Trung bình',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho cây nhị phân gồm N cạnh (u, v, L/R). Nhiệm vụ của bạn là in ra kết quả duyệt cây theo mức đảo ngược (reverse-level-order).',
    inputDesc: 'Dòng đầu là số bộ test T.\nMỗi test gồm N và N bộ ba (u, v, L/R).',
    outputDesc: 'Kết quả duyệt theo mức đảo ngược của mỗi test trên 1 dòng.',
    samples: [
      {
        input: '2\n2\n1 2 R 1 3 L\n4\n10 20 L 10 30 R 20 40 L 20 60 R',
        output: '3 2 1\n40 60 20 30 10'
      }
    ],
    tests: [
      { input: '2\n2\n1 2 R 1 3 L\n4\n10 20 L 10 30 R 20 40 L 20 60 R', output: '3 2 1\n40 60 20 30 10', isSample: true }
    ]
  },
  {
    code: 'DSA_P213',
    title: 'CÂY NHỊ PHÂN GẦN ĐẦY (INORDER)',
    topic: 'tree',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho mảng A[] gồm N phần tử. Xây dựng cây nhị phân gần đầy với A[0] làm gốc (con trái 2*i+1, con phải 2*i+2). In kết quả duyệt Inorder.',
    inputDesc: 'Dòng đầu là T.\nMỗi test gồm N và mảng A[N].',
    outputDesc: 'Kết quả duyệt Inorder của mỗi test trên 1 dòng.',
    samples: [
      {
        input: '2\n10\n5 10 15 20 25 30 35 40 45 50\n10\n1 2 3 4 5 6 7 8 9 10',
        output: '40 20 45 10 50 25 5 30 15 35\n8 4 9 2 10 5 1 6 3 7'
      }
    ],
    tests: [
      { input: '2\n10\n5 10 15 20 25 30 35 40 45 50\n10\n1 2 3 4 5 6 7 8 9 10', output: '40 20 45 10 50 25 5 30 15 35\n8 4 9 2 10 5 1 6 3 7', isSample: true },
      { input: '1\n5\n1 2 3 4 5', output: '4 2 5 1 3' }
    ]
  },
  {
    code: 'DSA_P212',
    title: 'CÂY NHỊ PHÂN GẦN ĐẦY - 2 (POSTORDER)',
    topic: 'tree',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho mảng A[] gồm N phần tử. Xây dựng cây nhị phân gần đầy từ mảng A[] và in kết quả duyệt Postorder (L-R-N).',
    inputDesc: 'Dòng đầu là T.\nMỗi test gồm N và mảng A[N].',
    outputDesc: 'Kết quả duyệt Postorder của mỗi test trên 1 dòng.',
    samples: [
      {
        input: '1\n10\n5 10 15 20 25 30 35 40 45 50',
        output: '40 45 20 50 25 10 30 35 15 5'
      }
    ],
    tests: [
      { input: '1\n10\n5 10 15 20 25 30 35 40 45 50', output: '40 45 20 50 25 10 30 35 15 5', isSample: true },
      { input: '1\n5\n1 2 3 4 5', output: '4 5 2 3 1' }
    ]
  },
  {
    code: 'DSA_P217',
    title: 'DUYỆT CÂY NHỊ PHÂN TÌM KIẾM (PREORDER)',
    topic: 'tree',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho dãy A[] gồm N số nguyên phân biệt. Xây dựng BST bằng cách chèn lần lượt từng phần tử theo đúng thứ tự, rồi in kết quả duyệt Preorder.',
    inputDesc: 'Dòng đầu là T.\nMỗi test gồm N và dãy A[N].',
    outputDesc: 'Kết quả duyệt Preorder của BST trên 1 dòng.',
    samples: [
      {
        input: '2\n7\n50 30 20 40 70 60 80\n10\n10 9 8 7 6 5 4 3 2 1',
        output: '50 30 20 40 70 60 80\n10 9 8 7 6 5 4 3 2 1'
      }
    ],
    tests: [
      { input: '2\n7\n50 30 20 40 70 60 80\n10\n10 9 8 7 6 5 4 3 2 1', output: '50 30 20 40 70 60 80\n10 9 8 7 6 5 4 3 2 1', isSample: true },
      { input: '1\n5\n30 15 45 10 20', output: '30 15 10 20 45' }
    ]
  },
  {
    code: 'DSA_P222',
    title: 'RIGHT LEVEL ORDER TRÊN CÂY TÌM KIẾM',
    topic: 'tree',
    difficulty: 'Trung bình',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Xây dựng BST từ mảng A[]. In kết quả duyệt theo từng mức từ PHẢI qua TRÁI (Right Level Order).',
    inputDesc: 'Dòng đầu là T.\nMỗi test gồm N và mảng A[N].',
    outputDesc: 'Kết quả duyệt Right-Level-Order trên 1 dòng.',
    samples: [
      {
        input: '1\n7\n50 70 30 40 20 80 60',
        output: '50 70 30 80 60 40 20'
      }
    ],
    tests: [
      { input: '1\n7\n50 70 30 40 20 80 60', output: '50 70 30 80 60 40 20', isSample: true }
    ]
  },
  {
    code: 'DSA_P333',
    title: 'KIỂM TRA CÂY NHỊ PHÂN ĐỦ',
    topic: 'tree',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Kiểm tra cây nhị phân có phải cây đầy đủ (full binary tree) hay không — tức mọi node trung gian đều có đúng 2 node con.',
    inputDesc: 'Dòng đầu là T.\nMỗi test gồm N và N bộ ba (u, v, L/R).',
    outputDesc: 'In YES nếu là cây nhị phân đủ, ngược lại in NO.',
    samples: [
      {
        input: '2\n4\n1 2 L 1 3 R 2 4 L 2 5 R\n3\n1 2 L 1 3 R 2 4 L',
        output: 'YES\nNO'
      }
    ],
    tests: [
      { input: '2\n4\n1 2 L 1 3 R 2 4 L 2 5 R\n3\n1 2 L 1 3 R 2 4 L', output: 'YES\nNO', isSample: true }
    ]
  },
  {
    code: 'DSA_P355',
    title: 'PHÉP DUYỆT NRL TRÊN CÂY TÌM KIẾM',
    topic: 'tree',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Xây dựng BST từ mảng A[]. Duyệt cây theo thứ tự NRL (Node → Right → Left).',
    inputDesc: 'Dòng đầu là T.\nMỗi test gồm N và mảng A[N].',
    outputDesc: 'Kết quả duyệt NRL trên 1 dòng.',
    samples: [
      {
        input: '1\n6\n9 7 12 8 6 5',
        output: '9 12 7 8 6 5'
      }
    ],
    tests: [
      { input: '1\n6\n9 7 12 8 6 5', output: '9 12 7 8 6 5', isSample: true }
    ]
  },

  // ===================== DP & ĐỀ THI =====================
  {
    code: 'DSA_P114',
    title: 'TỔNG LỚN NHẤT CỦA DÃY CON LIÊN TỤC',
    topic: 'dp',
    difficulty: 'Trung bình',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho mảng A[] gồm N phần tử. Tìm tổng của tất cả các phần tử lớn nhất của mọi dãy con liên tục trong A[].',
    inputDesc: 'Dòng đầu là T.\nMỗi test gồm N và mảng A[N].',
    outputDesc: 'Mỗi test in kết quả trên 1 dòng.',
    samples: [
      {
        input: '1\n4\n1 3 1 7',
        output: '42'
      }
    ],
    tests: [
      { input: '1\n4\n1 3 1 7', output: '42', isSample: true },
      { input: '1\n3\n1 2 3', output: '14' }
    ]
  },
  {
    code: 'DSA_P136',
    title: 'GIẢI MÃ BÀN PHÍM',
    topic: 'dp',
    difficulty: 'Trung bình',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho xâu mô tả thao tác gõ phím: "-" là Backspace, "<" sang trái, ">" sang phải, các ký tự khác chèn tại vị trí con trỏ. In ra kết quả cuối cùng.',
    inputDesc: 'Chỉ có 1 dòng là xâu thao tác gõ phím.',
    outputDesc: 'Xâu kết quả cuối cùng.',
    samples: [
      { input: '<<PI<T>>Ti-', output: 'PTIT' }
    ],
    tests: [
      { input: '<<PI<T>>Ti-', output: 'PTIT', isSample: true },
      { input: 'ab<c>-d', output: 'abd' }
    ]
  },
  {
    code: 'XA07',
    title: 'TỔNG CÁC THỪA SỐ NGUYÊN TỐ LỚN NHẤT',
    topic: 'dp',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Với mỗi số nguyên X trong đoạn [L, R], tìm thừa số nguyên tố lớn nhất của X và tính tổng của chúng.',
    inputDesc: 'Dòng đầu là T (T ≤ 100).\nMỗi test gồm 2 số L và R (2 ≤ L ≤ R ≤ 100000).',
    outputDesc: 'Với mỗi test, in ra tổng tìm được.',
    samples: [
      {
        input: '2\n2 10\n2 12',
        output: '32\n46'
      }
    ],
    tests: [
      { input: '2\n2 10\n2 12', output: '32\n46', isSample: true },
      { input: '1\n2 5', output: '12' }
    ]
  },
  {
    code: 'XB06',
    title: 'XÂU CON KHÔNG GIẢM',
    topic: 'dp',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho xâu ký tự S chỉ gồm chữ cái in hoa (độ dài ≤ 200). Tính độ dài xâu con (không cần liên tiếp) không giảm dài nhất trong S.',
    inputDesc: 'Chỉ có 1 dòng ghi xâu S.',
    outputDesc: 'Độ dài xâu con không giảm dài nhất.',
    samples: [
      { input: 'VIETNAM', output: '2' },
      { input: 'ABCC', output: '4' }
    ],
    tests: [
      { input: 'VIETNAM', output: '2', isSample: true },
      { input: 'ABCC', output: '4' },
      { input: 'DCBA', output: '1' }
    ]
  },
  {
    code: 'DSA_P296',
    title: 'DÃY CON TỔNG LỚN NHẤT [L, R]',
    topic: 'dp',
    difficulty: 'Dễ',
    timeLimit: '1s',
    memoryLimit: '65536 KB',
    desc: 'Cho dãy A[] có N phần tử (chỉ số từ 1). Với mỗi truy vấn (L, R), tìm tổng lớn nhất của dãy con (có thể không liên tiếp, có thể rỗng) trong đoạn [L, R].',
    inputDesc: 'Dòng đầu là N và Q.\nDòng 2 là N số A[i].\nQ dòng sau mỗi dòng là cặp L R.',
    outputDesc: 'Q dòng là tổng lớn nhất tương ứng.',
    samples: [
      {
        input: '5 2\n-1 2 -3 4 -5\n2 4\n3 3',
        output: '6\n0'
      }
    ],
    tests: [
      { input: '5 2\n-1 2 -3 4 -5\n2 4\n3 3', output: '6\n0', isSample: true },
      { input: '4 1\n1 -2 3 4\n1 4', output: '8' }
    ]
  },
  ...EXTRA_SINH_QUAYLUI,
  ...EXTRA_DSA_ALL
];

// Attach verified hidden test cases without duplicating existing inputs
const FULL_STATEMENTS = { ...FULL_STATEMENTS_A, ...FULL_STATEMENTS_B };
for (const p of PROBLEMS) {
  const full = FULL_STATEMENTS[p.code];
  if (full) {
    if (full.desc) p.desc = full.desc;
    if (full.inputDesc) p.inputDesc = full.inputDesc;
    if (full.outputDesc) p.outputDesc = full.outputDesc;
  }
  const extra = HIDDEN_TESTS[p.code];
  if (!extra || !extra.length) continue;
  const seen = new Set(p.tests.map(t => t.input.trim()));
  for (const tc of extra) {
    if (!seen.has(tc.input.trim())) {
      p.tests.push({ input: tc.input, output: tc.output, isSample: false });
      seen.add(tc.input.trim());
    }
  }
}
