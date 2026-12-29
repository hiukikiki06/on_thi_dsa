#include<bits/stdc++.h>
using namespace std;
int n, sum;
int a[25];
vector<int> path;
bool found = 0;
void try_at(int idx, int cur_sum){
	if (cur_sum == sum){
		cout << "[";
		for (int i = 0; i < path.size(); i++){
			cout << path[i] << (i == path.size() -1 ? "" : " ");
		}
		cout <<"]";
		found = 1;
		return;
	}
	for (int j = idx; j < n; j++){
		// mang da sap xep nen dung luon
		if (cur_sum + a[j] > sum ){
			break;
		}
		// nhanh can
		path.push_back(a[j]);
		try_at(j , cur_sum + a[j]);
		// quay lui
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
		path.clear();
		found = 0;
		try_at(0,0);
		if (!found) cout << "-1";
		cout << endl;
	}
}


