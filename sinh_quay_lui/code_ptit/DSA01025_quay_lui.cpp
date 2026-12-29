#include<bits/stdc++.h>
using namespace std;
int n,k;
string s = "";
void try_at(int i){
	if (s.size() == k){
		cout << s << endl;
		return;
	}
	for (int j = i; j < n; j++){
		s.push_back(char('A' + j));
		try_at(j + 1);
		s.pop_back();
	}	
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n >> k;
		try_at(0);
	}
}