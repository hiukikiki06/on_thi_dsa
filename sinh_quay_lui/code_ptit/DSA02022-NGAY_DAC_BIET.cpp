#include <iostream>
using namespace std;

int a[8];

void try_at(int idx) {
    if (idx == 8) {
        cout << a[0] << a[1] << "/" << a[2] << a[3] << "/" 
             << a[4] << a[5] << a[6] << a[7] << '\n';
        return;
    }

    for (int j = 0; j <= 2; j += 2) {
        // Cắt tỉa các nhánh không hợp lệ
        if (idx == 1 && a[0] == 0 && j == 0) continue; // Tránh ngày 00
        if (idx == 2 && j != 0) continue;              // Tháng chỉ có thể là 02 -> chữ số đầu phải là 0
        if (idx == 3 && j != 2) continue;              // Tháng chỉ có thể là 02 -> chữ số sau phải là 2
        if (idx == 4 && j != 2) continue;              // Năm >= 2000 -> chữ số đầu của năm phải là 2

        a[idx] = j;
        try_at(idx + 1);
    }
}

int main() {
    try_at(0);
    return 0;
}