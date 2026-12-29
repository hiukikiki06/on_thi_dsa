#include<bits/stdc++.h>
using namespace std;
int n,p,s;
int cnt;
vector<int> path;
vector<vector<int>> res;
bool check(int x){
	if (x < 2){
		return 0;
	}
	for (int i = 2; i <= sqrt(x); i++){
		if(x % i == 0){
			return 0;
		}
	}
	return 1;
}
void try_at(int idx, int cur_sum){
	if (cur_sum == s && path.size() == n){
		res.push_back(path);
		cnt ++;
		return;
	}
	for (int j = idx; j <= s; j++){
		if (check(j) && cur_sum + j <= s){
			path.push_back(j);
			try_at(j+1, cur_sum + j);
			path.pop_back();
		}
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n >> p >> s;
		cnt = 0;
		path.clear();
		res.clear();
		try_at(p+1,0);
		cout << cnt << endl;
		for (int i = 0; i < res.size(); i++){
			for (int j =0; j < res[i].size(); j++){
				cout << res[i][j] << " ";
			}
			cout << endl;
		}
	}
}