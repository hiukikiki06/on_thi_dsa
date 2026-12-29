#include<bits/stdc++.h>
using namespace std;
int main(){
    char c,d;
    cin >> c >> d;
    char tmp_c = c;
    char tmp_d = d;
    if (c > d){
        c = d;
    }
    if (tmp_c > tmp_d){
        d = tmp_c;
    }
    vector<char> path;
    for(char i = c; i <= d;i++){
        path.push_back(i);
    }
    for(auto x : path){
        cout << x;
    }
    cout << endl;
    while(next_permutation(path.begin(), path.end())){
        for(auto x : path){
            cout << x;
        }
        cout << endl;
    }
}