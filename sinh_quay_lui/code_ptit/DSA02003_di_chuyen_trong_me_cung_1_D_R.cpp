#include<bits/stdc++.h>
using namespace std;
int n;
int a[20][20];
string s = "";
bool found;
void try_at(int i, int j){
	if (i < n && j < n){
		if (i == n - 1 && j == n - 1){
			cout << s << " ";
			found = 1;
			return;
		}
		if (i+1 < n && a[i+1][j]){
			s.push_back('D');
			try_at(i+1, j);
			s.pop_back();
		}
		if (j + 1 < n && a[i][j+1]){
			s.push_back('R');
			try_at(i,j+1);
			s.pop_back();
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
		if (a[0][0] && a[n-1][n-1]){
			try_at(0,0);
		}
		if (!found){
			cout << -1;
		}
		cout << endl; 
	}
}