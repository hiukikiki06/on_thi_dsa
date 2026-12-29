#include<bits/stdc++.h>
using namespace std;
int n,k;
int a[200];
int cnt;
vector<int> path;
void try_at(int idx){
	if (path.size() == k + 1){
		cnt++;
		return;
	}
	for (int j = idx; j <= n; j ++){
		if (a[j] > path[path.size() - 1]){
			path.push_back(a[j]);
			try_at(j + 1);
			path.pop_back();
		}
	}
}
int main(){
	cin >>  n >> k;
	for (int i = 1; i <= n; i++){
		cin >> a[i];
	}
	cnt = 0;
	path.clear();
	path.push_back(-9999999);
	try_at(1);
	cout << cnt;
}