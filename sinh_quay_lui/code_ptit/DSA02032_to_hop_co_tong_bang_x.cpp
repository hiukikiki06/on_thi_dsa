#include<bits/stdc++.h>
using namespace std;
int n,sum;
int a[1010];
vector<int> path;
vector<vector<int>> res;
int cnt;
bool found;
void try_at(int idx, int cur_sum){
	if (cur_sum == sum){
		res.push_back(path);
		cnt++;
		found = 1;
		return;
	}
	for (int j = idx; j < n; j++){
		if (cur_sum + a[j] > sum){
			break;
		}
		path.push_back(a[j]);
		try_at(j , cur_sum + a[j]);
		path.pop_back();
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n >> sum;
		for (int i = 0; i < n; i++){
			cin >> a[i];
		}
		sort(a, a + n);
		cnt = 0;
		found = 0;
		path.clear();
		res.clear();
		try_at(0,0);
		if (found){
			cout << cnt << " ";
			for(int i = 0; i < res.size(); i++){
				cout << "{";
				for (int j =0; j < res[i].size(); j++){
					cout << res[i][j] << (j == res[i].size() - 1 ? "" : " "); 
				}
				cout<<"} ";
			}
			cout << endl;
		}
		else {
			cout << -1 << endl;
		}
		
	}

}