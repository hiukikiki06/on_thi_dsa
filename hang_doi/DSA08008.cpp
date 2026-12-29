#include<bits/stdc++.h>
using namespace std;
#define ll long long
ll n;
void solve(){
    cin >> n;
    queue<ll> q;
    q.push(1);
    while(q.size()){
        ll tmp = q.front();
        q.pop();
        if (tmp % n == 0){
            cout << tmp;
            break;
        }
        q.push(tmp*10);
        q.push(tmp*10+1);
    }
}
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    ll t;
    cin >> t;
    while(t--){
        solve();
        cout << endl;
    }
}