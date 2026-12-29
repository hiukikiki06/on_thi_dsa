#include <bits/stdc++.h>
using namespace std;
int n, a[1000], b[1000], k, cnt = 0, toang = 0;
void ktao(){
    for(int i = 1; i <= k; i++){
            cin >> a[i];
            b[i] = a[i];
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
        for(int p = 1; p <= k; p++){
            for (int j = 1; j <= k; j++){
                if (b[p] == a[j]){
                    toang = 1;
                    break;
                }
            }
            if(!toang){
                cnt ++;
            }
            toang = 0;
        }
    }
    else{
        cnt = k;
    }

}
int main(){
    int t;
    cin >> t;
    while(t--){
        cin >> n >> k;
        ktao();
        sinh();
        cout << cnt << endl;
        cnt = 0;
    }
}