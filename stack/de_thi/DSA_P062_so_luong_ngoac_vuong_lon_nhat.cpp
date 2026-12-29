#include<bits/stdc++.h>
using namespace std;
#define ll long long
// mau chot bai nay la dung mang ok de danh dau xau lien tiep dung tu do tim ra day co [ dai nhat
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    string s;
    cin >> s;
    stack<int> st; // st luu chi so 
    int n = s.size();
    vector<bool> ok(n, false);
    for (int i  = 0; i < s.size(); i++){
        if (s[i] == '[' || s[i] == '('){
            st.push(i);
        }
        else {
            char open = (s[i] == ')') ? '(' : '[';
            if ( !st.empty() && s[st.top()] == open){
               ok[st.top()] = ok[i] = true;
               st.pop(); 
            }
            else {
                while(!st.empty()) st.pop();
            }
        }
    }
    int best = 0, cnt = 0;
    for (int i = 0; i < n; i++){
        if (!ok[i]) {
            cnt = 0;
            continue;
        }
        if (s[i] == '['){
            cnt ++;
        }
        best = max(cnt, best);
    }
    cout << best << endl;
}