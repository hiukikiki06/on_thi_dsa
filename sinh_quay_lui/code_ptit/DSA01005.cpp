#include <bits/stdc++.h>
using namespace std;
int n, ok, a[100];

void ktao(){
    for(int i = 1 ; i <= n; i ++){
        a[i] = i;
    }
}
// void swap(int a, int b){
//     int tmp = a;
//     a = b;
//     b = tmp;
// }
void sinh(){
    int i = n - 1;
    while (i >= 1 && a[i] > a[i+1]){
        i --;
    }
    if (i == 0){
        ok = 0;
    }
    else{
        int j = n;
        while(a[i] > a[j]){
            j--;
        }
        swap(a[i],a[j]);
        int l = i + 1, r = n;
        while (l < r){
            swap(a[l],a[r]);
            l++;
            r--;
        }
    }
}
int main(){
    int t;
    cin >> t;
    while(t--){
        cin >> n;
        ktao();
        ok = 1;
        while(ok){
            for(int i = 1; i <= n; i++){
                cout << a[i];
            }
            cout << " ";
            sinh();
        }
        cout << endl;
    }
}