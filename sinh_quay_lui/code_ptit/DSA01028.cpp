#include <bits/stdc++.h>
using namespace std;

int n, k;
set<int> a;
vector<int> b;
int c[100]; // c[i] sẽ lưu CHỈ SỐ của phần tử trong vector b

void inkq() {
    for (int i = 1; i <= k; i++) {
        cout << b[c[i]] << " "; // In ra giá trị tương ứng với chỉ số lưu trong c
    }
    cout << "\n";
}

void Try(int i) {
    // Duyệt qua các chỉ số hợp lệ tiếp theo
    // b.size() - 1 là số lượng phần tử thực tế sau khi đã lọc trùng
    for (int j = c[i - 1] + 1; j <= b.size() - 1 - (k - i); j++) {
        c[i] = j; // Lưu chỉ số
        if (i == k) {
            inkq();
        } else {
            Try(i + 1);
        }
    }
}

int main() {

    cin >> n >> k;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        a.insert(x);
    }

    // Đưa các phần tử từ set vào vector b
    // Thêm một phần tử giả lập ở index 0 để bắt đầu index từ 1 cho dễ quản lý
    b.push_back(0); 
    for (int x : a) {
        b.push_back(x);
    }

    c[0] = 0; // Đặt mốc khởi tạo ban đầu cho c[0]
    Try(1);

    return 0;
}