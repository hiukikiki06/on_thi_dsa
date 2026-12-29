#include<bits/stdc++.h>
using namespace std;
#define ll long long

int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    ll n, k;
    cin >> n >> k;
    
    // p[0] = 0 làm mốc, lưu tổng tiền tố từ p[1] đến p[n]
    vector<ll> p(n + 1, 0);
    for (ll i = 1; i <= n; i++){
        ll a;
        cin >> a;
        p[i] = p[i - 1] + (a - k);
    }

    // Đẩy các chỉ số có giá trị p[i] giảm ngặt vào stack
    stack<ll> st;
    st.push(0);
    for (ll i = 1; i <= n; i++){
        if (p[i] < p[st.top()]){ // Dùng if thay vì while
            st.push(i);
        }
    }

    // Duyệt j từ n về 1 để tìm khoảng cách lớn nhất
    ll max_len = 0;
    for (ll j = n; j >= 1; j--){
        while(!st.empty() && p[j] >= p[st.top()]){
            max_len = max(max_len, j - st.top());
            st.pop();
        }
    }
    cout << max_len << endl;
    return 0;
}