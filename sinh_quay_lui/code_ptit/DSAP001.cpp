#include<bits/stdc++.h>
using namespace std;
int n, k;
vector<int> path;
vector<vector<int>> res;
void try_at(int idx){
    if (path.size() == k){
        res.push_back(path);
        return;
    }
    for (int j = idx; j <= n; j++){
        path.push_back(j);
        try_at(j+1);
        path.pop_back();
    }
}
int main(){
    int t;
    cin >> t;
    while(t--){
        cin >> n >> k;
        path.clear();
        res.clear();
        try_at(1);
        for (int i = res.size() -1 ; i >= 0; i--){
            for (int j = 0; j < res[i].size(); j++){
                cout << res[i][j] << " ";
            }
            cout << endl;
        }
    }
}