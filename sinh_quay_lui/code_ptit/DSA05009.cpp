#include <bits/stdc++.h>
using namespace std;
int a[101];
int ok;
int n;
int sum;
void try_at(int prej, int presum){
    if (ok) return;
    for (int j = prej + 1; j <= n; j++){
        if (a[j] + presum > sum){
            continue;
        }
        else if (a[j] + presum == sum){
            ok = 1;
            return;
        }
        else {
            try_at(j, a[j] + presum);
        }
    }
}
int main(){
    int t;
    cin >> t;
    while (t--){
        sum = 0;
        cin >> n;
        for (int i = 1; i <= n; i++){
            cin >> a[i];
            sum += a[i];
        }
        if ( sum % 2 ){
            cout << "NO\n";
        }
        else {
            ok = 0;
            sum = sum / 2;
            try_at(0,0);
            if (ok == 1){
                cout << "YES\n";
            }
            else {
                cout << "NO\n";
            }
        }
    }
}
