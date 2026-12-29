#include<bits/stdc++.h>
using namespace std;
#define ll long long
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    while(t--){
        string s;
        getline(cin , s );
        queue<char> q;
        int xoa = 0;
        for(int i = 0; i < s.size(); i++){
            if (s[i] == '('){
                if (i != 0){
                    if (q.back() == '+'){
                        xoa = 1;    
                    }  
                }
                else if (i ==0) xoa = 1;
            }
            if (xoa == 1 && s[i] == ')'){
                xoa = 0;
                continue;
            }
             
        }
      
    }
}