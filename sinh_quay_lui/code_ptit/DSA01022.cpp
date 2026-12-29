#include <bits/stdc++.h>
using namespace std;
int check(int a[], int b[], int n){
    for(int i = 1; i <= n; i++){
        if (a[i] != b[i]){
            return 0;
        }
    }
    return 1;
}
int main(){
    int t;
    cin >> t;
    while (t--){
        int n;
        cin >> n;
        int b[n+1];
        for (int i = 1; i <= n; i++){
            cin >> b[i];
        }
        int a[n+1];
        for (int i = 1; i <= n; i++){
            a[i] = i;
        }
        int cnt = 1;
        if(check(a,b,n)){
            cout << cnt << endl;
        }
        else {
            while(next_permutation(a+1,a+n+1)){
            if(check(a,b,n)){
                cnt++;
                break;
            }
            else cnt++;
            }
            cout << cnt << endl;
        }  
    }
}