#include<bits/stdc++.h>
using namespace std;
int n;
vector<int> a;
vector<vector<int>> res;
void try_at(int times){
	if (times >= 1){
		for (int i = 0; i < times; i++){
			a[i] = a[i] + a[i+1];
		}
		a.pop_back();
		res.push_back(a);
		try_at(times-1);
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n;
		for (int i = 0; i < n; i++){
			int x;
			cin >> x;
			a.push_back(x);
		}
		res.push_back(a);
		try_at(n-1);
		for (int i = res.size() - 1; i >= 0; i--){
			cout << "[";
			for (int j = 0; j < res[i].size(); j++){
				cout << res[i][j] << (j == res[i].size() -1 ? "" : " ");
			}
			cout <<"] ";
		}
		cout << endl;
		a.clear();
		res.clear();
	}
}