#include<bits/stdc++.h>
using namespace std;
vector<int> path;
int n;
void try_at(){
    if (path.size() == n){
        int cnt = 0;
        for(int i = 0; i < path.size(); i++){
            if(path[i] == 1){
                cnt ++;
            }
        }
        if (cnt % 2 == 0){
            for (auto x : path){
                cout << x << " ";
            }
            cout << endl;
        }
        return;
    }
    for(int i = 0; i <= 1; i++){
        path.push_back(i);
        try_at();
        path.pop_back();
    }
}
int main(){
    cin >> n;
    path.clear();
    try_at();
}
