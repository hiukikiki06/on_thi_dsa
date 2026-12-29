// Đề bài đầy đủ nguyên văn từ PDF — Nhóm Sinh kế tiếp & Quay lui

export const FULL_STATEMENTS_A = {
  DSA_P001: {
    desc: 'Liệt kê tất cả các tổ hợp chập K của N số nguyên dương đầu tiên theo thứ tự ngược (tức là thứ tự giảm dần).',
    inputDesc: '• Dòng đầu ghi số bộ test T (T < 10)\n• Mỗi bộ test viết trên một dòng 2 số N và K (1 < K < N < 20)',
    outputDesc: 'Với mỗi bộ test, ghi lần lượt các tổ hợp theo thứ tự ngược. Mỗi tổ hợp trên một dòng.'
  },
  DSA_P002: {
    desc: 'Cho số nguyên dương N. Liệt kê các hoán vị của N số tự nhiên đầu tiên.',
    inputDesc: 'Chỉ có 1 dòng ghi số N (1 < N < 10).',
    outputDesc: 'Ghi ra các hoán vị của N số tự nhiên đầu tiên theo thứ tự từ nhỏ đến lớn, bao gồm cả số thứ tự theo mẫu như trong ví dụ dưới đây.'
  },
  DSA_P003: {
    desc: 'Số lượng máy tính ở các phòng thực hành nhà A3 tăng lên nhanh chóng. Để gán mã cho các máy tính của PTIT người ta sử dụng mã gồm 2.N ký tự, trong đó:\n• N ký tự đầu tiên là hoán vị của N chữ cái in hoa đầu tiên, tính từ A.\n• N ký tự tiếp theo là các ký tự số bất kỳ từ 1 đến N (có thể trùng nhau).\nNgười ta ước tính chỉ cần N = 5 là đủ để gán mã cho toàn bộ máy tính kể cả khi mở rộng quy mô các phòng thực hành. Hãy viết chương trình liệt kê các mã tạo được với số N cho trước.',
    inputDesc: 'Chỉ có duy nhất số N (1 < N < 6).',
    outputDesc: 'Ghi ra lần lượt các mã khác nhau tạo được theo thứ tự từ điển, mỗi mã ghi trên một dòng.'
  },
  DSA_P004: {
    desc: 'Cho số nguyên dương N. Nhiệm vụ của bạn là hãy liệt kê tất cả các cách phân tích số tự nhiên N thành tổng các số tự nhiên nhỏ hơn hoặc bằng N. Phép hoán vị của một cách được xem là giống nhau. Ví dụ với N = 5 ta có kết quả là: (5), (4, 1), (3, 2), (3, 1, 1), (2, 2, 1), (2, 1, 1, 1), (1, 1, 1, 1, 1).',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng test T.\n• Những dòng kế tiếp đưa vào các bộ test. Mỗi bộ test là một số tự nhiên N được viết trên một dòng.\n• T, N thỏa mãn ràng buộc: 1 ≤ T, N ≤ 10.',
    outputDesc: 'Dòng đầu tiên là số lượng cách phân tích thỏa mãn. Dòng tiếp theo liệt kê đáp án theo mẫu ví dụ đã cho.'
  },
  DSA_P013: {
    desc: 'Cho số nguyên dương N không quá 6 chữ số khác nhau từng đôi một.\nHãy liệt kê tất cả các số nguyên có thể được tạo ra bằng cách hoán vị các chữ số của N theo thứ tự tăng dần, mỗi giá trị trên 1 dòng.',
    inputDesc: '• Dòng đầu ghi số bộ test (không quá 10).\n• Mỗi bộ test ghi trên một dòng số nguyên dương N, biết N có từ 2 đến 9 chữ số.',
    outputDesc: 'Với mỗi test thì ra lần lượt các số được tạo ra bằng cách hoán vị các chữ số của N theo thứ tự tăng dần. Kết quả bao gồm cả chính N, không in ra các chữ số 0 ở đầu, nếu có.'
  },
  DSA_P014: {
    desc: 'Độ chênh lệch của một dãy số nguyên dương được định nghĩa là hiệu của số lớn nhất trừ đi số nhỏ nhất trong dãy.\nCho hai số nguyên dương n và k, với 1 ≤ n, k ≤ 8.\nVới n xâu ký tự số có độ dài k, có thể có chữ số 0 ở đầu. Hãy tìm cách duyệt tất cả hoán vị các chữ số của từng số trong danh sách sao cho độ chênh lệch của dãy số tạo được là bé nhất có thể.',
    inputDesc: '• Dòng đầu ghi hai số n và k.\n• Tiếp theo là n dòng, mỗi dòng ghi một xâu ký tự đúng k chữ số.',
    outputDesc: 'Ghi ra độ chênh lệch bé nhất có thể.'
  },
  DSA_P015: {
    desc: 'Cho hai số N và M với 0 < M ≤ N < 10.\nLiệt kê tất cả các hoán vị của N số nguyên dương đầu tiên mà số M luôn đứng cuối.\nCác hoán vị thoả mãn cần liệt kê theo thứ tự từ điển.',
    inputDesc: 'Chỉ có 1 dòng ghi 2 số N và M.',
    outputDesc: 'Liệt kê tất cả các hoán vị thoả mãn, mỗi hoán vị trên 1 dòng. Các số trong hoán vị cách nhau 1 dấu cách.'
  },
  DSA_P017: {
    desc: 'Số lộc phát là số chỉ có hai chữ số 6 và 8. Ví dụ: 6, 7, 6666, 686886, 88888888 là các số lộc phát. Cho số tự nhiên N không quá 12, liệt kê tất cả các số lộc phát độ dài N theo thứ tự từ nhỏ đến lớn.',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng test T.\n• Những dòng kế tiếp đưa vào các bộ test. Mỗi bộ test là một số tự nhiên N được viết trên một dòng.\n• T, n thỏa mãn ràng buộc: 1 ≤ T ≤ 10, 1 ≤ N ≤ 12.',
    outputDesc: 'Với mỗi test in ra 2 dòng:\n• Dòng 1 ghi ra số lượng số lộc phát tìm được.\n• Dòng 2 ghi lần lượt các số theo thứ tự từ nhỏ đến lớn.'
  },
  DSA_P021: {
    desc: 'Xâu ký tự str được gọi là xâu AB nếu mỗi ký tự trong xâu hoặc là ký tự ‘A’ hoặc là ký tự ‘B’. Ví dụ xâu str = "ABBABB" là xâu AB độ dài 6. Nhiệm vụ của bạn là hãy liệt kê tất cả các xâu AB có độ dài n.',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng test T.\n• Những dòng kế tiếp đưa vào các bộ test. Mỗi bộ test là một số tự nhiên n.\n• T, n thỏa mãn ràng buộc: 1 ≤ T ≤ 10; 1 ≤ n ≤ 10.',
    outputDesc: 'Đưa ra kết quả mỗi test theo từng dòng. Mỗi xâu cách nhau 1 dấu phẩy.'
  },
  DSA_P023: {
    desc: 'Cho hai số N, K.\nTa đã biết sẽ có tất cả C(N, K) tổ hợp của K số tự nhiên trong N số tự nhiên đầu tiên, được đánh số thứ tự từ 1 đến C(N, K).\nKý hiệu C(N, K) là số tổ hợp chập K của N.\nHãy liệt kê các tổ hợp của K số tự nhiên trong N số tự nhiên đầu tiên và có thứ tự là số nguyên tố.',
    inputDesc: 'Chỉ có 1 dòng ghi hai số N, K (1 < K < N < 20).',
    outputDesc: 'Ghi ra các tổ hợp thoả mãn điều kiện bao gồm cả số thứ tự theo mẫu như trong ví dụ dưới đây.'
  },
  DSA_P031: {
    desc: 'Cho số nguyên dương N. Nhiệm vụ của bạn là hãy liệt kê tất cả các hoán vị của 1, 2, .., N theo thứ tự ngược. Ví dụ với N = 3 ta có kết quả: 321, 312, 231, 213, 132, 123.',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng test T.\n• Những dòng kế tiếp đưa vào các bộ test. Mỗi bộ test là một số tự nhiên N được viết trên một dòng.\n• T, n thỏa mãn ràng buộc: 1 ≤ T, N ≤ 10.',
    outputDesc: '• Đưa ra kết quả mỗi test theo từng dòng. Mỗi hoán vị cách nhau một dấu phẩy.\n• Chú ý ví dụ mẫu để in kết quả đúng theo định dạng yêu cầu.'
  },
  DSA_P037: {
    desc: 'Cho số nguyên dương chẵn N. Liệt kê tất cả các xâu nhị phân có độ dài chẵn, độ dài không vượt quá N và thoả mãn tính chất đối xứng.',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng test T.\n• Dòng tiếp theo đưa vào các bộ test. Mỗi bộ test là một số N được viết trên một dòng.\n• T, N thoả mãn ràng buộc: 1 ≤ T ≤ 10, 1 ≤ N ≤ 30, N là số chẵn.',
    outputDesc: 'Đưa ra kết quả mỗi test theo từng dòng. Các xâu cách nhau một khoảng trống và được liệt kê theo thứ tự từ điển tăng dần.'
  },
  DSA_P044: {
    desc: 'Cho 2 số tự nhiên N, K. Hãy liệt kê tất cả các xâu nhị phân có độ dài N chứa duy nhất một dãy K bit 0 liên tiếp.',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng test T.\n• Những dòng kế tiếp đưa vào T bộ test. Mỗi bộ test gồm 1 dòng ghi 2 số N và K. Các số được viết cách nhau 1 dấu cách.\n• T, N thoả mãn ràng buộc: 1 ≤ T ≤ 20, 1 < K < N < 20.',
    outputDesc: '• Dòng đầu ghi số lượng xâu nhị phân tìm được.\n• Dòng tiếp theo ghi các xâu nhị phân độ dài N chứa đúng K bít 0 liên tiếp. Hai bít khác nhau của xâu nhị phân được viết cách nhau một khoảng trống.\n• Giữa các bộ test có 1 dòng trống.'
  },
  DSA_P056: {
    desc: 'Cho số nguyên dương N. Nhiệm vụ của bạn là đưa ra N số nguyên thuỷ đầu tiên theo thứ tự từ nhỏ đến lớn. Số K được gọi là số nguyên thuỷ nếu số đó thoả mãn tất cả các điều kiện:\n• Số các chữ số của K là số chẵn.\n• Tất cả các chữ số của K chỉ bao gồm số 4 hoặc số 5.\n• K là một số đối xứng.',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng test T.\n• Dòng tiếp theo đưa vào các bộ test. Mỗi bộ test là một số N được viết trên một dòng.\n• T, N thoả mãn ràng buộc: 1 ≤ T ≤ 100, 1 ≤ N ≤ 10^4.',
    outputDesc: 'Đưa ra kết quả mỗi test theo từng dòng. Các xâu cách nhau một khoảng trống và được liệt kê theo thứ tự từ điển tăng dần.'
  },
  DSA_P057: {
    desc: 'Trong quan điểm của người Việt Nam, một số nguyên dương được gọi là “lộc phát” nếu chỉ có 2 chữ số là 6 và 8. Một số lộc phát X được gọi là đối xứng chẵn nếu nó thoả mãn điều kiện:\n• Số các chữ số của X là số chẵn.\n• X là một số đối xứng.',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng test T.\n• Dòng tiếp theo đưa vào các bộ test. Mỗi bộ test là một số N được viết trên một dòng.\n• T, N thoả mãn ràng buộc: 1 ≤ T ≤ 100, 1 ≤ N ≤ 10^4.',
    outputDesc: 'Đưa ra kết quả mỗi test theo từng dòng. Các xâu cách nhau một khoảng trống và được liệt kê theo thứ tự từ điển tăng dần.'
  },
  DSA_P059: {
    desc: 'Hệ thống máy tính mới chuyển sang sử dụng hệ đếm tam phân với ba chữ số 0, 1, 2.\nDo vốn đã quen với hệ đếm nhị phân nên Nam chỉ quan tâm đến các số tam phân thỏa mãn chữ số 2 chiếm ưu thế, tức là lượng chữ số 2 chiếm nhiều hơn 50% số chữ số của số đó.\nNhiệm vụ của bạn là: Hãy giúp Nam liệt kê N số tam phân mà số 2 chiếm ưu thế đầu tiên (Theo thứ tự từ nhỏ đến lớn).',
    inputDesc: '• Dòng đầu ghi số bộ test (không quá 20).\n• Mỗi bộ test ghi số nguyên dương N (không quá 1000).',
    outputDesc: 'Với mỗi test, viết trên một dòng N số tam phân ưu thế 2, các số cách nhau một dấu cách.'
  },
  DSA_P060: {
    desc: 'Chúng ta đều biết chỉ có 4 chữ số nguyên tố là 2, 3, 5, 7. Hãy liệt kê tất cả các số có ít nhất 4 chữ số nhưng không quá N chữ số và thỏa mãn tất cả các điều kiện sau:\n• Chỉ có các chữ số 2, 3, 5, 7.\n• Có đầy đủ 4 chữ số 2, 3, 5, 7.\n• Không phải là số chẵn.',
    inputDesc: 'Chỉ có 1 dòng ghi số N (3 < N < 10).',
    outputDesc: 'Ghi ra lần lượt các số thỏa mãn theo thứ tự tăng dần, mỗi số trên một dòng.'
  },
  DSA_P067: {
    desc: 'Số may mắn được hiểu là số chỉ có hai chữ số 4 và 7. Với mỗi số nguyên dương N thì số may mắn tiếp theo của N được định nghĩa là số may mắn nhỏ nhất lớn hơn hoặc bằng N.\nCho hai số nguyên dương a và b (với a ≤ b). Hãy tính tổng các số may mắn tiếp theo của tất cả các số trong đoạn [a, b].',
    inputDesc: 'Chỉ có một dòng ghi hai số a, b (1 ≤ a ≤ b ≤ 10^9).',
    outputDesc: 'Ghi ra giá trị kết quả tính được.'
  },
  DSA_P093: {
    desc: 'Hãy liệt kê tất cả các xâu ký tự có độ dài không quá N, chỉ tạo bởi các ký tự A, B, C và thỏa mãn các điều kiện sau:\n• Chứa cả ba ký tự A, B, C.\n• Số ký tự A không nhiều hơn số ký tự B, số ký tự B không nhiều hơn số ký tự C.',
    inputDesc: 'Chỉ có một dòng ghi số N, không quá 12.',
    outputDesc: '• Ghi ra lần lượt các xâu thỏa mãn theo thứ tự độ dài từ ngắn nhất đến dài nhất.\n• Nếu có cùng độ dài thì ghi theo thứ tự từ điển.\n• Mỗi xâu ghi trên một dòng.'
  },
  DSA_P094: {
    desc: 'Kỳ thi ICPC có K đội của PTIT tham gia và đội tuyển đang rất đau đầu không biết chọn các cái tên như thế nào cho các đội. Yêu cầu phải đảm bảo tên không có khoảng trống và không được trùng nhau. Sau khi thảo luận, có N cái tên được đề xuất (có thể bị trùng nhau). Với K < 15 và 4 < N < 30.\nHãy liệt kê tất cả danh sách các tổ hợp K cái tên khác nhau có thể được tạo ra theo thứ tự từ điển.',
    inputDesc: '• Dòng đầu ghi 2 số N và K.\n• Tiếp theo là 1 dòng ghi N cái tên, mỗi cái tên có độ dài không quá 15 và cách nhau một khoảng trống. Tất cả đều là ký tự in hoa.',
    outputDesc: 'Ghi ra tất cả các tổ hợp tên có thể được lựa chọn theo thứ tự từ điển. Tức là các tên trong mỗi tổ hợp liệt kê theo thứ tự từ điển và các tổ hợp cũng được liệt kê theo thứ tự từ điển.'
  },
  DSA_P095: {
    desc: 'Cho dãy số A có N phần tử khác nhau đôi một. Với mỗi số nguyên dương K < N, liệt kê các dãy con có đúng K phần tử của A theo quy tắc sau:\n• Mỗi dãy con được liệt kê theo thứ tự tăng dần từ trái qua phải.\n• Coi cả dãy con là một xâu ký tự, liệt kê các dãy con theo thứ tự từ điển tăng dần.',
    inputDesc: '• Dòng đầu ghi 2 số N và K (1 < N < K < 20).\n• Dòng thứ 2 ghi N số nguyên dương A[i]. Các giá trị là phân biệt và không quá 100.',
    outputDesc: 'Ghi ra lần lượt các dãy con K phần tử của A theo quy tắc đã nêu trong đề bài.'
  },
  DSA_P100: {
    desc: 'Có N người xếp hàng với N cái tên phân biệt. Người ta muốn ưu tiên một người duy nhất và người đó sẽ luôn ở đầu hàng. Hãy liệt kê tất cả các cách xếp hàng thoả mãn theo thứ tự từ điển.',
    inputDesc: '• Dòng đầu ghi số N (1 < N < 10) là số người xếp hàng.\n• Dòng 2 ghi N cái tên khác nhau từng đôi một, mỗi cái tên là một dãy ký tự độ dài không quá 30 và không có khoảng trống.\n• Dòng 3 ghi tên người luôn đứng đầu hàng. Dữ liệu đảm bảo tên của người đứng đầu luôn có trong danh sách ở dòng 2.',
    outputDesc: 'Ghi ra danh sách tất cả các cách xếp hàng theo thứ tự từ điển tăng dần.'
  },
  DSA_P101: {
    desc: 'Có N người xếp hàng với N cái tên phân biệt. Người ta muốn xếp một người duy nhất luôn ở cuối hàng. Hãy liệt kê tất cả các cách xếp hàng thoả mãn theo thứ tự từ điển.',
    inputDesc: '• Dòng đầu ghi số N (1 < N < 10) là số người xếp hàng.\n• Dòng 2 ghi N cái tên khác nhau từng đôi một, mỗi cái tên là một dãy ký tự độ dài không quá 30 và không có khoảng trống.\n• Dòng 3 ghi tên người luôn đứng cuối hàng. Dữ liệu đảm bảo tên của người đứng cuối luôn có trong danh sách ở dòng 2.',
    outputDesc: 'Ghi ra danh sách tất cả các cách xếp hàng theo thứ tự từ điển tăng dần.'
  },
  DSA_P103: {
    desc: 'Ai cũng đã biết trò chơi caro với hai ký hiệu X và O. Hai người chơi lần lượt viết ký hiệu của mình lên lưới các ô vuông. Một bên được gọi là thắng cuộc nếu có 5 ký hiệu của mình xếp thành một đường thẳng (ngang, dọc, chéo).\nPhiên bản caro ngang đơn giản hơn nhiều. Trò chơi chỉ thực hiện trên một đường thẳng với không quá N ô vuông. Luật chơi thay đổi một chút để mỗi người chơi có thể “tranh nhau” viết càng nhanh càng tốt ký hiệu của mình, không cần chờ đến lượt.\nKhi kết thúc một ván chơi thì tất cả N ô vuông đều đã được điền O hoặc X. Người chơi thắng cuộc khi có dãy ký hiệu giống nhau liên tiếp dài hơn người kia và đảm bảo lớn hơn hoặc bằng 5. Nếu hai người chơi đều có dãy liên tiếp dài nhất bằng nhau thì coi như “hòa”.\nCho số N là số ô vuông thẳng hàng cùng với ký hiệu được lựa chọn. Hãy liệt kê tất cả các trường hợp giúp người chơi có ký hiệu đó thắng cuộc. Các trường hợp cần liệt kê theo thứ tự từ điển.',
    inputDesc: '• Dòng đầu ghi số bộ test T (T < 10).\n• Mỗi bộ test viết trên một dòng số N và ký hiệu c (5 < N < 16; c = ‘O’ hoặc c = ‘X’).',
    outputDesc: 'Ghi ra tất cả các trường hợp giúp người chơi có ký hiệu là chữ cái c trong dữ liệu vào thắng cuộc. Các chữ cái đều viết hoa, mỗi trường hợp thắng cuộc ghi trên một dòng.'
  },
  DSA_P104: {
    desc: 'Cho dãy số a[] có n phần tử là các số nguyên dương khác nhau từng đôi một. Hãy liệt kê tất cả các dãy con có từ 2 phần tử trở lên của dãy a[] thỏa mãn tính chất tăng dần.\nDãy con tạo được bằng cách lấy ra các phần tử trong dãy a[] nhưng vẫn giữ nguyên thứ tự ban đầu.\nCoi mỗi dãy con như một xâu ký tự với các phần tử cách nhau một khoảng trống, hãy liệt kê theo thứ tự từ điển.',
    inputDesc: '• Dòng đầu ghi số n (không quá 20).\n• Dòng thứ 2 ghi n số của dãy a[]. Các số khác nhau từng đôi một và có giá trị không quá 100.',
    outputDesc: 'Ghi ra lần lượt các dãy con tăng dần theo thứ tự từ điển.'
  },
  DSA_P116: {
    desc: 'Cho hai số nguyên dương n và k (k ≤ n).\nHãy liệt kê các bộ k số từ n số nguyên dương đầu tiên thoả mãn tính chất: các số từ trái sang phải có thể trùng nhau và có thứ tự không giảm.\nVí dụ với n = 3 và k = 2 thì các bộ thỏa mãn là: {1,1} {1,2} {1,3} {2,2} {2,3} {3,3}.',
    inputDesc: 'Chỉ có 1 dòng ghi 2 số n và k (1 < k ≤ n ≤ 12).',
    outputDesc: 'Ghi ra lần lượt các bộ k số theo mô tả đề bài, mỗi kết quả trên một dòng, các số cách nhau một khoảng trống.'
  },
  DSA_P117: {
    desc: 'Một dãy bít nhị phân 0-1 được gọi là xâu nhị phân chẵn nếu số lượng số 1 là số chẵn (tính cả trường hợp không có số 1 nào).\nCho số nguyên dương n (2 < n < 16). Hãy liệt kê các xâu nhị phân chẵn theo thứ tự từ điển.',
    inputDesc: 'Chỉ có 1 số n (2 < n < 16).',
    outputDesc: '• Ghi ra lần lượt các xâu nhị phân chẵn theo thứ tự từ điển, mỗi xâu trên một dòng.\n• Các số 0-1 trong mỗi xâu cách nhau đúng một khoảng trống.'
  },
  DSA_P118: {
    desc: 'Cho hai số n và k với k < n. Một tổ hợp chập k của n số nguyên dương đầu tiên được gọi là tổ hợp chẵn nếu tổng các giá trị số trong tổ hợp là một số chẵn.\nViết chương trình liệt kê các tổ hợp chẵn có k phần tử của n số nguyên dương đầu tiên theo thứ tự từ điển.',
    inputDesc: 'Chỉ có 1 dòng ghi 2 số n và k (1 < k < n < 16).',
    outputDesc: 'Ghi ra lần lượt các tổ hợp chẵn tìm được theo thứ tự từ điển, mỗi tổ hợp trên một dòng. Các số cách nhau đúng một khoảng trống.'
  },
  DSA_P128: {
    desc: 'Cho một xâu ký tự S có N từ chỉ bao gồm các chữ cái viết hoa.\nHãy liệt kê tất cả các từ khác nhau tạo được bằng cách ghép các từ trong xâu S lại với nhau, có thể ghép với bất cứ số lượng từ 1 đến đủ N từ nhưng vẫn giữ nguyên thứ tự trước sau như trong xâu ban đầu.',
    inputDesc: '• Dòng đầu ghi số N (1 < N < 16).\n• Dòng thứ 2 ghi lần lượt N từ, mỗi từ có độ dài lớn hơn 1 nhưng không quá 20, các từ có thể trùng nhau.',
    outputDesc: 'Ghi ra các từ khác nhau tạo được theo thứ tự từ điển.'
  },
  DSA_P129: {
    desc: 'Cho một xâu ký tự S có N từ chỉ bao gồm các chữ cái viết hoa.\nHãy liệt kê tất cả các từ khác nhau tạo được bằng cách ghép đúng K từ trong xâu S lại với nhau, vẫn giữ nguyên thứ tự trước sau như trong xâu ban đầu.',
    inputDesc: '• Dòng đầu ghi số N và số K (1 < K < N < 16).\n• Dòng thứ 2 ghi lần lượt N từ, mỗi từ có độ dài lớn hơn 1 nhưng không quá 20, các từ có thể trùng nhau.',
    outputDesc: 'Ghi ra các từ khác nhau tạo được theo thứ tự từ điển.'
  },
  DSA_P131: {
    desc: 'Cho hai ký tự khác nhau là c1 và c2 đều là chữ cái Tiếng Anh in hoa. Với điều kiện khoảng cách của chúng trong bảng chữ cái là không quá 10 vị trí.\nHãy liệt kê tất cả các hoán vị của dãy ký tự ở giữa hai ký tự c1 và c2.\nKết quả cần in ra theo thứ tự từ điển.',
    inputDesc: 'Chỉ có 1 dòng ghi 2 ký tự c1 và c2, 2 ký tự cách nhau 1 dấu cách, c1 có thể đứng trước c2.',
    outputDesc: 'Ghi ra các dãy chữ số khác nhau tạo được theo thứ tự từ điển.'
  },
  DSA_P132: {
    desc: 'Cho dãy số A có N số nguyên dương không quá 9 chữ số.\nHãy tạo ra các dãy ký tự số khác nhau bằng cách ghép các số trong dãy A lại với nhau, có thể ghép với bất cứ số lượng từ 1 đến đủ N số nhưng vẫn giữ nguyên thứ tự trước sau như trong dãy ban đầu.\nLiệt kê các dãy ký tự số khác nhau tạo được theo thứ tự từ điển.',
    inputDesc: '• Dòng đầu ghi số N (1 < N < 16).\n• Dòng thứ 2 ghi lần lượt N số nguyên dương, các số đều không quá 9 chữ số và có thể trùng nhau.',
    outputDesc: 'Ghi ra các dãy chữ số khác nhau tạo được theo thứ tự từ điển.'
  },
  DSA_P133: {
    desc: 'Cho dãy số A có N số nguyên dương không quá 9 chữ số.\nHãy tạo ra các dãy ký tự số khác nhau bằng cách ghép đúng K số trong dãy A lại với nhau, các số được ghép theo đúng thứ tự trước sau như trong dãy ban đầu.\nLiệt kê các dãy ký tự số khác nhau tạo được theo thứ tự từ điển.',
    inputDesc: '• Dòng đầu ghi số N và K (1 < K < N < 16).\n• Dòng thứ 2 ghi lần lượt N số nguyên dương, các số đều không quá 9 chữ số và có thể trùng nhau.',
    outputDesc: 'Ghi ra các dãy chữ số khác nhau tạo được theo thứ tự từ điển.'
  },
  DSA_P134: {
    desc: 'Độ chênh lệch của hoán vị được định nghĩa là tổng khoảng cách của các số cạnh nhau, trong đó khoảng cách được tính bằng hiệu của số đứng trước trừ đi số đứng ngay sau nó.\nVí dụ: với N = 4, khoảng cách của hoán vị 2 – 4 – 3 – 1 là (2 - 4) + (4 - 3) + (3 - 1) = 1.\nKhoảng cách của hoán vị 4 – 1 – 3 – 2 là (4 - 1) + (1 - 3) + (3 - 2) = 2.\nViết chương trình liệt kê các hoán vị của N số tự nhiên đầu tiên và thoả mãn có khoảng cách lớn hơn 0.',
    inputDesc: 'Chỉ có 1 dòng ghi số N (2 ≤ N ≤ 9).',
    outputDesc: 'Ghi ra lần lượt các hoán vị thoả mãn theo thứ tự từ điển.'
  },
  DSA_P140: {
    desc: 'Liệt kê các xâu nhị phân cách nhau đúng K vị trí.\nTức là, nếu đánh số thứ tự từ 0, thì bạn cần liệt kê các xâu thứ: 0, K, 2K, 3K, … trong 2^N xâu theo thứ tự từ điển.',
    inputDesc: 'Chỉ có một dòng ghi 2 số N và K (2 < N < 20, 1 < K < 10).',
    outputDesc: 'Ghi ra các xâu nhị phân thoả mãn, mỗi xâu trên 1 dòng. Các số trong xâu, mỗi số cách nhau một khoảng trống.'
  },
  DSA_P205: {
    desc: 'Cho xâu ký tự S có N chữ số thập phân. Hãy liệt kê các số khác nhau có K chữ số lấy từ K vị trí khác nhau trong xâu S theo thứ tự từ nhỏ đến lớn.',
    inputDesc: '• Dòng đầu ghi số test T (T < 10).\n• Dòng thứ 2 ghi xâu S, sau đó là một dấu cách, rồi đến số K (1 < K < N < 20).',
    outputDesc: 'Với mỗi bộ test, ghi ra các số khác nhau tạo được theo thứ tự từ nhỏ đến lớn.'
  },
  DSA_P214: {
    desc: 'Cho hai số N và M. Có tất cả N! hoán vị của N số nguyên dương đầu tiên, được đánh số từ 1 đến N!. Hãy liệt kê các hoán vị của N số tự nhiên đầu tiên và có thứ tự là bội số của M.',
    inputDesc: 'Chỉ có 1 dòng ghi hai số N và M (1 < N < 10; 1 < M < N!).',
    outputDesc: 'Ghi ra các hoán vị thoả mãn điều kiện, mỗi hoán vị trên một dòng, mỗi số cách nhau một dấu cách.'
  },
  DSA_P288: {
    desc: 'Xâu AB là dãy ký tự chỉ bao gồm hai chữ cái A và B.\nHãy liệt kê các xâu AB độ dài N thỏa mãn cả 2 điều kiện: Đều có cả ký tự A và B.',
    inputDesc: 'Chỉ có 1 dòng ghi số N (2 < N < 15).',
    outputDesc: 'Ghi ra lần lượt các xâu AB thỏa mãn điều kiện theo thứ tự từ điển.'
  },
  DSA_P297: {
    desc: 'Xâu tam phân độ dài N được định nghĩa là xâu được tạo bởi 3 ký tự số 0, 1, 2.\nHãy liệt kê các xâu tam phân có thứ tự chẵn (theo thứ tự từ điển, thứ tự tính từ 1).',
    inputDesc: 'Chỉ có 1 dòng ghi số N (2 < N < 12).',
    outputDesc: 'Ghi ra các xâu tam phân có thứ tự chẵn kèm theo thứ tự như ví dụ.'
  },
  DSA_P298: {
    desc: 'Bài toán của bạn hôm nay là hãy liệt kê các hoán vị của N số nguyên dương đầu tiên, và có thứ tự là một số trong dãy Fibonacci (thứ tự tính từ 1).',
    inputDesc: 'Chỉ có 1 dòng ghi số N (2 < N < 20).',
    outputDesc: 'Ghi ra các hoán vị có thứ tự là các số trong dãy Fibonacci. Xem ví dụ để hiểu rõ hơn cách ghi kết quả.'
  },
  DSA_P299: {
    desc: 'Bài toán của bạn hôm nay là hãy liệt kê các tổ hợp chập K của N số nguyên dương đầu tiên, và có thứ tự là một số trong dãy Fibonacci (thứ tự tính từ 1).',
    inputDesc: 'Chỉ có 1 dòng ghi hai số N và K (2 < K < N < 20).',
    outputDesc: 'Ghi ra các tổ hợp có thứ tự là các số trong dãy Fibonacci. Xem ví dụ để hiểu rõ hơn cách ghi kết quả.'
  },
  DSA_P300: {
    desc: 'Bài toán của bạn hôm nay là hãy liệt kê các xâu nhị phân có độ dài N và có thứ tự là một số trong dãy Fibonacci (thứ tự tính từ 1).',
    inputDesc: 'Chỉ có 1 dòng ghi số N (2 < N < 15).',
    outputDesc: 'Ghi ra các xâu nhị phân có thứ tự là các số trong dãy Fibonacci. Xem ví dụ để hiểu rõ hơn cách ghi kết quả.'
  },
  DSA_P301: {
    desc: 'Cho tập hợp A gồm N phần tử. Nhiệm vụ của bạn là hãy in ra các tập con thỏa mãn tổng giá trị các phần tử ≤ số K cho trước.',
    inputDesc: '• Dòng đầu tiên là số nguyên N và K (2 ≤ N ≤ 9, K ≤ 100).\n• Dòng tiếp theo gồm N số nguyên A[i] (1 ≤ A[i] ≤ 100).',
    outputDesc: '• Với mỗi tập con thỏa mãn, in ra 2 dòng:\n  - Dòng thứ nhất là các vị trí (chỉ số trong mảng, tính từ 1) của các phần tử được lựa chọn. Ghép các vị trí này thành một xâu ký tự S.\n  - Dòng thứ hai là tổng của các phần tử dưới dạng “Sum = X”.\n  - Lưu ý có dấu cách trước và sau dấu bằng.\n• Độ ưu tiên:\n  - Tập con có tổng giá trị các phần tử nhỏ hơn được in ra trước.\n  - Nếu 2 tập con có tổng bằng nhau, tập con nào có thứ tự từ điển của xâu S nhỏ hơn thì in ra trước.\n• Nếu không có tập con nào thỏa mãn, in ra -1.'
  },
  DSA_P303: {
    desc: 'Cho danh sách N xâu ký tự. Mỗi xâu có độ dài không quá 100 và chỉ bao gồm các ký tự viết thường từ a đến z.\nHãy đếm xem có bao nhiêu tập con của tập N xâu kể trên khi ghép lại sẽ đầy đủ 26 chữ cái từ a đến z.',
    inputDesc: '• Dòng đầu ghi số N (1 ≤ N ≤ 25).\n• Tiếp theo là N dòng, mỗi dòng ghi một xâu ký tự viết thường. Dữ liệu đảm bảo không có hai xâu nào giống nhau.',
    outputDesc: 'Ghi ra tổng số tập con của tập N từ thỏa mãn đầy đủ 26 ký tự chữ cái.'
  },
  DSA_P399: {
    desc: 'Hãy liệt kê các tổ hợp chập K của N số tự nhiên đầu tiên, nhưng chỉ cần liệt kê các tổ hợp cách nhau đúng K vị trí. Tức là nếu đánh số thứ tự từ 0 thì cần liệt kê các tổ hợp tại vị trí 0, K, 2K, 3K, … theo thứ tự từ điển.',
    inputDesc: 'Chỉ có 1 dòng ghi hai số N và K. Trong đó 2 < N < 30; 2 < K < 15.',
    outputDesc: 'Ghi ra các tổ hợp thoả mãn trên từng dòng, mỗi số cách nhau một khoảng trống.'
  },
  DSA_P483: {
    desc: 'Cho số nguyên dương N và ba ký tự viết hoa.\nHãy liệt kê tất cả các dãy N ký tự được tạo nên từ 3 ký tự trên, theo thứ tự từ điển.',
    inputDesc: '• Dòng 1 ghi số N (3 < N < 10).\n• Dòng 2 ghi 3 chữ cái viết hoa (Có thể trùng nhau).',
    outputDesc: 'Ghi các xâu ký tự tạo được theo thứ tự từ điển, mỗi xâu trên một dòng.'
  },
  DSA_P489: {
    desc: 'Cho hai số nguyên dương N và K. Hãy liệt kê tất cả các dãy nhị phân trong đó có xuất hiện ít nhất một dãy có nhiều hơn K số 1 liên tiếp.',
    inputDesc: 'Chỉ có 1 dòng ghi hai số N và K. Trong đó 2 < N < 20; 1 < K < N.',
    outputDesc: 'Ghi ra tất cả các dãy nhị phân thoả mãn yêu cầu của đề bài theo thứ tự từ điển, mỗi dãy trên một dòng, trong đó các ký tự 0 và 1 viết liền nhau.'
  },
  DSA_P495: {
    desc: 'Cho số nguyên dương N và số K < N.\nHãy liệt kê các tổ hợp chập K của N số tự nhiên đầu tiên, sao cho số lượng số chẵn trong tổ hợp nhiều hơn số lượng số lẻ.',
    inputDesc: 'Chỉ có 1 dòng ghi hai số N và K (1 < K < N < 20).',
    outputDesc: 'Ghi ra lần lượt các tổ hợp thỏa mãn theo thứ tự từ điển, mỗi tổ hợp trên một dòng, mỗi số cách nhau 1 khoảng trống.'
  },
  DSA_P496: {
    desc: 'Cho số nguyên dương N và ba chữ số khác 0.\nHãy liệt kê tất cả các số nguyên có N chữ số tạo được từ 3 chữ số trên, theo thứ tự tăng dần.',
    inputDesc: '• Dòng 1 ghi số N (3 < N < 10).\n• Dòng 2 ghi 3 chữ số (khác 0 nhưng có thể trùng nhau).',
    outputDesc: 'Ghi các xâu ký tự tạo được theo thứ tự từ điển, mỗi xâu trên một dòng.'
  },
  DSA_P500: {
    desc: 'Cho số nguyên dương N và số K < N.\nMột tổ hợp chập K của N số tự nhiên đầu tiên được gọi là "xa cách" nếu tổng khoảng cách giữa các số cạnh nhau trong biểu diễn tổ hợp có giá trị lớn hơn K.\nVí dụ nếu N = 5, K = 3 thì tổ hợp 1 2 5 là 1 tổ hợp xa cách vì tổng khoảng cách giữa các số cạnh nhau bằng 1 + 3 = 4.\nViết chương trình liệt kê tất cả các tổ hợp xa cách theo thứ tự từ điển.',
    inputDesc: 'Chỉ có 1 dòng ghi hai số N và K (1 < K < N < 20).',
    outputDesc: 'Ghi ra lần lượt các tổ hợp thỏa mãn theo thứ tự từ điển, mỗi tổ hợp trên một dòng, mỗi số cách nhau 1 khoảng trống.'
  },
  BS0101: {
    desc: 'Cho hai số nguyên dương N và K. Hãy liệt kê các tổ hợp chập K của N số nguyên dương đầu tiên, sao cho tổng các số trong tổ hợp là một số nguyên tố.',
    inputDesc: 'Chỉ có 1 dòng ghi 2 số N và K. Trong đó 2 < N < 30; 1 < K < N.',
    outputDesc: 'Ghi các tổ hợp thỏa mãn theo thứ tự từ điển, mỗi tổ hợp trên một dòng.'
  },
  BS0102: {
    desc: 'Cho hai số nguyên dương N và K. Hãy liệt kê các tổ hợp chập K của N số nguyên dương đầu tiên, sao cho tổng các số trong tổ hợp là một số trong dãy số Fibonacci.',
    inputDesc: 'Chỉ có 1 dòng ghi 2 số N và K. Trong đó 2 < N < 30; 1 < K < N.',
    outputDesc: 'Ghi các tổ hợp thỏa mãn theo thứ tự từ điển, mỗi tổ hợp trên một dòng.'
  },
  DSA_B53: {
    desc: 'Cho dãy số A có N phần tử và 1 số nguyên dương S. Một dãy con của A (Có thể không liên tiếp) được tạo ra bằng cách xoá đi một vài phần tử của A (Có thể không xoá đi phần tử nào, nhưng không được xoá cả dãy) và vẫn phải giữ nguyên thứ tự các phần tử còn lại.\nHãy cho biết, với cách định nghĩa như vậy, tập A có bao nhiêu dãy con có tổng bằng S.',
    inputDesc: '• Dòng đầu ghi 2 số N, S (2 ≤ N ≤ 20, 0 ≤ S ≤ 10^3).\n• Dòng thứ hai ghi N số của mảng A, mỗi số cách nhau một khoảng trống.',
    outputDesc: 'Ghi ra số tập con thoả mãn yêu cầu của đề bài.'
  },
  DSA_B54: {
    desc: 'Xâu tam phân độ dài N được định nghĩa là xâu được tạo bởi 3 ký tự A, B, C.\nViết chương trình liệt kê các xâu tam phân có thứ tự lẻ (theo thứ tự từ điển, thứ tự tính từ 1).',
    inputDesc: 'Chỉ có 1 dòng ghi số N (2 < N < 12).',
    outputDesc: 'Ghi ra các xâu tam phân có thứ tự lẻ kèm theo thứ tự như ví dụ.'
  },
  DSA_B55: {
    desc: 'Cho ba số nguyên dương N, K và M. Hãy liệt kê các tổ hợp chập K của N số nguyên dương đầu tiên, sao cho trong tổ hợp đó có số M.',
    inputDesc: 'Chỉ có 1 dòng ghi 3 số N, K và M. Trong đó 2 < N < 30; 1 < K < N; 1 < M < N.',
    outputDesc: 'Ghi các tổ hợp thỏa mãn theo thứ tự từ điển, mỗi tổ hợp trên một dòng.'
  },
  XA01: {
    desc: 'Cho hai số N và M với 0 < M ≤ N < 10.\nHãy liệt kê các hoán vị của N số nguyên dương đầu tiên mà số M luôn đứng đầu.\nCác hoán vị thỏa mãn cần liệt kê theo thứ tự từ điển.',
    inputDesc: 'Chỉ có một dòng ghi hai số N và M.',
    outputDesc: 'Liệt kê lần lượt các hoán vị thỏa mãn. Mỗi hoán vị trên một dòng.'
  },
  XA02: {
    desc: 'Cho hai số N và M với 0 < M ≤ N < 10.\nHãy liệt kê các hoán vị của N số nguyên dương đầu tiên mà số M luôn đứng cuối.\nCác hoán vị thỏa mãn cần liệt kê theo thứ tự từ điển.',
    inputDesc: 'Chỉ có một dòng ghi hai số N và M.',
    outputDesc: 'Liệt kê lần lượt các hoán vị thỏa mãn. Mỗi hoán vị trên một dòng.'
  },
  DSA_P016: {
    desc: 'Cho một bàn cờ 8 × 8, mỗi ô có một giá trị A[i][j] nhất định (0 ≤ A[i][j] ≤ 100), tương ứng với điểm số đạt được nếu như bạn đặt một quân cờ vào đó.\nNhiệm vụ của bạn là đặt 8 quân hậu lên bàn cờ, sao cho không có 2 quân nào ăn nhau, và số điểm đạt được là lớn nhất.',
    inputDesc: 'Dòng đầu tiên là số lượng bộ test T (T ≤ 20).\nMỗi test gồm 8 dòng, mỗi dòng 8 số nguyên mô tả bàn cờ.',
    outputDesc: 'Với mỗi test, ghi ra thứ tự bộ test và giá trị điểm lớn nhất đạt được trên một dòng.'
  },
  DSA_P032: {
    desc: 'Cho n thành phố đánh số từ 1 đến n và các tuyến đường giao thông hai chiều giữa chúng, mạng lưới giao thông này được cho bởi mảng C[1..n, 1..n] ở đây C[i][j] = C[j][i] là chi phí đi đoạn đường trực tiếp từ thành phố i đến thành phố j.\nMột người du lịch xuất phát từ thành phố 1, muốn đi thăm tất cả các thành phố còn lại mỗi thành phố đúng 1 lần và cuối cùng quay lại thành phố 1. Hãy chỉ ra chi phí ít nhất mà người đó phải bỏ ra.',
    inputDesc: 'Dòng đầu tiên là số nguyên n - số thành phố (n ≤ 15); n dòng sau, mỗi dòng chứa n số nguyên thể hiện cho mảng 2 chiều C.',
    outputDesc: 'Đường đi của người đó và chi phí phải bỏ ra.'
  },
  DSA_P066: {
    desc: 'Công viên PTIT thiết kế trò chơi đu quay có 4 góc. Mỗi góc ngồi được tối đa 3 người. Để chiếc đu quay này có thể vận hành an toàn thì cần sắp xếp sao cho tổng khối lượng của các góc chênh lệch ít nhất có thể.\nCó đúng 12 người chơi. Hãy tính chênh lệch ít nhất có thể của nhóm “nặng nhất” và nhóm “nhẹ nhất”.',
    inputDesc: 'Gồm 12 số (có thể viết trên một dòng hoặc nhiều dòng nhưng không có dòng trống) lần lượt là khối lượng của 12 người chơi (giá trị không quá 10^6).',
    outputDesc: 'In ra giá trị chênh lệch ít nhất.'
  }
};
