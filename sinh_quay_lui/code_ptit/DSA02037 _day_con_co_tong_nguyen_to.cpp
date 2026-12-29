#include<bits/stdc++.h>
using namespace std;
int n;
vector<int> path;
bool check(int sum){
	if (sum < 2){
		return 0;
	}
	for (int i = 2; i <= sqrt(sum); i++){
		if(sum % i == 0){
			return 0;
		}
	}
	return 1;
}
void try_at(int a[], int idx, int cur_sum){
	if (check(cur_sum)){
			for(int i = 1; i < path.size(); i++){
				cout << path[i] << " ";
			}
		cout << endl;
	}
	
	for (int j = 1; j  <= n ; j++){
		if (a[j] <path[path.size() - 1]){	
			path.push_back(a[j]);
			try_at(a, idx + 1, cur_sum + a[j]);
			path.pop_back();
		}
		
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n;
		int a[n+1];
		for (int i = 1; i <= n; i++){
			cin >> a[i];
		}
		sort(a + 1, a + n + 1);
		path.clear();
		path.push_back(200);
		try_at(a,1 ,0);
	}
}