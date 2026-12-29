#include <bits/stdc++.h>
using namespace std;
#define ll long long

int m, n; // m hang, n cot
ll nho_hon_trai[2005], nho_hon_phai[2005], prefix[2005];

// void solve(ll x[]) {
//     stack<int> st;
//     for (int i = 1; i <= n; i++) {
//         while (!st.empty() && x[i] < x[st.top()]) {
//             nho_hon_phai[st.top()] = i;
//             st.pop();
//         }
//         st.push(i);
//     }
//     while (!st.empty()) {
//         nho_hon_phai[st.top()] = n + 1;
//         st.pop();
//     }

//     for (int i = n; i >= 1; i--) {
//         while (!st.empty() && x[i] < x[st.top()]) {
//             nho_hon_trai[st.top()] = i;
//             st.pop();
//         }
//         st.push(i);
//     }
//     while (!st.empty()) {
//         nho_hon_trai[st.top()] = 0;
//         st.pop();
//     }
// }


void solve(ll x[]) {
    stack<int> st;
    // tim phan tu dau tien nho hon phai
    for (int i = n; i >= 1; i--) {
        while (!st.empty() && x[i] <= x[st.top()]) st.pop();
        nho_hon_phai[i] = st.empty() ? n + 1 : st.top();
        st.push(i);
    }

    st = stack<int>();   // làm rỗng stack
    // tim phan tu dau tien nho hon ben trai
    for (int i = 1; i <= n; i++) {
        while (!st.empty() && x[i] <= x[st.top()]) st.pop();
        nho_hon_trai[i] = st.empty() ? 0 : st.top();
        st.push(i);
    }
}

int main() {
    ios::sync_with_stdio(0);
    cin.tie(0);

    int t;
    cin >> t;
    while (t--) {
        memset(prefix, 0, sizeof(prefix));
        cin >> m >> n;

        ll max_hcn = 0, max_cl = 0, max_cn = 0;

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                int val;
                cin >> val;
                if (val) prefix[j]++;
                else prefix[j] = 0;
            }

            solve(prefix);

            for (int j = 1; j <= n; j++) {
                if (prefix[j] == 0) continue;

                ll w = nho_hon_phai[j] - nho_hon_trai[j] - 1;
                ll h = prefix[j];
                ll area = h * w;

                ll cn = min(h, w);
                ll cl = max(h, w);

                if (area > max_hcn || (area == max_hcn && (cl - cn < max_cl - max_cn))) {
                    max_hcn = area;
                    max_cn = cn;
                    max_cl = cl;
                }
            }
        }
        cout << max_cn << " " << max_cl << '\n';
    }
    return 0;
}