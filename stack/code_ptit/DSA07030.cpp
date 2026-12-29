#include<bits/stdc++.h>
using namespace std;
#define ll long long
int m , n; // m hang n cot
ll a[1000][1000], nho_hon_phai[1000], nho_hon_trai[1000], prefix[1000];
void xu_ly(ll x[]){
    stack<int> st;
    // tim phan tu dau tien nho hon phai
    for (int i = 1; i <= n; i++){
        while(!st.empty() && x[i] < x[st.top()]){
            nho_hon_phai[st.top()] = i;
            st.pop();
        }
        st.push(i);
    }
    while(!st.empty()){
        nho_hon_phai[st.top()] = n + 1;
        st.pop();
    }

    // tim phan tu dau tien nho hon ben trai
    for (int i = n; i >= 1; i--){
        while(!st.empty() && x[i] < x[st.top()]){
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
    int t;
    cin >> t;
    while(t--){
        cin >> m >> n;  
        memset(prefix, 0, sizeof(prefix));
        for (int i = 1 ; i <= m; i++){
            for (int j = 1 ; j <= n; j++){
                cin >> a[i][j];
            }
        }
        ll res = 0;
        for (int i = 1; i <= m; i++){
            for (int j = 1; j <= n; j++){
                if (a[i][j]) prefix[j] ++;
                else prefix[j] = 0;
            }
            xu_ly(prefix);
            for (int j = 1; j <= n; j++){
                ll tmp = prefix[j] * (nho_hon_phai[j] - nho_hon_trai[j] -1);
                res = max(res, tmp);
            }
        }             
        cout << res << endl;
    }
}