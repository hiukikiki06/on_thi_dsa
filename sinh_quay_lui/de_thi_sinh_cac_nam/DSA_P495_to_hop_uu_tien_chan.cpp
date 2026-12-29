#include<bits/stdc++.h>
using namespace std;
int n,k;
vector<int> path;
bool check(vector<int> res){
    int le =0, chan = 0;
    for(auto x : res){
        if (x % 2 == 0) chan ++;
        else le ++;
    }
    if (chan > le) return 1;
    return 0;
}
void try_at(int idx, int cur_sum){
    if (path.size() == k){
        if (check(path)){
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