#include<bits/stdc++.h>
using namespace std;
string path;
vector<string> res;
int n, k;
int check(string s){
    string con = "";
    while(k--){
        con +='0';
    }
    return s.find(con);
}
int main(){
    int t;
    cin >> t;
    while(t--){
        string s;
        cin >> s;
        cin >> n >> k;
        cout << s.find("000");
    }
}