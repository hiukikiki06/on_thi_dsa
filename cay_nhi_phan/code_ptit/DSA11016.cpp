#include<bits/stdc++.h>
using namespace std;
int main(){
    int t;
    cin >> t;
    while(t--){
        set<int> tree;
        int n;
        cin >> n;
        while(n--){
            int par, chil;
            char c;
            cin >> par >> chil >> c;
            if (tree.size() == 0){
                tree.insert(par);
            }
            tree.insert(chil);
        }
        for (auto x : tree){
            cout << x << " ";
        }
        cout << endl;
    }
}