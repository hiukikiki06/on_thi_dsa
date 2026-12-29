#include<bits/stdc++.h>
using namespace std;
#define ll long long
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    string s;
    cin >> s;
    stack<int> st;
    vector<int> ok(s.size(), 0);
    for (int i = 0; i < s.size(); i++){
        if (s[i] == '(' || s[i] == '['){
            st.push(i);
        }
        else {
            char open = (s[i] == ')') ? '(' : '[';
            if (!st.empty() && open == s[st.top()]){
                ok[i] = ok[st.top()] = 1;
                st.pop();
            }
            else {
                while(!st.empty()) st.pop();
            }
        }
    }
    int best = 0;
    int cnt  = 0;
    for (int i = 0;i < s.size(); i++){
        if (!ok[i]){
            cnt = 0;
            continue;
        }
        else {
            if (s[i] == '[') cnt++;
            best = max(cnt, best);
        }
    }
    cout << best << endl;
}