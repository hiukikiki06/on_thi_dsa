#include <bits/stdc++.h>
using namespace std;

int main(){
    int t;
    cin >> t;
    while(t--){
        string g;
        cin >> g;
        for (int i = 1 ; i < g.size() ; i ++) {
            g[i] = ( g[i] - '0' ) ^ ( g[i-1] - '0') + '0'; 
            cout << g << endl; 
        }
        cout << g << endl;
    }
}