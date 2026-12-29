#include<bits/stdc++.h>
using namespace std;
#define ll long long
ll a[1000005], b[1000005], nho_hon_phai[1000005], nho_hon_trai[1000005]; 
int m, n; // m hang n cot
void solve(ll x[]){
    stack<int> st; // stack luu chi so
    // tim phan tu ben phai dau tien nho hon 
    for (int i = 1; i <= n; i++){
        while(!st.empty() && x[i] < x[st.top()]){ // tim phan tu ben phai dau tien lon hon
            nho_hon_phai[st.top()] = i;
            st.pop();
        }
        st.push(i);
    }
    while(!st.empty()){
        nho_hon_phai[st.top()] = n + 1;
        st.pop();
    }

    // tim phan tu dau tien ben nho hon hon
    for (int i = n; i >= 1; i--){
        while(!st.empty() && x[i] < x[st.top()]){ // tim phan tu dau tien ben nho hon hon
            nho_hon_trai[st.top()] = i;
            st.pop();
        }
        st.push(i);
    }
    while(!st.empty()){
        nho_hon_trai[st.top()] = 0;
        st.pop();
    }
}
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    cin >> m >> n; 
    for (int  i = 1; i <= n; i++){
        cin >> a[i];
        b[i] = m - a[i];
    }
    solve(a);
    ll res = 0;
    for (int i = 1; i <= n; i++){
        ll tmp = a[i] * (nho_hon_phai[i] - nho_hon_trai[i] - 1);
        res = max(res, tmp);
    }
    solve(b);
    for (int i = 1; i <= n; i++){
        ll tmp = b[i] * (nho_hon_phai[i] - nho_hon_trai[i] - 1);
        res = max(res, tmp);
    }
    cout << res << endl;
}