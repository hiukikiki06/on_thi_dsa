#include <bits/stdc++.h>
using namespace std;
string s;
int n, ok;
void ktao(){
   s = string(n,'A');
}

void sinh(){
    int i = n - 1 ;
    while( i >= 0 && s[i] == 'B'){
        s[i] = 'A';
        i--;
    }
    if(i < 0){
        ok = 0;
    }
    else{
        s[i] = 'B';
    }
}
int main(){
    int t;
    cin >> t;
    while(t--){
        cin >> n;
        ok = 1;
        ktao();
        while(ok){
           cout << s << " "; 
           sinh(); 
        }
        cout << endl;  
    }
}