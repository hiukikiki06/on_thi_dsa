#include <bits/stdc++.h>
using namespace std;
string s="";
int n, ok;
int flat = 1;
void ktao(){
    s = "";
    s+="HA";
    for(int i = 2; i < n; i++){
        s += 'A';
    }
}

void sinh(){
    int i = n - 2;
    while (i >= 2 && s[i] == 'H'){
        s[i] = 'A';
        i--;
    }
    if( i < 2){
        ok = 0;
    }
    else if (i >= 2 ){
        s[i] = 'H';
    }
}
void check(){
    for(int i = 1; i < s.size();i++){
        if (s[i] == 'H' && s[i-1] == 'H'){
            flat = 0;
            break;
        }
        else{
            flat = 1;
        }
    }
}
int main(){
    int t;
    cin >> t;
    while (t--){
        cin >> n;
        ktao();
        ok = 1;
        while(ok){
            check();
            if (flat){
                for(int i = 0; i < s.size() ; i++){
                    cout << s[i];
                }
                cout << endl;
            }
            sinh();  
        }
    }
}