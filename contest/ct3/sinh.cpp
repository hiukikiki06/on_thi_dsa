#include<bits/stdc++.h>
using namespace std;
#define ll long long
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int m, n;
    cin >> m >> n;
    int a[m+1];
    for (int i = 1; i <= m; i++){
        a[i] = i;
    }
    if (a[m] == n){
        for (int i = 1; i <= m; i++){
            cout << a[i] << " ";
        }
    }
    cout << endl;
    while(next_permutation(a+1, a+ 1 + m)){
        if (a[m] == n){
        for (int i = 1; i <= m; i++){
            cout << a[i] << " ";
        }
        cout << endl;
        }   
    }
}