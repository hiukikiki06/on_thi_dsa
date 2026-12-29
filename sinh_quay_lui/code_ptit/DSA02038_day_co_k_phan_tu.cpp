#include<bits/stdc++.h>
using namespace std;
int n,k;
int a[100];
vector<int> path;
void try_at(int idx){
	if (path.size() == k){
		for (auto x : path){
			cout << x << " ";
		}
		cout << endl;
	}
	for (int j = idx; j < n; j++){
		path.push_back(a[j]);
		try_at(j+1);
		path.pop_back();
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n >> k;
		for(int i = 0; i < n; i++){
			cin >> a[i];
		}
		sort(a, a + n);
		try_at(0);
	}
}