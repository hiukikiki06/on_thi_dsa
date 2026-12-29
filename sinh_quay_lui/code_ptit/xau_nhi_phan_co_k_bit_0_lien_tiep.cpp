#include<bits/stdc++.h>
using namespace std;
#define ll long long
int n, k;
vector<int> path;
vector<vector<int>> res;
int dem;
bool check_K_0(vector<int> x){
	int exact_k = 0;
	int cnt_0 = 0;
	for (int  i = 0; i < n; i++ ){
		if (x[i] == 0) {
			cnt_0 ++;
		}
		else {
			if (cnt_0 > k) return 0;
			if (cnt_0 == k ) exact_k++;
			cnt_0 = 0;
		}
	}
	if (cnt_0 > k) return 0;
	if (cnt_0 == k) exact_k++;
	if (exact_k == 1) return 1;
	return 0;
}
void try_at(){
	if (path.size() == n){
		if (check_K_0(path)) {
			res.push_back(path);
			dem++;
		}
		return;
	}
	for (int i = 0; i <= 1; i++){
		path.push_back(i);
		try_at();
		path.pop_back();
	}
}
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    while(t--){
		cin >> n >> k;
		dem = 0;
		path.clear();
		res.clear();
		try_at();
		cout << dem << endl;
		for(int i = 0 ;i < res.size(); i++){
			for (int j = 0; j < res[i].size(); j++){
				cout << res[i][j] <<" ";
			}
			cout << endl;
		}
		if (t > 0) cout << "\n";
    }
}