#include<bits/stdc++.h>
using namespace std;
int n, k;
vector<int> path;
int dem;
bool check_nt(int x){
    if (x < 2){
        return 0;
    }
    for (int i = 2; i <= sqrt(x); i++){
        if (x % i == 0) return 0;
    }
    return 1;
}
void try_at(int idx){
    if (path.size() == k){
        dem++;
        if (check_nt(dem)){
            cout << dem << ": ";
            for(auto x : path){
                cout << x << " ";
            }
            cout << endl;
        }
        return;
    }
    for (int i = idx; i <= n; i++){
        path.push_back(i);
        try_at(i+1);
        path.pop_back();
    }
}
int main(){
    cin >> n >> k;
    path.clear();
    dem = 0;
    try_at(1);
    cout << endl;

}
