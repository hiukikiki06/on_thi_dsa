#include<bits/stdc++.h>
using namespace std;
int n,k;
string s[1000];
set<string> st;
vector<string> res;
vector<string> path;
void try_at(int idx){
    if (path.size() == k){
        for(auto x : path){
            cout << x << " ";
        }
        cout << endl;
        return;
    }
    for(int i = idx; i < res.size(); i++){
        path.push_back(res[i]);
        try_at(i+1);
        path.pop_back();
    }
}
int main(){
    cin >> n >> k;
    for (int i =0 ; i < n; i++){
        cin >> s[i];
        st.insert(s[i]);
    }
    for(auto x : st){
        res.push_back(x);
    }
    try_at(0);
}