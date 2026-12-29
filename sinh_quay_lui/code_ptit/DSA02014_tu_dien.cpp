#include<bits/stdc++.h>
using namespace std;
int k,m,n;
bool found;
vector<string> s;
string tmp = "";
char a[5][5];
bool used[5][5] = {0};
bool check(string d){
	for (int i = 0; i < k; i++){
		if (d == s[i]){
			return 1;
		}
	}
	return 0;
}
void try_at(int i, int j){
	if (i < m && j < n){
		cout << tmp << endl;
		if (check(tmp)){
			cout << tmp;
			found = 1;
			return;
		}
		if (i+1 < m && !used[i+1][j]){ // xuong
			used[i+1][j] = 1;
			tmp.push_back(a[i+1][j]);
			try_at(i+1, j);
			tmp.pop_back();
			used[i+1][j] = 0;
		}
		if (j + 1 < n && !used[i][j+1]){ // sang phai
			used[i][j+1] = 1;
			tmp.push_back(a[i][j+1]);
			try_at(i,j+1);
			tmp.pop_back();
			used[i][j+1] = 0;
		}
		if (j - 1 >= 0 && !used[i][j-1]){ // sang trai	 
			used[i][j-1] = 1;
			tmp.push_back(a[i][j-1]);
			try_at(i,j-1);
			tmp.pop_back();
			used[i][j-1] = 0;
		}
		if (i - 1 >= 0 && !used[i-1][j]){ // sang trai	 
			used[i-1][j] = 1;
			tmp.push_back(a[i-1][j]);
			try_at(i-1,j);
			tmp.pop_back();
			used[i-1][j] = 0;
		}
		if (i - 1 >= 0 && j - 1 >= 0 && !used[i-1][j-1]){ // cheo xuong	 
			used[i-1][j-1] = 1;
			tmp.push_back(a[i-1][j-1]);
			try_at(i-1,j-1);
			tmp.pop_back();
			used[i-1][j-1] = 0;
		}
		if (i + 1 < m && j + 1 < n && !used[i-1][j-1]){ // cheo len	 
			used[i+1][j+1] = 1;
			tmp.push_back(a[i+1][j+1]);
			try_at(i+1,j+1);
			tmp.pop_back();
			used[i+1][j+1] = 0;
		}
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> k >> m >> n;
		s.clear();
		tmp = "";
		found = 0;
		for (int i = 0; i < k; i++){
			string c;
			cin >> c;
			s.push_back(c);
		}
		for (int i = 0; i < m; i++){
			for (int j = 0; j < n; j++){
				cin >> a[i][j];
				used[i][j] = 0;
			}
		}
		used[0][0] = 1;
		tmp.push_back(a[0][0]);
		try_at(0,0);
		if (!found) cout << -1;
		cout << endl;	
	}
}