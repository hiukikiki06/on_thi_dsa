#include <bits/stdc++.h>
using namespace std;
int n, a[1000], b[1000], k, ok;
void ktao(){
    for(int i = 1; i <= k; i++){
            cin >> b[i];
            a[i] = i;
        }

}

void sinh(){
    int i = k;
    while ( i >= 1 && a[i] == n - k + i){
        i--;
    }
    if(i != 0) {
        a[i] = a[i] + 1;
        for ( int j = i + 1 ; j <= k; j++){
            a[j] = a[j - 1] + 1;
        }
    }
    else{
        ok = 0;
    }

}
int check(int k, int a[], int b[]){
    for(int i = 1 ; i <= k ;i++){
        if (a[i] != b[i]){
            return 0;
        }
    }
    return 1;
}
int main(){
    int t;
    cin >> t;
    while(t--){
        int cnt = 1;
        cin >> n >> k;
        ok = 1;
        ktao();
        while(ok){
            if(check(k,a,b)){
                break;
            }
            cnt++;
            sinh();
        }
        cout << cnt;
        cout << endl;
    }
}