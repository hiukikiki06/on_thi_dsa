
#include<bits/stdc++.h>
using namespace std;
#define ll long long
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    while(t--){
        int n, q;
        cin >> n >> q;
        vector<int> a(n+1), d(n+1,0);
        for (int i = 0; i < n; i++){
            cin >> a[i];
        }
        stack<int> st;
        // muc tieu cua bai la tim phan tu dau tien ben phai lon hon a[i]
        for (int i  = n - 1 ; i >= 0; i--){
            while(!st.empty() && a[i] >= a[st.top()]){
                st.pop();
            }
            if (!st.empty()) d[i] = d[st.top()] + 1;
            st.push(i);
        }
        vector<int> res;
        while(q--){
            int x;;
            cin >> x;
            res.push_back(d[x]);
        }
        for(auto x : res) cout << x << " ";
        cout << endl;
    }
}