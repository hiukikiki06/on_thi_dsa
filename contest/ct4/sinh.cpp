#include<bits/stdc++.h>
using namespace std;
#define ll long long
vector<int> path;
vector<int> tmp;
int n;
void try_at(){
    if (tmp.size() == n){
        for(auto x : tmp){
            cout << x;
        }
        cout << endl;
        return;
    }
    for (int i = 0; i < path.size(); i++){
        tmp.push_back(path[i]);
        try_at();
        tmp.pop_back();
    }
}

int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);

    cin >> n;
    set<int> s;
    int k = 3;
    while(k--){
        int x;
        cin >> x;
        s.insert(x);
    }
    path.assign(s.begin(), s.end());
    try_at();
}
