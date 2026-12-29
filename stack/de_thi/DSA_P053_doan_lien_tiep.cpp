#include<bits/stdc++.h>
using namespace std;
#define ll long long
void solve(){
    int n;
    cin >> n;
    int a[n];
    for(auto &x : a){
        cin >> x;
    }
    stack<int> st; // stack luu chi so cac phan tu 
    for (int i = 0; i < n; i++){
        while(!st.empty() && a[st.top()] <= a[i]){
            st.pop();
        }
        if (st.empty()) cout << i + 1 << " ";
        else cout << i - st.top() << " ";

        // day chi so hien tai vao stack
        st.push(i);
    }
}

int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    while(t--){
        solve();
    }
}