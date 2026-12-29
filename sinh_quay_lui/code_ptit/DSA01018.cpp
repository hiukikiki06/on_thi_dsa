#include <bits/stdc++.h>
using namespace std;

int n, k;
int a[100];

void sinh(){
    int i = k;
    // Tìm vị trí i sao cho a[i] > a[i-1] + 1 (với a[0] = 0)
    while(i >= 1 && a[i] == a[i-1] + 1){
        i--;
    }
    
    // Nếu là cấu hình đầu tiên: 1, 2, ..., k
    if(i == 0){
        for(int j = 1; j <= k; j++){
            a[j] = n - k + j;
        }
    } else {
        a[i]--;
        // Gán các phần tử phía sau đạt giá trị lớn nhất có thể
        for(int j = i + 1; j <= k; j++){
            a[j] = n - k + j;
        }
    }
}

int main(){
    int t;
    cin >> t;
    while(t--){
        cin >> n >> k;
        a[0] = 0; // Đặt mốc a[0] = 0 để so sánh cho phần tử a[1]
        for(int i = 1 ; i <= k; i++){
            cin >> a[i];
        }
        sinh();
        for(int i = 1; i <= k; i++){
            cout << a[i] << " ";
        }
        cout << "\n";
    }
    return 0;
}

