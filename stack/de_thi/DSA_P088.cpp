#include<bits/stdc++.h>
using namespace std;
#define ll long long
void solve(){
    string s;
    getline(cin, s);
    stack <char > st;
    for (int i = 0; i < s.size(); i++){
        if (s[i] == '[' || s[i] == '('){
            st.push(s[i]);
        }
        else if (s[i] == ')' || s[i] == ']'){
            if (st.empty()){
                cout << "NO\n";
                return;
            }
            else {
                if (s[i] == ')' && st.top() == '(') st.pop();
                else if (s[i] == ']' && st.top() == '[') st.pop();
                else {
                    cout << "NO\n";
                    return;
                }
            }
        }
    }
    if (st.empty()) cout << "YES\n";
    else cout << "NO\n";
}
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    cin.ignore();
    while(t--){
        solve();
    }
}