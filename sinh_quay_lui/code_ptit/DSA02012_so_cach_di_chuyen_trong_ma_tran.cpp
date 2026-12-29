#include<bits/stdc++.h>
using namespace std;
int m,n;
int cnt;
void try_at(int i, int j){
	if (i < m && j < n){
		if (i == m -1 && j == n - 1){
		cnt++;
		return;
		}
		if (i + 1 < m) try_at(i+1, j);
		if (j + 1 < n) try_at(i,j+1);
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >>  m >> n;
		int a[m][n];
		for (int i = 0; i < m; i++){
			for (int j =0; j < n; j++){
				cin >> a[i][j]; 
			}
		}
		cnt = 0;
		try_at(0,0);
		cout << cnt << endl;  
	}
}