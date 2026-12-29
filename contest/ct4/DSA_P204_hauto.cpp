#include<bits/stdc++.h>
using namespace std;
#define ll long long
int calc(int x1, int x2, string sign){
    if (sign == "+") return x1 + x2;
    else if (sign == "-") return x1 - x2;
    else if (sign == "*") return x1 * x2;
    else return x1 / x2;
}
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    while(t--){
        int n;
        cin >> n;
        string s[1000];
        for (int i =0; i < n; i++){
            cin >> s[i];
        }
        stack<int> st;
        for (int i = 0; i < n; i++){
            if (s[i] != "+" && s[i] != "-" && s[i] != "*" && s[i] != "/"){
                st.push(stoi(s[i]));
            }
            else{
                int x1 = st.top();
                st.pop();
                int x2 = st.top();
                st.pop();
                st.push(calc(x2, x1, s[i]));
            }
        }
        cout << st.top() << endl;
    }
}