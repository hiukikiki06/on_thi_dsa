#include<bits/stdc++.h>
using namespace std;
string path;
int used[256] = {0};
vector<string> res;
string s;
void try_at(int idx){
	if (path.size() == s.size()){
		res.push_back(path);
		return;
	}
	for (int j = 0; j < s.size(); j++){
		if(!used[j]){
			used[j] = 1;
			path.push_back(s[j]);
			try_at(idx + 1);
			path.pop_back();
			used[j] = 0;
		}
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> s;
		path = "";
		res.clear();
		for (int i = 0; i < s.size(); i++){
			used[i] = 0;
		}
		try_at(0);
		sort(res.begin(), res.end());
		for (int i = 0 ; i < res.size(); i++){
			string cop = res[i];
			if (cop[0] != '0'){
				cout << cop[0];
			}
			for (int i = 1; i < cop.size(); i++){
				cout << cop[i];
			}
			cout << endl;
		}
	}
}