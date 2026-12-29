#include<bits/stdc++.h>
using namespace std;
int n;
vector<int> path;
void try_at(int idx, int cur_sum){
    if (cur_sum == n){
        cout << "(";
        for (int i = 0; i < path.size(); i++){
            cout << path[i] << (i == path.size() -1 ? "" : " ");
        }
        cout << ") ";
        return;
    }
    for (int j = idx; j >= 1; j--){
        if (cur_sum + j > n){
            continue;
        }
        // quay lui
        path.push_back(j);
        try_at(j, cur_sum + j);
        path.pop_back();
    }
}
int main(){
    int t;
    cin >> t;
    while(t--){
        cin >> n;
        path.clear();
        try_at(n,0);
        cout << endl;
    }
}