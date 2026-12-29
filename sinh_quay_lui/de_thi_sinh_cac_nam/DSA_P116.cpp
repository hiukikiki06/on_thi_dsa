#include<bits/stdc++.h>
using namespace std;
int n,k;
vector<int> path;
void try_at(){
    if (path.size() == k+1){
        for(int j = 1; j <= k;j++){
            cout << path[j] << " ";
        }
        cout << endl;
        return;
    }
    for(int i = 1; i <= n;i++){
        if (i >= path.back()){
            path.push_back(i);
       
            try_at();
            path.pop_back();
        }
    }
}
int main(){
    cin >> n >> k;
    path.push_back(0);
    try_at();
}