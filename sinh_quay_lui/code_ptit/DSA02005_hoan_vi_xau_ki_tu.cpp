#include<bits/stdc++.h>
using namespace std;
string s;
string c = "";
bool used[256] = {0};
void try_at(int idx){
	if (c.size() == s.size()){
		cout << c << " ";
		return;
	}
	
	for (int i = 0; i < s.size(); i++){
		if(!used[s[i]]){
			// nhanh can
			used[s[i]] = 1;
			c.push_back(s[i]);
			try_at(idx + 1);
			// quay lui
			c.pop_back();
			used[s[i]] = 0;
		}
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> s;
//		cout << s << " ";
//		while(next_permutation(s.begin(), s.end())){
//			cout << s << " ";
//		}
	try_at(0);
		cout << endl;
	}
}