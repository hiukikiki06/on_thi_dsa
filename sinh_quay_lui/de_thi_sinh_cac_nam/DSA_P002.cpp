#include<bits/stdc++.h>
using namespace std;
int main(){
    int n;
    cin >> n;
    int a[n+1];
    for(int i = 1; i <= n; i++){
        a[i] = i;
    }
    int idx = 1;
    cout << idx << ":"<< " ";
    idx ++;
    for (int i = 1; i <= n;i++){
       cout << a[i] << " "; 
    }
    cout << endl;
    while(next_permutation(a + 1 , a + 1 + n)){
        cout << idx << ":"<< " ";
        idx ++;
        for (int i = 1; i <= n;i++){    
            cout << a[i] << " "; 
        }
        cout << endl;
    }
}