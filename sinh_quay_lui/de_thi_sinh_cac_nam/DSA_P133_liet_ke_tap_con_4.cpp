#include<bits/stdc++.h>
using namespace std;
int a[1000];
int n,k;
vector<string> tmp;
vector<string> path;
vector<string> res;
map<string, bool> mp;
void try_at(int idx){
    if (path.size() == k){
        string s = "";
        for(auto x : path){
            s += x;
        }
        if (mp[s] == 0) {
			res.push_back(s);
            mp[s] = 1;
        }
        return;
    }
    for(int i = idx; i < tmp.size(); i++){
        path.push_back(tmp[i]);
        try_at(i + 1);
        path.pop_back();
    }
}
int main(){
    cin >> n >> k;;
    for (int i =0; i < n; i++){
        cin >> a[i];
    }
    for(int i = 0; i < n; i++){
        tmp.push_back(to_string(a[i]));
    }
    try_at(0); 
	sort(res.begin(), res.end());
	for(auto x : res){
		cout << x << endl;
	} 
}