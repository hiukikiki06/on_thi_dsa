#include<bits/stdc++.h>
using namespace std;
int main(){
    int t;
    cin >> t;
    while(t--){
        string s;
        cin >> s;
        for(int i = 0; i < s.size(); i++){
            if (s[i] == '('){
                int idx = i+2;
                if (idx < s.size()){
                	if (s[i-1] = '-'){
                    while((s[idx] != '(' || s[idx] != '(')){
                        if (!isalpha(s[idx])){
                            if (s[idx] == '+') s[idx] = '-';
                            else s[idx] = '+';
                        }
                        idx++;
                    }
                	}
				}
            }
        }
        for(auto x : s){
            // if (x != '(' && x != ')') cout << x;
            cout << x;
        }
        cout << endl;       
    }

}