#include<bits/stdc++.h>
using namespace std;
#define ll long long
string s[10001];
ll n;
ll  calc(ll x1 , ll x2, string sign){
    if (sign  == "+") return x1 + x2 ;
    else if (sign  == "-") return x1 - x2 ;
    else if (sign  == "*") return x1 * x2 ;
    else return x1 / x2 ;
}
ll calc_hau_to(string s[]){
    stack<ll> st;
    for (ll i = 0; i < n; i++){
        if (s[i] != "+" && s[i] != "-" && s[i] != "*" && s[i] != "/"){
            st.push(stoll(s[i]));
        }
        else{
            ll x1 = st.top();
            st.pop();
            ll x2 = st.top();
            st.pop();
            st.push(calc(x2, x1, s[i]));
        }
    }
    return st.top();
}
ll calc_tien_to(string s[]){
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
    return st.top();
}
int main(){
    ll t;
    cin >> t;
    while(t--){
        cin >> n;
        for (ll i = 0; i < n; i++)
        {
            cin >> s[i];
        }
        if (s[0] == "+" || s[0] == "-" || s[0] == "*" || s[0] == "/"){
            cout << calc_tien_to(s) << endl;
        }
        else {
            cout << calc_hau_to(s)<<endl;
        }
        
    }
}