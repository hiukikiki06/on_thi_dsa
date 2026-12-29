#include<bits/stdc++.h>
using namespace std;
#define ll long long
string s[1001];
ll calc(ll x1, ll x2, string sign){
	if (sign == "+") return x1 + x2;
	else if (sign == "-") return x1 - x2;
	else if (sign == "*") return x1 * x2;
	else return x1 / x2;
}
int main(){
	ll t;
	cin >> t;
	while(t--){
		ll n;
		cin >> n;
		for (ll i = 0; i < n; i++){
			cin >> s[i];
		}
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
				st.push(calc(x2, x1,s[i]));
			}
		}
		cout << st.top();
		cout << endl;
	}
}