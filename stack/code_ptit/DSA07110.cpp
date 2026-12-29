#include<bits/stdc++.h>
using namespace std;
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    while(t--){
        string s;
        stack<char> st;
        cin >> s;
        if (s == "") {
            cout << "Yes";
            return 0;
        }
        bool sai = 1;
        for (auto x : s){
            if (x == '[' || x == '(' || x == '{'){
                st.push(x);
            }
            else {
                if (st.empty()){
                    sai = 0;
                    break;
                }
                else {
                    if (st.top() == '(' && x == ')') st.pop();
                    else if (st.top() == '[' && x == ']') st.pop();
                    else if (st.top() == '{' && x == '}') st.pop();
                }
            }
        }
        if (!sai){
            cout << "NO\n";
        } 
        else {
            if (!st.empty()) cout << "NO\n";
            else cout << "YES\n";
        }
    }
}