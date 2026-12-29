#include<bits/stdc++.h>
using namespace std;
string num;
int k;
string path = "";
set<string> res;
void try_at(int idx){
	if (path.size() == k){
		res.insert(path);
		return;
	}
	for (int j = idx; j < num.size(); j++){
		path.push_back(num[j]);
		try_at(j + 1);
		path.pop_back();
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> num;
		cin >>k;
		path = "";
		res.clear();
		try_at(0);
		for (auto x : res){
			cout << x << endl;
		}
	}
}