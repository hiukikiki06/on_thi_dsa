#include<bits/stdc++.h>
using namespace std;
#define ll long long
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    cin.ignore();
    while(t--){
        string s;
        getline(cin,s);
        stack<int> idx;
        int cnt = 0;
        for(auto x : s){
            if (x == '('){
                cnt ++;
                cout << cnt << " ";
                idx.push(cnt);
            }
            else if (x == ')'){
                cout << idx.top() << " ";
                idx.pop();
            }
        }
        cout << endl;
    }
}