#include<bits/stdc++.h>
using namespace std;
int n;
string path = "";
set<string> res;
vector<string> xau;
void try_at(int idx){
	for (int j = idx; j < n; j++){
		path += xau[j];
		res.insert(path);
		try_at(j+1);
		path.erase(path.size() - xau[j].size());
	}
}
int main(){
	cin >> n;
	path = "";
	res.clear();
	xau.clear();
	for (int i =0; i < n; i++){
		string c;
		cin >> c;
		xau.push_back(c);
	}
	try_at(0);
	for (auto x : res){
		cout << x << endl;
	}
}