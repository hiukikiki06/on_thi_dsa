#include<bits/stdc++.h>
using namespace std;
#define ll long long
ll n;
ll cnt;
void build(){
    queue<ll> q;
    q.push(1);
    while(q.size()){
        ll tmp = q.front();
        q.pop();
        if (tmp <= n){
            cnt ++;
            if (tmp <= n /10) // kiem tra tranh vuot qua ll
                q.push(tmp*10);
                if (tmp * 10 + 1 <= n){
                    q.push(tmp*10 + 1);
                }
        }
        else break;
    }
}
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    while(t--){
        cin >> n;
        cnt = 0;
        build();
        cout << cnt << endl;   
    }
}