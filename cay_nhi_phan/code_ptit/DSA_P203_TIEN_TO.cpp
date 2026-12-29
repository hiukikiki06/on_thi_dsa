#include<bits/stdc++.h>
using namespace std;
string s[10001];
#define ll long long
int calc (int x1, int x2, string sign){
    if (sign == "+") return x1 + x2;
    else if (sign == "-") return x1 - x2;
    else if (sign == "*") return x1 * x2;
    else return  x1 / x2;
}
int main(){
    int t;
    cin >> t;
    while(t--){
        int n;
        cin >> n;
        for(int i = 0; i < n; i++){
            cin >> s[i];
        }
        stack<int> st;
        for (int i = n - 1; i >= 0; i--){
            if (s[i] != "+" && s[i] != "-" && s[i] != "*" && s[i] != "/" ){
                st.push(stoll(s[i]));
            }
            else {
                int x1 = st.top();
                st.pop();
                int x2 = st.top();
                st.pop();
                st.push(calc(x1,x2,s[i]));
            }
        }
        cout << st.top() << endl;
    }
}