#include<bits/stdc++.h>
using namespace std;
int n;
vector<char> path;
vector<char> res;
void try_at(){
	if(res.size() == n){
		for(auto x:res){
			cout << x;
		}
		cout << endl;
		return;
	}
	for (int i = 0; i < path.size();i++){
		res.push_back(path[i]);
		try_at();
		res.pop_back();
	}
}
int main(){
	cin >> n;
	set<char> st;
	int x = 3;
	while(x--){
		char tmp;
		cin >> tmp;
		st.insert(tmp);
	}
	for(auto x : st){
		path.push_back(x);
	}
	try_at();
}