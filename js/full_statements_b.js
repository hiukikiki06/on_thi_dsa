// Đề bài đầy đủ nguyên văn từ PDF — Nhóm Stack, Queue, Cây nhị phân & Đề thi tổng hợp

export const FULL_STATEMENTS_B = {
  // ===== STACK =====
  DSA_P010: {
    desc: 'Cho dãy số A[] có N phần tử là các số nguyên dương không quá 6 chữ số. Người ta tạo ra ma trận C[][] như sau:\n• Kích thước của C là N*N.\n• Với chỉ số tính từ 1 thì C[i][j] = j * min(A[i], A[i+1], …, A[i + j - 1]). Trong đó: 1 ≤ j ≤ n; 1 ≤ i ≤ N - j + 1.\nHãy tìm giá trị lớn nhất của ma trận C.',
    inputDesc: '• Dòng đầu ghi số N (1 ≤ N ≤ 10^5).\n• Dòng tiếp theo ghi N số của dãy A[], các giá trị đều dương và không quá 10^6.',
    outputDesc: 'Ghi ra giá trị lớn nhất tính được.'
  },
  DSA_P052: {
    desc: 'Cho một biểu thức đúng, tức là các dấu ngoặc đơn đều đầy đủ mở và đóng, đảm bảo đúng thứ tự. Hãy viết chương trình đánh số các cặp dấu ngoặc theo thứ tự xuất hiện, tính từ 1.\nVí dụ với biểu thức (a + (b * c)) + (d/e) ta có thứ tự của các cặp ‘(’, ‘)’ là 1 2 2 1 3 3.',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng bộ test T (không quá 100).\n• Những dòng kế tiếp đưa vào các bộ test. Mỗi bộ test là một biểu thức số học được đưa vào trên một dòng, độ dài không quá 10^6.',
    outputDesc: 'Với mỗi bộ test, in ra thứ tự của dấu ngoặc xuất hiện, mỗi số cách nhau 1 dấu cách.'
  },
  DSA_P053: {
    desc: 'Cho một dãy số A có N phần tử. Với mỗi vị trí thứ i trong dãy, hãy tính độ dài của đoạn liên tiếp tính từ i trở về phía trước mà các giá trị đều nhỏ hơn hoặc bằng A[i].',
    inputDesc: 'Dòng đầu ghi số bộ test (không quá 10). Mỗi test có 2 dòng.\n• Dòng đầu tiên gồm 1 số nguyên N (1 ≤ N ≤ 10^5).\n• Dòng tiếp theo gồm N số nguyên A1, A2, …, AN (1 ≤ A[i] ≤ 10^6).',
    outputDesc: 'Với mỗi bộ test, in ra dãy kết quả trên một dòng.'
  },
  DSA_P054: {
    desc: 'Cho bảng có kích thước M*N các ô vuông đơn vị.\nVới mỗi dãy số A có N phần tử và các giá trị A[i] thỏa mãn nguyên dương, không vượt quá M, người ta tiến hành tô các ô trong bảng như sau:\n• Tô từ trên xuống dưới trong từng cột.\n• Với cột thứ i, đầu tiên tô A[i] ô màu vàng, tiếp theo là M – A[i] ô màu xanh.\nHãy tính diện tích hình chữ nhật lớn nhất thỏa mãn:\n• Cạnh hình chữ nhật song song với cạnh của bảng.\n• Tất cả các ô trong hình chữ nhật đều cùng màu.',
    inputDesc: '• Dòng đầu tiên ghi hai số M và N (0 < N, M ≤ 10^6).\n• Dòng thứ 2 ghi N số của dãy A thỏa mãn ràng buộc đề bài.',
    outputDesc: 'Ghi ra giá trị diện tích tính được.'
  },
  DSA_P055: {
    desc: 'Cho dãy số nguyên A[]. Đếm số cặp (i, j) với i < j thỏa mãn từ vị trí i đến vị trí j không có số nào lớn hơn A[i] hoặc A[j].',
    inputDesc: '• Dòng đầu ghi số N là số phần tử của A[] (1 ≤ N ≤ 5.10^5).\n• Dòng thứ hai là N số của mảng A (1 ≤ A[i] ≤ 10^9).',
    outputDesc: 'Ghi ra số cặp (i, j) đếm được.'
  },
  DSA_P061: {
    desc: 'Cho biểu thức được tạo bởi các cặp “(”, “)”, “[”, “]”, “{”, “}”.\nHãy cho biết các cặp “(”, “)”, “[”, “]”, “{”, “}” viết đúng hay không đúng trong biểu thức.\nVí dụ:\n• exp = “[()]{}{[()()]()}” là biểu thức đúng (true)\n• exp = “[(])” là sai (false).',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng bộ test T;\n• Những dòng tiếp theo mỗi dòng đưa vào một bộ test. Mỗi bộ test là một biểu thức exp.\n• Ràng buộc: 1 ≤ T ≤ 100; 2 ≤ length(exp) ≤ 10^6.',
    outputDesc: 'Đưa ra kết quả mỗi test theo từng dòng.'
  },
  DSA_P062: {
    desc: 'Cho một xâu chỉ gồm các kí tự ‘(’, ‘)’, ‘[’, ‘]’. Một dãy ngoặc đúng được định nghĩa như sau:\n• Xâu rỗng là 1 dãy ngoặc đúng.\n• Nếu A là 1 dãy ngoặc đúng thì (A), [A] là 1 dãy ngoặc đúng.\n• Nếu A và B là 2 dãy ngoặc đúng thì AB là 1 dãy ngoặc đúng.\nCho một xâu S. Tìm xâu con liên tiếp của S (X) sao cho X là một dãy ngoặc đúng và có số lượng dấu “[” lớn nhất.',
    inputDesc: 'Duy nhất xâu S có độ dài không quá 1000.',
    outputDesc: 'In ra số lượng dấu "[" lớn nhất trong xâu con X tìm được.'
  },
  DSA_P063: {
    desc: 'Cho mảng A[] chỉ bao gồm các ký tự I hoặc D. Ký tự I được hiểu là tăng (Increasing), ký tự D được hiểu là giảm (Decreasing). Sử dụng các số từ 1 đến 9, hãy đưa ra số nhỏ nhất được đoán nhận từ mảng A[]. Chú ý, các số không được phép lặp lại. Dưới đây là một số ví dụ mẫu:\n• A[] = “I” : số tăng nhỏ nhất là 12.\n• A[] = “D” : số giảm nhỏ nhất là 21.\n• A[] = “DD” : số giảm nhỏ nhất là 321.\n• A[] = “DDIDDIID” : số thỏa mãn 321654798.',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng bộ test T.\n• Những dòng kế tiếp đưa vào T bộ test. Mỗi bộ test là một xâu ID.\n• T, Length(A) thỏa mãn ràng buộc: 1 ≤ T ≤ 100; 1 ≤ Length(A) ≤ 9.',
    outputDesc: 'Đưa ra kết quả mỗi test theo từng dòng.'
  },
  DSA_P064: {
    desc: 'Trên thượng lưu sông High River, một con đập lớn đang được xây dựng. Do dòng sông chảy xiết, các kĩ sư thiết kế N bức tường chắn nước tại các vị trí L[i], có độ cao tương ứng bằng H[i]. Mỗi bức tường có độ dày bằng 1 đơn vị.\nGiả sử lưu lượng nước đổ về là K đơn vị thể tích. Các bạn giúp các kĩ sư hãy tính toán xem vị trí bức tường cuối cùng sẽ bị nước tràn qua?',
    inputDesc: '• Dòng đầu tiên là số lượng bộ test T (T ≤ 20).\n• Mỗi test bắt đầu bởi số lượng bức tường N (N ≤ 10^5).\n• Dòng thứ hai gồm N số nguyên L[] mô tả vị trí của các bức tường (1 ≤ L[i] ≤ 10^9, L[i] > L[i-1]+1).\n• Dòng thứ ba gồm N số nguyên H[] mô tả chiều cao của bức tường (1 ≤ H[i] ≤ 10^5).\n• Tiếp theo là số lượng truy vấn Q (Q ≤ 10^5).\n• Q dòng tiếp theo, mỗi dòng gồm một số nguyên K (1 ≤ K ≤ 10^15).',
    outputDesc: 'Với mỗi truy vấn, hãy in ra đáp án trên một dòng. Nếu bức tường thứ nhất không bị vượt qua, in ra 0.'
  },
  DSA_P065: {
    desc: 'Cho một biểu thức đúng và có các đặc điểm:\n• Có thể chứa dấu cách thừa.\n• Các toán hạng chỉ là 1 chữ cái viết hoa.\n• Các toán tử chỉ thuộc 1 trong 2 loại: + hoặc –.\nMột cặp ngoặc được xem là thừa nếu:\n• Bên trong nó không có toán tử. Ví dụ: ((A)).\n• Khi biểu thức chỉ có + và -, dấu + trước ngoặc cũng thừa. Ví dụ: +(A – B).\nViết chương trình loại bỏ dấu ngoặc thừa, dấu cách thừa mà vẫn giữ nguyên ý nghĩa biểu thức.',
    inputDesc: '• Dòng đầu là số bộ test T (1 ≤ T ≤ 10).\n• Mỗi bộ test là một biểu thức đúng, độ dài không quá 255 kí tự.',
    outputDesc: 'Với mỗi biểu thức, in ra trên một dòng biểu thức không có các dấu ngoặc thừa.'
  },
  DSA_P088: {
    desc: 'Cho một câu văn bản kết thúc với dấu chấm, trong đó chỉ có các chữ cái Tiếng Anh và các dấu ngoặc kiểu ngoặc đơn (,) hoặc ngoặc vuông [,].\nNếu chỉ xét các cặp dấu ngoặc, bạn hãy kiểm tra xem câu văn bản trên có viết đúng quy tắc hay không. Tức là các cặp dấu ngoặc đều viết mở và đóng đầy đủ, đúng thứ tự.',
    inputDesc: '• Dòng đầu ghi số bộ test (không quá 4000).\n• Mỗi test viết trên một dòng câu văn bản có độ dài không quá 100, luôn kết thúc bởi dấu chấm.',
    outputDesc: 'Ghi ra YES hoặc NO tùy thuộc kết quả kiểm tra.'
  },
  DSA_P091: {
    desc: 'Cho một biểu thức toán học với các dấu ngoặc đơn, các toán hạng và các toán tử.\nVới mỗi cặp dấu ngoặc đúng, hãy thay thế dấu mở ngoặc thành số 0 và dấu đóng ngoặc thành số 1. Với các vị trí dấu ngoặc không đúng thì thay thế bằng số -1.\nVí dụ biểu thức ((a+b)- (c+d) thì sẽ được thay thế thành -10a+b1-0c+d1.',
    inputDesc: '• Dòng đầu ghi số bộ test.\n• Mỗi bộ test là một biểu thức có độ dài không quá 1000.',
    outputDesc: 'Với mỗi bộ test, viết trên một dòng xâu ký tự sau khi đã thay thế dấu ngoặc.'
  },
  DSA_P096: {
    desc: 'Cho bảng hình chữ nhật có kích thước N x M, các ô trong bảng chỉ nhận giá trị 0 hoặc 1.\nNhiệm vụ của bạn là hãy tìm hình chữ nhật chứa toàn số 1, các cạnh song song với trục tọa độ và có diện tích lớn nhất có thể.',
    inputDesc: '• Dòng đầu tiên là số lượng bộ test T (T ≤ 20).\n• Mỗi test bắt đầu bởi hai số nguyên N và M (N, M ≤ 1000).\n• N dòng tiếp theo, mỗi dòng gồm M số nguyên mô tả bảng.',
    outputDesc: 'Với mỗi test, in ra kích thước 2 cạnh của hình chữ nhật (cạnh nhỏ và cạnh lớn). Nếu có nhiều đáp án, in ra đáp án thỏa mãn hiệu của cạnh lớn và cạnh nhỏ là bé nhất có thể.'
  },
  DSA_P114: {
    desc: 'Cho mảng A[] gồm N phần tử.\nNhiệm vụ của bạn là tìm tổng của tất cả các phần tử lớn nhất của mỗi dãy con liên tục.\nVí dụ: Với mảng A[] = {1, 3, 1, 7} ta có kết quả là 42 (tổng max của tất cả 10 dãy con liên tiếp).',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng bộ test T.\n• Mỗi bộ test gồm hai dòng:\n  - Dòng thứ nhất đưa vào số phần tử của mảng N.\n  - Dòng thứ hai là N phần tử của mảng A[]; các số được viết cách nhau một dấu cách.\n• T, N, A[i] thỏa mãn ràng buộc: 1 ≤ T ≤ 100; 1 ≤ N ≤ 10^6; 1 ≤ A[i] ≤ 1000.',
    outputDesc: 'Đưa ra kết quả mỗi test theo từng dòng.'
  },
  DSA_P136: {
    desc: 'Cho một xâu ký tự biểu diễn một đoạn gõ phím, trong đó có 3 ký tự đặc biệt.\n- Kí tự ‘-’ biểu diễn phím Backspace: kí tự ở đằng trước con trỏ (nếu có) bị xóa.\n- Kí tự ‘<’ biểu diễn phím sang trái: con trỏ sang trái 1 kí tự, nếu có thể.\n- Kí tự ‘>’ biểu diễn phím sang phải: con trỏ sang phải 1 kí tự, nếu có thể.\nCác kí tự khác là các chữ cái tiếng Anh (in hoa lẫn in thường) hoặc các chữ số sẽ được chèn vào vị trí hiện tại của con trỏ.\nHãy giải mã xâu ký tự và in ra kết quả cuối cùng.',
    inputDesc: 'Chỉ có 1 xâu ký tự theo mô tả, độ dài không quá 10^6.',
    outputDesc: 'Ghi ra kết quả giải mã.'
  },
  DSA_P203: {
    desc: 'Biểu thức dưới dạng hậu tố là phép biểu diễn biểu thức trong đó phép toán được đặt sau hai toán hạng. Ví dụ AB+CD-* (tương ứng với biểu thức trung tố (A+B)*(C-D)).\nHãy viết chương trình tính toán giá trị của biểu thức hậu tố.',
    inputDesc: '• Dòng đầu tiên là số lượng bộ test T (T ≤ 20).\n• Mỗi test gồm 02 dòng:\n  - Dòng đầu tiên là số nguyên N (N ≤ 1000), là số lượng toán tử và toán hạng.\n  - Dòng thứ hai là biểu thức hậu tố với N toán tử và toán hạng.\n• Các toán hạng và toán tử cách nhau bởi một dấu cách, có thể nhiều chữ số, có thể âm. Phép chia lấy phần nguyên. Trị tuyệt đối kết quả ≤ 10^18.',
    outputDesc: 'Với mỗi test, in ra giá trị biểu thức tìm được.'
  },
  DSA_P204: {
    desc: 'Biểu thức dưới dạng tiền tố là phép biểu diễn biểu thức trong đó phép toán được đặt trước hai toán hạng. Ví dụ + * A B / C D tương ứng với biểu thức trung tố A * B + C / D.\nHãy viết chương trình tính toán giá trị của biểu thức tiền tố.',
    inputDesc: '• Dòng đầu tiên là số lượng bộ test T (T ≤ 20).\n• Mỗi test gồm 02 dòng:\n  - Dòng đầu tiên là số nguyên N (N ≤ 1000), là số lượng toán tử và toán hạng.\n  - Dòng thứ hai là biểu thức tiền tố với N toán tử và toán hạng.\n• Các toán hạng và toán tử cách nhau bởi một dấu cách, có thể nhiều chữ số, có thể âm. Phép chia lấy phần nguyên. Trị tuyệt đối kết quả ≤ 10^18.',
    outputDesc: 'Với mỗi test, in ra giá trị biểu thức tìm được.'
  },
  DSA_P207: {
    desc: 'Biểu thức dưới dạng hậu tố là phép biểu diễn biểu thức trong đó phép toán được đặt sau hai toán hạng.\nBiểu thức dưới dạng tiền tố là phép biểu diễn biểu thức trong đó phép toán được đặt trước hai toán hạng.\nCho một biểu thức ở một trong hai dạng hậu tố hoặc tiền tố. Hãy tính giá trị biểu thức đó.',
    inputDesc: '• Dòng đầu tiên là số lượng bộ test T (T ≤ 20).\n• Mỗi test gồm 02 dòng:\n  - Dòng đầu tiên là số nguyên N (N ≤ 1000), là số lượng toán tử và toán hạng.\n  - Dòng thứ hai là biểu thức hậu tố hoặc tiền tố với N toán tử và toán hạng.\n• Các toán hạng có thể nhiều chữ số, có thể âm. Phép chia lấy phần nguyên. Trị tuyệt đối kết quả ≤ 10^18.',
    outputDesc: 'Với mỗi test, in ra giá trị biểu thức tìm được.'
  },
  DSA_P220: {
    desc: 'Cho N cây cột, trong đó cột thứ i có chiều cao là h[i].\nCon ếch xuất phát từ một vị trí nào đó và chỉ được phép nhảy đến cây cột gần nhất có chiều cao lớn hơn cột hiện tại.\nCó Q truy vấn, mỗi truy vấn cho biết điểm xuất phát. Hãy tính số bước nhảy mà con ếch có thể thực hiện được từ điểm xuất phát.',
    inputDesc: '• Dòng đầu ghi hai số N và Q (1 ≤ N, Q ≤ 10^5).\n• Dòng thứ hai ghi N số của dãy h[], các giá trị nguyên dương và không quá 10^9.\n• Q dòng tiếp theo, mỗi dòng ghi một vị trí xuất phát (chỉ số tính từ 1 đến N).',
    outputDesc: 'Ghi ra Q dòng là số bước nhảy mà con ếch có thể thực hiện tương ứng với mỗi truy vấn.'
  },
  DSA_P484: {
    desc: 'Cho dãy số A[] có N số nguyên và một số nguyên K. Tính độ dài dãy con liên tiếp dài nhất của A[] sao cho trung bình cộng của dãy con đó lớn hơn hoặc bằng K.',
    inputDesc: '• Dòng đầu ghi hai số N và K (1 ≤ N ≤ 10^6; |K| ≤ 10^6).\n• Dòng thứ hai ghi N số của dãy A[] (|A[i]| ≤ 10^6).',
    outputDesc: '• Ghi ra độ dài dãy con liên tiếp dài nhất có trung bình cộng lớn hơn hoặc bằng K.\n• Nếu không tìm được dãy nào thỏa mãn thì ghi ra số 0.'
  },
  DSAKT081: {
    desc: 'Cho biểu thức số học bất kỳ. Nhiệm vụ của bạn là xác định độ dài lớn nhất của các cặp đóng mở ngoặc đúng lồng nhau. Ví dụ với biểu thức P = “( ((X)) (((Y))) )” ta có độ dài các cặp đóng mở ngoặc lồng nhau đúng là 4.\nNếu biểu thức không đúng hãy đưa ra -1.',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng bộ test T (1 ≤ T ≤ 100).\n• Những dòng kế tiếp đưa vào các bộ test. Mỗi bộ test là một biểu thức số học được đưa vào trên một dòng. Độ dài biểu thức không quá 10^6.',
    outputDesc: 'Đưa ra kết quả mỗi test theo từng dòng.'
  },
  DSA_S22: {
    desc: 'Cho dãy số A[] có N phần tử. Với mỗi độ dài X, chúng ta có được N - X + 1 dãy con liên tiếp:\n• B1[] = {A[1], A[2], ..., A[X]}\n• B2[] = {A[2], A[3], ..., A[X + 1]}\n• ...\n• BN-X+1[] = {A[N - X + 1], ..., A[N]}\nGọi Min[B] là giá trị phần tử nhỏ nhất của dãy con B[].\nHãy tính giá trị S[X] = Max{Min[B1], Min[B2], ..., Min[BN-X+1]}.',
    inputDesc: '• Dòng đầu tiên là số nguyên N (N ≤ 2000).\n• Dòng tiếp theo gồm N số A[i] (1 ≤ A[i] ≤ 10^9).',
    outputDesc: 'Với mỗi độ dài dãy số từ X = 1 đến N, hãy in ra giá trị S[X] tìm được.'
  },

  // ===== QUEUE =====
  DSA_P006: {
    desc: 'Trên bàn cờ vua kích thước 8*8 thì quân vua được phép di chuyển đến cả 8 ô liền kề theo cả đường dọc và đường chéo. Tất nhiên quân vua sẽ không thể di chuyển được ra ngoài bàn cờ. Cho 2 ô trên bàn cờ gọi là ô bắt đầu và ô kết thúc. Hãy tính xem quân vua cần ít nhất bao nhiêu bước để di chuyển từ ô bắt đầu đến ô kết thúc.',
    inputDesc: 'Có 2 cặp số nguyên s1, s2 và f1, f2 lần lượt là vị trí ô bắt đầu và ô kết thúc. Các vị trí đảm bảo nằm trong phạm vi bàn cờ.',
    outputDesc: 'Số bước đi ít nhất của quân vua.'
  },
  DSA_P058: {
    desc: 'Cho ma trận A kích thước N*M.\nHãy tìm số bước đi ít nhất để di chuyển từ vị trí A[1][1] đến vị trí A[N][M].\nBiết rằng mỗi bước từ vị trí (i, j) ta có thể di chuyển theo một trong ba hướng:\n• Hướng xuống dưới với số ô di chuyển là hiệu hai giá trị A[i][j] và A[i+1][j].\n• Hướng sang phải với số ô di chuyển là hiệu hai giá trị A[i][j] và A[i][j+1].\n• Hướng chéo xuống với số ô di chuyển là hiệu của hai giá trị A[i][j] và A[i+1][j+1].',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng test T.\n• Mỗi bộ test gồm N, M và các phần tử của ma trận A[][].\n• T, N, M, A[i][j] thỏa mãn: 1 ≤ T ≤ 100; 1 ≤ N, M, A[i][j] ≤ 10^3.',
    outputDesc: 'Đưa ra kết quả mỗi test theo từng dòng. Nếu không tìm được đường đi ghi ra -1.'
  },
  DSA_P069: {
    desc: 'Vua Titan và các hiệp sĩ bàn tròn thường gặp nhau vào đầu năm mới để ăn mừng tình bạn của họ. Để tưởng nhớ sự kiện này, ta xét một trò chơi trong đó có một quân vua và một quân mã được đặt ngẫu nhiên trên 2 ô riêng biệt trên bàn cờ kích thước N×N, có một số ô cấm (#) và ô tự do (.).\nTại mỗi bước cả 2 quân đều phải di chuyển theo quy tắc và không được đi vào ô cấm, hãy tìm cách di chuyển để chúng gặp nhau nhanh nhất.',
    inputDesc: '• Dòng đầu tiên là số nguyên N (N ≤ 100).\n• N dòng tiếp theo, mỗi dòng gồm 1 xâu có N ký tự mô tả bàn cờ:\n  - “.” thể hiện ô trống\n  - “#” thể hiện ô cấm\n  - “T” thể hiện vị trí vua đang đứng\n  - “M” thể hiện vị trí quân mã đang đứng.',
    outputDesc: 'In ra đáp án là số bước ít nhất để các quân gặp nhau. Nếu không thể gặp nhau, in -1.'
  },
  DSA_P135: {
    desc: 'Trên bàn cờ 8×8 đặt 4 quân cờ. Mỗi quân cờ có 2 cách di chuyển:\n• Sang trái, trên, phải, dưới nếu như ô cạnh đó là ô trống.\n• Nhảy qua một ô khác nếu như ô cạnh đó là một quân cờ khác (và ô ngay phía sau quân cờ đó phải là ô trống).\nMỗi bước, bạn chỉ được phép di chuyển 1 quân cờ.\nCho 2 trạng thái ST (Start) và EN (End) của bàn cờ. Bạn hãy kiểm tra xem có thể tạo được trạng thái EN từ trạng thái ST trong không quá 8 bước hay không?',
    inputDesc: '• Dòng đầu tiên là số lượng bộ test T (T ≤ 20).\n• Mỗi test gồm 2 dòng:\n  - Dòng đầu tiên chứa 8 số nguyên mô tả tọa độ 4 quân cờ của trạng thái xuất phát ST.\n  - Dòng thứ hai chứa 8 số nguyên mô tả tọa độ 4 quân cờ của trạng thái kết thúc EN.',
    outputDesc: 'Với mỗi test, in ra "YES" nếu di chuyển được từ ST tới EN với không quá 8 bước, in ra "NO" trong trường hợp ngược lại.'
  },

  // ===== CÂY NHỊ PHÂN =====
  DSA_P092: {
    desc: 'Cho cây nhị phân, nhiệm vụ của bạn là duyệt cây theo mức đảo ngược (reverse-level-order).',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng test T.\n• Mỗi bộ test gồm 2 dòng:\n  - Dòng đầu tiên đưa vào số N là số lượng cạnh của cây.\n  - Dòng tiếp theo đưa vào N bộ ba (u, v, x), trong đó u là node cha, v là node con, x = R nếu v là con phải, x = L nếu v là con trái.\n• T, N, u, v thỏa mãn: 1 ≤ T ≤ 100; 1 ≤ N ≤ 10^3; 1 ≤ u, v ≤ 10^4.',
    outputDesc: 'In ra kết quả duyệt cây theo mức đảo ngược của mỗi bộ test trên một dòng.'
  },
  DSA_P137: {
    desc: 'Một cây nhị phân được biểu diễn như một string trong đó các số trong string là giá trị của node, các xâu ký tự có giá trị “N” biểu diễn giá trị NULL của cây con trái hoặc cây con phải theo mức.\nPhép duyệt các node trên cây theo RNL được tiến hành bằng cách kiểm tra nếu cây khác rỗng ta duyệt RNL sang cây con phải, sau đó thăm node và duyệt RNL sang cây con trái.\nCho xâu ký tự biểu diễn cây nhị phân theo mức, nhiệm vụ của bạn là đưa ra kết quả của phép duyệt cây RNL.',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng bộ test T.\n• Những dòng tiếp theo đưa vào các xâu S là biểu diễn cây nhị phân theo mức.\n• Ràng buộc: 1 ≤ T ≤ 100; 1 ≤ length(S) ≤ 10000.',
    outputDesc: 'Đưa ra kết quả mỗi test theo từng dòng.'
  },
  DSA_NRL: {
    desc: 'Một cây nhị phân được biểu diễn như một string trong đó các số trong string là giá trị của node, các xâu ký tự có giá trị “N” biểu diễn giá trị NULL của cây con trái hoặc cây con phải theo mức.\nPhép duyệt các node trên cây theo NRL được tiến hành bằng cách kiểm tra nếu cây khác rỗng ta thăm node hiện tại và duyệt NRL sang cây con phải sau đó duyệt NRL sang cây con trái.\nCho xâu ký tự biểu diễn cây nhị phân theo mức, nhiệm vụ của bạn là đưa ra kết quả của phép duyệt cây NRL.',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng bộ test T.\n• Những dòng tiếp theo đưa vào các xâu S là biểu diễn cây nhị phân theo mức.\n• Ràng buộc: 1 ≤ T ≤ 100; 1 ≤ length(S) ≤ 10000.',
    outputDesc: 'Đưa ra kết quả mỗi test theo từng dòng.'
  },
  DSA_P212: {
    desc: 'Cho mảng A[] có N phần tử. Lấy phần tử A[0] làm gốc của cây, xây dựng cây nhị phân gần hoàn chỉnh với các phần tử còn lại A[1], A[2], ..., A[N-1]. Nhập lần lượt từng tầng của cây, mỗi tầng gồm 1, 2, 4, 8, ... phần tử.\nHãy in ra kết quả phép duyệt postorder của cây nhị phân gần hoàn chỉnh này.',
    inputDesc: '• Dòng đầu tiên là số nguyên bộ test T (T ≤ 100).\n• Mỗi test bắt đầu số nguyên N (1 ≤ N ≤ 10000).\n• Dòng tiếp theo gồm N số nguyên A[i] (0 ≤ A[i] ≤ 10000).',
    outputDesc: 'Với mỗi test, in ra kết quả của phép duyệt postorder trên một dòng.'
  },
  DSA_P213: {
    desc: 'Cho mảng A[] có N phần tử. Lấy phần tử A[0] làm gốc của cây, xây dựng cây nhị phân gần hoàn chỉnh với các phần tử còn lại A[1], A[2], ..., A[N-1]. Nhập lần lượt từng mức của cây, mỗi mức gồm có 1, 2, 4, 8, ... phần tử.\nHãy in ra kết quả phép duyệt inorder của cây nhị phân gần hoàn chỉnh này.',
    inputDesc: '• Dòng đầu tiên là số nguyên bộ test T (T ≤ 100).\n• Mỗi test bắt đầu số nguyên N (1 ≤ N ≤ 10^4).\n• Dòng tiếp theo gồm N số nguyên A[i] (0 ≤ A[i] ≤ 10^4).',
    outputDesc: 'Với mỗi test, in ra kết quả của phép duyệt inorder trên một dòng.'
  },
  DSA_P217: {
    desc: 'Cho một dãy số A[] có N phần tử chưa được sắp xếp. Nhiệm vụ của bạn là xây dựng một cây nhị phân tìm kiếm, rồi lần lượt thêm các phần tử trong dãy số A[] theo đúng thứ tự. Tiếp theo, hãy sử dụng phép duyệt trước (preorder) từ gốc của cây và in ra thứ tự node được duyệt.',
    inputDesc: '• Dòng đầu tiên là số lượng bộ test T (T ≤ 20).\n• Mỗi test bắt đầu bởi số nguyên N (1 ≤ N ≤ 1000).\n• Dòng tiếp theo gồm N số nguyên A[i] (0 ≤ A[i] ≤ 5000), là các số lần lượt được thêm vào cây. Dữ liệu đảm bảo các số A[i] là phân biệt.',
    outputDesc: 'Với mỗi test, in ra đáp án tìm được trên một dòng.'
  },
  DSA_P222: {
    desc: 'Phép duyệt các node trên cây Right-Level-Order đưa ra giá trị các node từ node bên phải qua bên trái theo từng mức.\nCho mảng A[] gồm N phần tử. Nhiệm vụ của bạn là xây dựng một cây nhị phân tìm kiếm có node gốc là A[0], những node còn lại là các phần tử còn lại của mảng A[]. Đưa ra kết quả phép duyệt Right-Level-Order trên cây nhị phân tìm kiếm.',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng bộ test T.\n• Những dòng tiếp theo đưa vào các bộ test. Mỗi bộ test gồm 2 dòng: dòng thứ nhất là số N; dòng tiếp theo là N số của mảng A[].\n• Ràng buộc: 1 ≤ T ≤ 100; 1 ≤ A[i] ≤ 10^4; 1 ≤ N ≤ 10^4.',
    outputDesc: 'Đưa ra kết quả mỗi test theo từng dòng.'
  },
  DSA_P333: {
    desc: 'Cho cây nhị phân, nhiệm vụ của bạn là kiểm tra xem cây nhị phân có phải là một cây đủ hay không (full binary tree)? Một cây nhị phân được gọi là cây đủ nếu tất cả các node trung gian của nó đều có hai node con.',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng test T.\n• Mỗi bộ test gồm 2 dòng:\n  - Dòng đầu tiên đưa vào số N là số lượng cạnh của cây.\n  - Dòng thứ hai đưa vào N bộ ba (u, v, x), trong đó u là node cha, v là node con, x = R nếu v là con phải, x = L nếu v là con trái.\n• T, N, u, v thỏa mãn: 1 ≤ T ≤ 100; 1 ≤ N ≤ 10^3; 1 ≤ u, v ≤ 10^4.',
    outputDesc: 'Đưa ra kết quả mỗi test theo từng dòng (YES hoặc NO).'
  },
  DSA_P355: {
    desc: 'Phép duyệt các node trên cây theo NRL được tiến hành bằng cách kiểm tra nếu cây khác rỗng ta thăm node hiện tại và duyệt NRL sang cây con phải sau đó duyệt NRL sang cây con trái.\nCho mảng A[] gồm N phần tử. Nhiệm vụ của bạn là xây dựng một cây nhị phân tìm kiếm có node gốc là A[0], những node còn lại là các phần tử còn lại của mảng A[]. Đưa ra kết quả phép duyệt NRL trên cây nhị phân tìm kiếm.',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng bộ test T.\n• Mỗi bộ test gồm 2 dòng: dòng thứ nhất là số N; dòng tiếp theo là N số của mảng A[].\n• Ràng buộc: 1 ≤ T ≤ 100; 1 ≤ A[i] ≤ 10000; 1 ≤ N ≤ 10000.',
    outputDesc: 'Đưa ra kết quả mỗi test theo từng dòng.'
  },
  DSA_P490: {
    desc: 'Nhiệm vụ của bạn là xây dựng một cây tìm kiếm nhị phân, rồi lần lượt thêm các phần tử trong dãy số A[] theo đúng thứ tự. Tiếp theo, hãy sử dụng phép duyệt trước (preorder) từ gốc của cây và in ra thứ tự node được duyệt.',
    inputDesc: '• Dòng đầu tiên là số lượng bộ test T (T ≤ 20).\n• Mỗi test bắt đầu bởi số nguyên N (1 ≤ N ≤ 1000).\n• Dòng tiếp theo gồm N số nguyên A[i] (0 ≤ A[i] ≤ 5000). Dữ liệu đảm bảo các số A[i] là phân biệt.',
    outputDesc: 'Với mỗi test, in ra đáp án tìm được trên một dòng.'
  },
  DSA_P491: {
    desc: 'Cho mảng A[] có N phần tử. Lấy phần tử A[0] làm gốc của cây, xây dựng cây nhị phân gần hoàn chỉnh với các phần tử còn lại A[1], A[2], ..., A[N-1]. Nhập lần lượt từng mức của cây, mỗi mức gồm có 1, 2, 4, 8, ... phần tử.\nHãy in ra kết quả phép duyệt inorder của cây nhị phân gần hoàn chỉnh này.',
    inputDesc: '• Dòng đầu tiên là số nguyên bộ test T (T ≤ 100).\n• Mỗi test bắt đầu số nguyên N (1 ≤ N ≤ 10^4).\n• Dòng tiếp theo gồm N số nguyên A[i] (0 ≤ A[i] ≤ 10^4).',
    outputDesc: 'Với mỗi test, in ra kết quả của phép duyệt inorder trên một dòng.'
  },
  DSAKT059: {
    desc: 'Cho cây nhị phân, nhiệm vụ của bạn là kiểm tra xem cây nhị phân có phải là một cây đủ hay không (full binary tree)? Một cây nhị phân được gọi là cây đủ nếu tất cả các node trung gian của nó đều có hai node con.',
    inputDesc: '• Dòng đầu tiên đưa vào số lượng test T.\n• Mỗi bộ test gồm 2 dòng: dòng đầu là số N (số cạnh); dòng thứ hai đưa vào N bộ ba (u, v, x).\n• T, N, u, v thỏa mãn: 1 ≤ T ≤ 100; 1 ≤ N ≤ 10^3; 1 ≤ u, v ≤ 10^4.',
    outputDesc: 'Đưa ra kết quả mỗi test theo từng dòng (YES hoặc NO).'
  },
  DSAKT130: {
    desc: 'Hãy cài đặt cấu trúc cây nhị phân tìm kiếm (không cần đảm bảo tính chất cân bằng) với các node trên cây chứa các số nguyên dương không quá 1000 và thực hiện các loại truy vấn sau:\n1. Dạng 1: Thêm một node vào cây\n2. Dạng 2: Xóa một node trên cây và đưa node trái nhất của cây con phải lên thay thế\n3. Dạng 3: Duyệt cây theo thứ tự trước và in ra\n4. Dạng 4: Duyệt cây theo thứ tự giữa và in ra\n5. Dạng 5: Duyệt cây theo thứ tự sau và in ra',
    inputDesc: '• Gồm nhiều dạng truy vấn, luôn bắt đầu bằng dạng 1, mỗi truy vấn trên một dòng.\n• Truy vấn dạng 1 và 2 kèm theo một số nguyên dương ≤ 1000.\n• Truy vấn dạng 1 đảm bảo không trùng; dạng 2 đảm bảo có node trong cây.\n• Chú ý: Cần đọc dữ liệu đến hết luồng vào (EOF), không biết trước số dòng.',
    outputDesc: 'Với các truy vấn loại 3, 4 và 5: In ra kết quả của mỗi truy vấn trên 1 dòng.'
  },
  DSA_LVL_BST: {
    desc: 'Cho một dãy số A[] có N phần tử chưa được sắp xếp. Nhiệm vụ của bạn là xây dựng một cây nhị phân tìm kiếm có node gốc là A[0], những node còn lại là các phần tử còn lại của mảng A[]. Tiếp theo, hãy sử dụng phép duyệt theo mức (LevelOrder) từ gốc của cây và in ra thứ tự node được duyệt.',
    inputDesc: '• Dòng đầu tiên là số lượng bộ test T (T ≤ 20).\n• Mỗi test bắt đầu bởi số nguyên N (1 ≤ N ≤ 1000).\n• Dòng tiếp theo gồm N số nguyên A[i] (0 ≤ A[i] ≤ 5000). Dữ liệu đảm bảo các số A[i] là phân biệt.',
    outputDesc: 'Với mỗi test, hãy liệt kê các nút theo từng tầng, thứ tự tăng dần dạng "Level k: ..." như minh họa ở ví dụ.'
  },

  // ===== ĐỀ THI & DP =====
  DSA_P296: {
    desc: 'Cho dãy số A[] có N phần tử là các số nguyên, chỉ số tính từ 1.\nVới mỗi cặp vị trí L và R, hãy in ra tổng lớn nhất có thể của dãy con nào đó trong đoạn từ vị trí L đến vị trí R.\nChú ý: Dãy con có thể không liên tiếp, có thể không chứa bất kì phần tử nào.',
    inputDesc: '• Dòng đầu ghi 2 số N và Q (Không quá 10^5).\n• Dòng tiếp theo ghi N số của dãy A[], các số có trị tuyệt đối không quá 10^5.\n• Q dòng tiếp theo, mỗi dòng ghi một cặp số L, R (1 ≤ L ≤ R ≤ N).',
    outputDesc: 'Ghi ra Q dòng, lần lượt là tổng lớn nhất tính được với mỗi cặp (L, R) tương ứng.'
  },
  DSA_DT_01PAIR: {
    desc: 'Cho 2 số tự nhiên N và M. Liệt kê tất cả các xâu nhị phân có độ dài N và chứa ít nhất một dãy M cặp 01 liên tiếp.',
    inputDesc: 'Chỉ có 1 dòng ghi hai số N và M (2 < M < N < 20).',
    outputDesc: 'Ghi ra các xâu nhị phân thoả mãn, mỗi xâu trên 1 dòng. Các số trong xâu nhị phân được ghi sát nhau.'
  },
  DSA_DT_DIV4: {
    desc: 'Cho xâu ký tự S chỉ chứa các số từ 0 đến 9, có độ dài không quá 10^6 ký tự, có thể chứa các số 0 ở đầu. Đếm số xâu con của xâu S mà chia hết cho 4.',
    inputDesc: 'Chỉ có 1 dòng xâu ký tự S.',
    outputDesc: 'Ghi ra số xâu con chia hết cho 4 đếm được.'
  },
  DSA_DT_HCN_MIN: {
    desc: 'Cho N điểm trên mặt phẳng Oxy và M đoạn thẳng nối các điểm này với nhau. Nhiệm vụ của bạn là cần tìm ra 1 hình chữ nhật có các cạnh song song với 2 trục toạ độ Ox và Oy, có chu vi nhỏ nhất và che phủ trọn vẹn được 1 tập hợp các điểm liên thông với nhau và tính chu vi của hình chữ nhật đó.\nLưu ý: Trường hợp tìm được hình chữ nhật bao phủ là 1 đoạn thẳng (chiều còn lại bằng 0) thì kết quả ấy vẫn được công nhận. Đáp án là 2 lần độ dài đoạn thẳng đó.',
    inputDesc: '• Dòng đầu tiên gồm hai số nguyên N và M (2 ≤ N, M ≤ 10^5).\n• N dòng tiếp theo, mỗi dòng gồm 2 số nguyên X[i] và Y[i] mô tả tọa độ của một điểm (0 ≤ X[i], Y[i] ≤ 10^9).\n• Theo sau đó là M dòng, mỗi dòng gồm 2 số nguyên u và v, mô tả một cạnh nối điểm u tới điểm v.',
    outputDesc: 'In ra chu vi của hình chữ nhật nhỏ nhất tìm được.'
  },
  DSA_DT_UV: {
    desc: 'Cho mảng A có N phần tử và 2 số u, v. Xác định tổng lớn nhất của dãy con liên tiếp có độ dài trong đoạn [u, v].',
    inputDesc: '• Dòng thứ nhất là bộ ba số N, u, v (u ≤ v ≤ N, N ≤ 200000).\n• Dòng thứ hai là N số nguyên của mảng A (-10^9 ≤ a[i] ≤ 10^9).',
    outputDesc: 'Ghi ra giá trị tổng lớn nhất tìm được trên 1 dòng.'
  },
  XA07: {
    desc: 'Với mỗi số nguyên X trong đoạn [L, R], bạn cần tìm thừa số nguyên tố lớn nhất của X và tính tổng của chúng.',
    inputDesc: '• Dòng đầu tiên là số nguyên bộ test T (T ≤ 100).\n• Mỗi test gồm 2 số nguyên L, R (2 ≤ L, R ≤ 100 000).',
    outputDesc: 'Với mỗi test, in ra đáp án tìm được trên một dòng.'
  },
  XB02: {
    desc: 'Một tên trộm đột nhập vào một cửa hiệu tìm thấy n món hàng có trọng lượng và giá trị khác nhau, nhưng hắn chỉ mang theo một cái túi có sức chứa về trọng lượng tối đa là M. Vậy tên trộm nên bỏ vào túi những món nào để đạt giá trị cao nhất trong khả năng mà hắn có thể mang đi được.',
    inputDesc: '• Dòng đầu tiên chứa hai số nguyên dương n và M (1 ≤ n, M ≤ 5000).\n• n dòng tiếp theo, mỗi dòng chứa hai số nguyên dương x và y mô tả một đồ vật có trọng lượng x và giá trị y (1 ≤ x ≤ M, 1 ≤ y ≤ 10000).',
    outputDesc: 'In ra tổng giá trị lớn nhất đạt được.'
  },
  XB05: {
    desc: 'Cho xâu nhị phân S có độ dài không quá 5000.\nVới mỗi cặp (L, R), hãy kiểm tra xem đoạn liên tiếp các bít nhị phân từ vị trí L đến vị trí R (chỉ số tính từ 1) có phải là xâu nhị phân đối xứng hay không.',
    inputDesc: '• Dòng đầu tiên ghi xâu S (độ dài không quá 5000 ký tự nhị phân).\n• Dòng thứ 2 ghi số M là số truy vấn.\n• M dòng tiếp theo, mỗi dòng ghi một cặp số (L, R) (1 ≤ L ≤ R ≤ N).',
    outputDesc: 'Với mỗi truy vấn, ghi ra YES nếu đoạn con là xâu đối xứng, ghi ra NO nếu ngược lại.'
  },
  XB06: {
    desc: 'Cho một xâu ký tự S chỉ bao gồm các chữ cái in hoa. Xâu con được định nghĩa là một tập con khác rỗng các ký tự lấy từ xâu S giữ nguyên thứ tự ban đầu.\nXâu con không giảm C của S là xâu con của S thỏa mãn với mọi cặp vị trí i < j trong xâu thì C[i] ≤ C[j].\nHãy tính độ dài của xâu con không giảm dài nhất trong xâu S.',
    inputDesc: 'Chỉ có một dòng ghi xâu S. Độ dài không quá 200.',
    outputDesc: 'Ghi ra kết quả tính được trên một dòng.'
  },
  XD03: {
    desc: 'Cho đồ thị có trọng số với N đỉnh và M cạnh có hướng. Với mỗi cặp đỉnh (S, T), hãy tính giá trị trọng số X, là trọng số lớn nhất trong số các cạnh phải đi qua để di chuyển từ S đến T. Biết rằng quy tắc di chuyển là luôn mong muốn giá trị X là nhỏ nhất có thể.',
    inputDesc: '• Dòng đầu ghi 3 số N, M và Q (1 ≤ N ≤ 300, 1 ≤ M ≤ 25000).\n• Tiếp theo là M dòng, mỗi dòng ghi 3 số u, v, w là một cạnh của đồ thị (1 ≤ w ≤ 10^6).\n• Tiếp theo là Q dòng, mỗi dòng ghi một cặp đỉnh S và T.',
    outputDesc: 'Với mỗi truy vấn, hãy in ra giá trị trọng số X tìm được. Nếu không có đường đi từ S đến T thì in ra -1.'
  },
  XD05: {
    desc: 'Cho đồ thị vô hướng G có thể chưa liên thông. Từ đỉnh 1, bằng cách duyệt đồ thị ta sẽ đánh dấu được các đỉnh cùng thành phần liên thông với đỉnh 1. Người ta muốn đánh dấu được nhiều đỉnh hơn bằng cách bổ sung một cạnh duy nhất vào đồ thị.\nHãy đếm số đỉnh nhiều nhất có thể đánh dấu theo mô tả trên.',
    inputDesc: '• Dòng đầu ghi 2 số N và M là số đỉnh và số cạnh của đồ thị (1 ≤ N, M ≤ 100000).\n• M dòng tiếp theo, mỗi dòng ghi một cạnh của đồ thị.',
    outputDesc: 'Đưa ra số lượng đỉnh lớn nhất có thể được đánh dấu bằng cách đi từ đỉnh 1 nếu bổ sung một cạnh vào đồ thị.'
  },
  XE01: {
    desc: 'Cho một cây có N đỉnh, gốc tại đỉnh 1. Mỗi đỉnh u có gán nhãn p(u). Với mỗi đỉnh u, nhiệm vụ của bạn là hãy đếm xem có bao nhiêu đỉnh v là con của u mà p(v) > p(u).',
    inputDesc: '• Dòng đầu tiên là số nguyên N (1 ≤ N ≤ 100 000).\n• Dòng tiếp theo gồm N số nguyên p[i] (1 ≤ p[i] ≤ 10^9).\n• N-1 dòng tiếp theo, dòng thứ i cho biết cha của nút i+1.',
    outputDesc: 'In ra N dòng tương ứng kết quả của từng đỉnh từ 1 đến N.'
  },
  XE02: {
    desc: 'Tại đất nước Highland có N thành phố, mỗi cặp thành phố được kết nối với nhau bởi một tuyến đường một chiều duy nhất. Chi phí di chuyển giữa thành phố thứ u tới thành phố v là C[u][v].\nBạn cần tìm một hành trình thỏa mãn các yêu cầu:\n• Có thể xuất phát ở bất cứ đâu, nhưng kết thúc hành trình phải quay lại điểm xuất phát.\n• Phải đi qua ít nhất 2 tuyến đường.\n• Chi phí trung bình trên mỗi tuyến đường là nhỏ nhất (Lấy tổng chi phí / số tuyến đường đi qua).',
    inputDesc: '• Dòng đầu tiên là số lượng thành phố N (2 ≤ N ≤ 500).\n• N dòng tiếp theo, mỗi dòng gồm N số nguyên cho biết chi phí di chuyển từ thành phố u tới v. C[u][u] = 0 và 1 ≤ C[u][v] ≤ 200.',
    outputDesc: 'In ra chi phí trung bình trên mỗi tuyến đường nhỏ nhất tìm được, dưới dạng phân số A/B, trong đó ước chung lớn nhất của A và B bằng 1.'
  }
};
