#include<bits/stdc++.h>
using namespace std;
#define ll long long
int n;
int cnt;
void build(){
    queue<string> q;
    q.push("1");
    while (q.size())
    {
        string tmp = q.front();
        q.pop();
        cout << tmp <<" ";
        cnt ++;
        if (cnt == n){
            break;
        }
        q.push(tmp + "0");
        q.push(tmp + "1");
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
        cout << endl;
    }
}