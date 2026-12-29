#include<bits/stdc++.h>
using namespace std;
int n;
int a[20][20];
bool used[20][20] = {0};
string s = "";
vector<string> c;
bool found;
void try_at(int i, int j){
	if (i < n && j < n){
		if (i == n - 1 && j == n - 1){
			c.push_back(s);
			found = 1;
			return;
		}
		if (i+1 < n && a[i+1][j] && !used[i+1][j]){ // xuong
			used[i+1][j] = 1;
			s.push_back('D');
			try_at(i+1, j);
			s.pop_back();
			used[i+1][j] = 0;
		}
		if (j + 1 < n && a[i][j+1] && !used[i][j+1]){ // sang phai
			used[i][j+1] = 1;
			s.push_back('R');
			try_at(i,j+1);
			s.pop_back();
			used[i][j+1] = 0;
		}
		if (j - 1 >= 0 && a[i][j-1] && !used[i][j-1]){ // sang trai	 
			used[i][j-1] = 1;
			s.push_back('L');
			try_at(i,j-1);
			s.pop_back();
			used[i][j-1] = 0;
		}
		if (i -1 >= 0 && a[i-1][j] && !used[i-1][j]){ // sang trai	 
			used[i-1][j] = 1;
			s.push_back('U');
			try_at(i-1,j);
			s.pop_back();
			used[i-1][j] = 0;
		}
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n;
		for (int i = 0; i < n; i++){
			for (int j =0; j < n; j++){
				cin >> a[i][j]; 
			}
		}
		s = "";
		found = 0;
		for (int i = 0; i < n; i++){
			for (int j =0; j < n; j++){
				used[i][j] = {0};
			}
		}
		c.clear();
		if (a[0][0] && a[n-1][n-1]){
			used[0][0] = 1;
			try_at(0,0);
			sort(c.begin(),c.end());
			for (int i = 0; i < c.size(); i++){
				cout << c[i] << " ";
			}
		}
		if (!found){
			cout << -1;
		}
		cout << endl; 
	}
}