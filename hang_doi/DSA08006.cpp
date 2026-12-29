#include<bits/stdc++.h>
using namespace std;
#define ll long long
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    ll t;
    cin >> t;
    while(t--){
        ll n;
        cin >> n;
        queue<ll> q;
        q.push(9);
        while(q.front() % n){
            ll tmp = q.front();
            q.pop();
            q.push(tmp*10);
            q.push(tmp*10 + 9);
        }
        cout << q.front() << endl;      
    }
}