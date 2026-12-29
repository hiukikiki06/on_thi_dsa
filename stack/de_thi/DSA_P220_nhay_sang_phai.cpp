// #include<bits/stdc++.h>
// using namespace std;
// #define ll long long
// int main(){
//     ios::sync_with_stdio(0);
//     cin.tie(0);
//     int n, q;
//     cin >> n >> q;
//     vector<int> a(n+1), r(n+1);
//     for (int i = 1; i <= n; i++){
//         cin >> a[i];
//     }
//     stack<int> st;
//     // muc tieu cua bai la tim phan tu dau tien ben phai lon hon a[i]
//     for (int i  = n ; i >= 1; i--){
//         while(!st.empty() && a[i] >= a[st.top()]){
//             st.pop();
//         }
//         r[i] = st.empty() ? n + 1 : st.top();
//         st.push(i); 
//     }
//     vector<int> res;
//     while(q--){
//         int x;
//         int cnt = 0;
//         cin >> x;
//         int dich = r[x];
//         while(dich != n +1){
//             dich = r[dich];
//             cnt ++;
//         }
//         res.push_back(cnt);
//     }
//     for(auto x : res) cout << x << endl;
// }


// ======================== cachs toi uu hon ==============================


#include<bits/stdc++.h>
using namespace std;
#define ll long long
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int n, q;
    cin >> n >> q;
    vector<int> a(n+1), d(n+1,0);
    for (int i = 1; i <= n; i++){
        cin >> a[i];
    }
    stack<int> st;
    // muc tieu cua bai la tim phan tu dau tien ben phai lon hon a[i]
    for (int i  = n ; i >= 1; i--){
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
    for(auto x : res) cout << x << endl;
}

