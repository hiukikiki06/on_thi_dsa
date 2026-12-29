#include<bits/stdc++.h>
using namespace std;
#define ll long long
void solve(){
    string s;
    cin >> s;
    bool has_change = 0;
    for(int i = 0; i < s.size(); i++){
        if (has_change){
            s[i] = '1';
        }
        else if (s[i] > '1'){
            s[i] = '1';
            has_change = 1;
        }
    }
    ll ans = 0;
    for (auto x : s){
        ans = ans * 2 + (x -'0');
    }
    cout << ans << endl;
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