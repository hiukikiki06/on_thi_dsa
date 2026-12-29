#include <bits/stdc++.h>
using namespace std;
int n, a[100], ok;

void ktao(){
    for (int i = 1 ; i <= n ; i++){
        a[i] = 0;
    }
}

void sinh(){
    int i = (n + 1) /2;
    while ( i >= 1 && a[i] == 1){
        a[i] = 0; 
        i --;   
    }
    if (i == 0){
        ok = 0;
    }
    else {
        a[i] = 1;
    }
} 

int main(){
    cin >> n;
    ktao();
    ok = 1;
    int half = (n + 1) / 2 ;
    while (ok){
        for (int i = 1 ; i <= half; i++){
            a[n-i+1] = a[i];
        }
        for (int i = 1 ;i <= n; i++){
            cout << a[i] << " ";
        }
        sinh();
        cout << endl;
    }
}