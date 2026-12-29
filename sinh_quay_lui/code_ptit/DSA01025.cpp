#include <bits/stdc++.h>
using namespace std;
int n, k, ok;
string s = "";
void ktao(){
    s = "";
    for(int i = 0; i <k ; i++){
        s += 'A' + i;
    }
}
void sinh(){
    int i = k - 1;
    while(i >= 0 && s[i] == 'A' + n - k + i){
        i--;
    }
    if (i < 0){
        ok = 0;
    }
    else{
        s[i] = s[i] + 1;
        for(int j = i + 1; j < k; j++){
            s[j] = s[j-1] + 1;
        }
    }
}
int main(){
    int t;
    cin >> t;
    while(t--){
        cin >> n >> k;
        ktao();
        ok = 1;
        while(ok){
            cout << s;
            cout << endl;
            sinh();
        }
    }
    
}