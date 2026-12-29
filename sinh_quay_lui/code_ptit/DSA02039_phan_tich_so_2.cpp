#include<bits/stdc++.h>
using namespace std;
int n;
vector<int> a;
vector<vector<int>> res;
void try_at(int idx, int cur_sum){
	if (cur_sum == n){
		res.push_back(a);
		return;		
	}
	
	for (int j = idx; j >= 1; j --){
		if (cur_sum + j > n){
			continue;
		}
		// quay lui
		a.push_back(j);
		try_at(j, cur_sum + j);
		a.pop_back();
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n;
		res.clear();
		try_at(n,0);
		cout << res.size() << endl;
		for (int i = 0; i < res.size(); i++) {
            cout << "(";
            for (int j = 0; j < res[i].size(); j++) {
                cout << res[i][j] << (j == res[i].size() - 1 ? "" : " ");
            }
            cout << ")" << (i == res.size() - 1 ? "" : " ");
        }
		cout << endl;
	}
}