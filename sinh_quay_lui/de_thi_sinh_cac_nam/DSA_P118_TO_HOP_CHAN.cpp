#include<bits/stdc++.h>
using namespace std;
int n,k;
vector<int> path;
void try_at(int idx, int cur_sum){
    if (path.size() == k){
        if (cur_sum % 2 == 0){
            for(auto x : path){
                cout << x << " ";
            }
            cout<< endl;
        }
        return;
    }
    
    for (int j = idx; j <= n; j++){
        path.push_back(j);
        try_at(j+1, cur_sum + j);
        path.pop_back();
    }
}
int main(){
    cin >> n >> k;
    path.clear();
    try_at(1,0);
}