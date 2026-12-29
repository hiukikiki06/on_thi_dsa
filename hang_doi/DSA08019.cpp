#include<bits/stdc++.h>
using namespace std;
vector<string> res;
int n;
void build(){
    queue<string> q;
    q.push("6");
    q.push("8");
    while(q.front().size() <= n){
        string tmp = q.front();
        res.push_back(tmp);
        q.pop();
        q.push(tmp + '6');
        q.push(tmp + '8');
    }
}
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    while(t--){
        cin >> n;         
        build();
        cout << res.size() << endl;
        for(int j = res.size() - 1; j >= 0; j--){
            cout << res[j] << " ";
        }
        res.clear();
        cout << endl;
    }
}