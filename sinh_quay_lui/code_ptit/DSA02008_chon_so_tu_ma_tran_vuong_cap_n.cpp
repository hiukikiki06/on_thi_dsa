#include<bits/stdc++.h>
using namespace std;
int n, sum;
int a[20][20];
vector<int> path;
int cnt;
vector<vector<int>> res;
bool used[20] = {0};
void try_at(int i, int cur_sum){
	if (cur_sum == sum && i == n + 1){
		res.push_back(path);
		cnt++;
		return;
	}
	for (int j = 1;j <= n; j++){
		if (a[i][j] + cur_sum <= sum && i <= n && !used[j]){
//			cout << "try at i = " << i <<" j = "<< j<< " cur_sum = " << cur_sum;
//			cout << endl;
			used[j] = 1;
			path.push_back(j);
			try_at(i+1,a[i][j] + cur_sum);
			path.pop_back();
			used[j] = 0;
		}
	}
}
int main(){
	cin >> n >> sum;
	for (int i = 1; i <= n; i++){
		for (int j = 1; j <= n; j++){
			cin >> a[i][j];
			used[j] = 0;
		}
	}
	cnt = 0;
	path.clear();
	res.clear();
	try_at(1,0);
	cout << cnt << endl;
	for (int i = 0; i < res.size(); i++){
		for (int j =0; j < res[i].size(); j++){
			cout << res[i][j] << " ";
		}
		cout << endl;
	}	
}