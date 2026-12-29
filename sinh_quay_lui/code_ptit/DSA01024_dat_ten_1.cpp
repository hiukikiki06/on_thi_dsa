#include<bits/stdc++.h>
using namespace std;
set<string> s;
vector<string> tmp;
vector<string> chuoi;
int n, k;
void try_at(int idx){
	if (chuoi.size() == k){
		for(auto x : chuoi){
			cout << x << " ";
		}
		cout << endl;
		return;
	}
	for(int j = idx; j < tmp.size(); j++){
		chuoi.push_back(tmp[j]);
		try_at(j+1);
		chuoi.pop_back();
	}
}
int main(){
	cin >> n >> k;
	for (int i = 0; i < n; i++){
		string c;
		cin >> c;
		s.insert(c);
	}
	for(auto x : s){
		tmp.push_back(x);
	}
	try_at(0);
}