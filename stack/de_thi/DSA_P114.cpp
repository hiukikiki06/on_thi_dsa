#include<bits/stdc++.h>
using namespace std;
#define ll long long
// mau chot bai nay la tim xem a[i] co the lam bo cua bao nhieu day con r nhan a[i] voi tong cac day con
// tim nhung day con ma a[i] co the lam bo
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    while(t--){
        int n;
        cin >> n;
        vector<int> a(n), l(n), r(n);
        stack<int> st;
        for (int i = 0; i < n; i++){
            cin >> a[i];
        }
        // tim phan tu ben trai dau tien lon hon hoac bang a[i]
        for (int i = 0; i < n; i++){
            while(!st.empty() && a[st.top()] <= a[i]){
                st.pop();
            }
            l[i] = st.empty() ? -1 : st.top();
            st.push(i);
        }
        st = stack<int>();
        // tim phan tu dau tien ben phai lon hon a[i]
        for (int i = n - 1; i >= 0; i--){
            while(!st.empty() && a[st.top()] < a[i]){
                st.pop();
            }
            r[i] = st.empty() ? n : st.top();
            st.push(i); 
        }
        ll sum = 0;
        for (int i = 0; i < n; i++){
            sum += 1LL * a[i] * (i-l[i]) * (r[i] - i);
        }
        cout << sum << endl;
    }
}