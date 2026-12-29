#include<bits/stdc++.h>
using namespace std;
int n;
vector<int > path;
vector<vector<int>> res;
int cnt;
void try_at(){
    if (path.size() == n){
        res.push_back(path);
        cnt ++;
        return;
    }
    for (int i =6; i <= 8; i+=2){
        path.push_back(i);
        try_at();
        path.pop_back();
    }
}
int main(){
    int t;
    cin >> t;
    while(t--){
        cin >> n;
        cnt = 0;
        path.clear();
        res.clear();
        try_at();
        cout << cnt << endl;
        for (int i = 0; i < res.size(); i++){
            for (int j = 0; j < res[i].size(); j++){
                cout << res[i][j];
            }
            cout << " ";
        }
        cout << endl;
    }
}