#include<bits/stdc++.h>
using namespace std;
#define ll long long
int n, k;
int cnt = 0;
vector<int> path;
void try_at(){
    if (path.size() == n){
        if (cnt % k == 0){
            for (auto x : path) cout << x << " ";
            cout << endl;
        }
        cnt ++;
        return;
    }
    for (int i = 0; i <= 1; i++){
        path.push_back(i);
        try_at();
        path.pop_back();
    }
}
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    cin >> n >> k;
    try_at();
}