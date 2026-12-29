#include<bits/stdc++.h>
using namespace std;
int main(){
    int n;
    cin >> n;
    int a[n];
    for (int i = 0; i < n; i++){
        cin >> a[i];
    }
    vector<int> c,l;
    for (int i = 0; i < n; i++){
        if(i % 2 == 0) c.push_back(a[i]);
        else l.push_back(a[i]);
    }
    sort(c.begin(), c.end());
    sort(l.begin(), l.end(), greater<int>());
    for (int i = 0; i < n / 2; i++){
        cout << c[i] << " " << l[i]<< " ";
    }
    if ( n % 2 == 1) cout << c[n/2];

}