#include<bits/stdc++.h>
using namespace std;
bool is_op(char op){
    return op == '+' || op == '-' ||op == '*' ||op == '/'; 
}
bool check(string &s){
    stack<char> st;
    for (auto x : s){
        if (x == ')'){
            bool has_op = 0;
            while(st.size() && st.top() != '('){
                if (is_op(st.top())) has_op = 1;
                st.pop();
            }
            // pop dau '(' tuon ung
            if (!st.empty()) st.pop();
            if (!has_op) return 1;
        }
        else {
            st.push(x);
        }
    }
    return 0;
}
int main(){
    int t;
    cin >> t;
    cin.ignore();
    while(t--){
        string s;
        getline(cin , s);
        if (check(s)) cout << "Yes\n";
        else cout << "No\n";
    }
}