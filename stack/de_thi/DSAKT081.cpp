#include<bits/stdc++.h>
using namespace std;
#define ll long long
int solve(string s){
    int d = 0; // do sau hien tai
    int res = 0; // day ngoac dung cao nhat
    for (auto x : s){
        if (x == '('){
            d++;
            res = max (res, d);
        } 
        else if (x == ')'){
            d --;
            if (d < 0) return -1;
        } 
    }
    if (d != 0) return -1; // con mo khong dong tuon ung
    return res;
}
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    while(t--){
        string s;
        cin >> s;
        cout << solve(s) << endl;
    }
}