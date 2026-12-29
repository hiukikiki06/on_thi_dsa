#include <bits/stdc++.h>

using namespace std;
string s = "";
int n, ok;
void ktao(){
    s += "86";
    for(int i = 2; i < n; i++){
        s += '6';
    }
}

void sinh(){
    int i = n - 2;
    while(i >= 1 && s[i] == '8'){
        s[i] = '6';
        i--;
    }
    if ( i < 1){
        ok = 0;
    }
    else{
        s[i] = '8';
    }
}

int check8(string s){
    if(s.find("88") == string :: npos){ // o tim thay 88
        return 1;
    }
    return 0;
}
int check6(string s){
    if(s.find("6666") == string :: npos){ // o tim thay 6666
        return 1;
    }
    return 0;
}
int main(){
    cin >> n;
    ktao();
    ok = 1;
    while(ok){
        if ( check6(s) && check8(s)){
            for(int i = 0; i < s.size(); i++){
                cout << s[i];
            }
            cout <<  endl;
        }
        sinh();
    }
}