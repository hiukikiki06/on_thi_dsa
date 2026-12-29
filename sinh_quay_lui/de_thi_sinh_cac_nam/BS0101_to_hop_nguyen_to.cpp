#include<bits/stdc++.h>
using namespace std;
int n,k;
vector<int> path;
bool check_nt(int x){
    if (x < 2 ) return 0;
    for (int i = 2 ; i  <= sqrt(x); i++){
        if (x % i == 0) return 0;
    }
    return 1;
}
void try_at(int idx, int cur_sum){
    if (path.size() == k){
        if (check_nt(cur_sum)){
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