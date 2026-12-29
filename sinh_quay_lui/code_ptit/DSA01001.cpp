#include <bits/stdc++.h>
using namespace std;
string s;
void ktao(){
    cin >> s;
}

void sinh(){
    int i = s.length() - 1; 
    while( i >= 0 && s[i] == '1'){
        s[i] = '0';
        i--;
    }
    if(i < 0){
        for(int i = 0; i < s.length(); i++){
            s[i] = '0';
        }
    }
    else{
        s[i] = '1';
    }
}
int main(){
    int t;
    cin >> t;
    while(t--){
        ktao();
        sinh();
        cout << s << endl;
    }
}