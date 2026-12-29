#include<bits/stdc++.h>
using namespace std;
#define ll long long
int n, k;
int a[2000];
void solve(){
    int i = k;
    while(i >= 1 && a[i] - 1 == a[i-1]){
        i --;
    }
    // Nếu là cấu hình đầu tiên: 1, 2, ..., k
    if (i == 0){
        for (int j = 1; j <= k; j++){
            a[j] = n - k + j;
        }
    }
    else {
        a[i] = a[i] - 1;
        // Gán các phần tử phía sau đạt giá trị lớn nhất có thể
        for (int j  = i + 1; j <= k; j++){
            a[j] = n - k + j;
        }
    }

}
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    while(t--){
        cin >> n >> k;
        for (int i = 1; i <= k; i++){
            cin >> a[i];
        }
        solve();
        for (int i = 1; i <= k ; i++){
            cout << a[i] << " ";
        }
        cout << endl;
    }
}