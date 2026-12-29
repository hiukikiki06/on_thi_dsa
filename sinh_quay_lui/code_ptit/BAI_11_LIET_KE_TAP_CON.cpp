#include<bits/stdc++.h>
using namespace std;
int n;
string s;
string c = "";
void try_at(int i){
	for (int j = i; j < n; j++){
		c += s[j];
		cout << c << " ";
		try_at(j + 1);
		c.pop_back();
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n >> s;
		sort(s.begin(), s.end());
		try_at(0);
		cout << endl;
	}	
}