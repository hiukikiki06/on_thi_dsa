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
        cin >> s;
        stack<char> st;
        int best = 0;
        int cnt = 0;
        for (int i = 0; i  < s.size(); i++){
            if (s[i] == '('){
                st.push(s[i]);
                cnt = 0;
            }
            else if (s[i] == ')'){
                if (st.top() == '('){
                    st.pop();
                }
                if (!st.empty()){
                    cnt ++;
                    best = max(best, cnt);
                }
                else {
                    cnt = 0;
                }
            }
        }
        if (!st.empty()) cout << -1 << endl;
        else {
           cout << best + 1 << endl;    
        }  
    }

}