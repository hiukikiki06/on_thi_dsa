#include<bits/stdc++.h>
using namespace std;
int n,k;
vector<int> path;
int kc(vector<int> res){
    int sum = 0;
    for(int i =1 ;i < res.size(); i++){
        sum = sum + (res[i] - res[i-1]);
    }
    return sum;
}
void try_at(int idx){
    if (path.size() == k){
        if (kc(path) > k){
            for(auto x : path){
                cout << x << " ";
            }
            cout<< endl;
        }
        return;
    }
    
    for (int j = idx; j <= n; j++){
        path.push_back(j);
        try_at(j+1);
        path.pop_back();
    }
}
int main(){
    cin >> n >> k;
    path.clear();
    try_at(1);
}