#include<bits/stdc++.h>
using namespace std;
int n,k;
string s[1000];
set<string> st;
vector<string> res;
int main(){
    cin >> n;
    for (int i =0 ; i < n; i++){
        cin >> s[i];
    }
    string c;
    cin >> c;
    for (int i =0 ; i < n; i++){
        if(s[i] != c){
            st.insert(s[i]);
        }
    }
    cout << c << " ";
    for(auto x : st){
        res.push_back(x);
        cout << x << " ";
    }
    cout << endl;
    while(next_permutation(res.begin(), res.end())){
        cout << c << " ";
        for(auto x : res){
            cout << x << " ";
        }
        cout << endl;
    }

}