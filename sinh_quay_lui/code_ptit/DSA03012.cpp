#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int T;
    cin >> T;
    while (T--) {
        string S;
        cin >> S;
        int n = S.size();
        vector<int> freq(26, 0);

        for (char c : S) {
            freq[c - 'a']++;
        }

        int f_max = *max_element(freq.begin(), freq.end());

        if (f_max <= (n + 1) / 2) {
            cout << 1 << "\n";
        } else {
            cout << -1 << "\n";
        }
    }
    return 0;
}
