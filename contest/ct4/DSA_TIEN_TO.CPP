#include<bits/stdc++.h>
using namespace std;
#define ll long long
ll calc(ll x1, ll x2, string sign){
    if (sign == "+") return x1 + x2;
    else if (sign == "-") return x1 - x2;
    else if (sign == "*") return x1 * x2;
    else return x1 / x2;
}
int  main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    ll t;
    cin >> t;
    while(t--){
        ll n;
        cin >> n;
        string s[1000];
        for (ll i =0; i < n; i++){
            cin >> s[i];
        }
        stack<ll> st;
        for (ll i = n - 1; i >= 0; i--){
            if (s[i] != "+" && s[i] != "-" && s[i] != "*" && s[i] != "/"){
                st.push(stoll(s[i]));
            }
            else{
                ll x1 = st.top();
                st.pop();
                ll x2 = st.top();
                st.pop();
                st.push(calc(x1, x2, s[i]));
            }
        }
        cout << st.top() << endl;
    }
}