#include<bits/stdc++.h>
using namespace std;
#define ll long long
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    while(t--){
        int n;
        cin >> n;
        set<int> s;
        while (n > 0){
            s.insert(n %10);
            n /= 10;
        }
        vector<int> v;
        v.assign(s.begin(), s.end());
        if (v[0] != 0) cout << v[0]; 
        for (int i = 1; i < v.size(); i++){
            cout << v[i];
        }
        cout << endl;
        while(next_permutation(v.begin(), v.end())){
            if (v[0] != 0) cout << v[0]; 
            for (int i = 1; i < v.size(); i++){
                cout << v[i];
            }
            cout << endl;
        }
        s.clear();
        v.clear();
    }
}