#include<bits/stdc++.h>
using namespace std;
int n,k;
int a[25];
int dich;
int tick = 0;
vector<int> path;
bool used[1000] = {0}; 
void try_at(int idx, int cur_sum){
	if (cur_sum == dich){
		tick ++;
		for(auto x : path){
			cout << x << " ";
		}
		cout << endl;
		return;
	}
	
	for (int j = idx; j < n; j++){
		if (!used[a[j]]){
			used[a[j]] = 1;
			if (cur_sum + a[j] > dich){
				used[a[j]] = 0;
				continue;
			}
			path.push_back(a[j]);
			try_at(j+1, cur_sum + a[j]);
			used[a[j]] = 0;
			path.pop_back();
		}
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n >> k;
		int sum = 0;
		for (int i = 0; i < n; i++){
			cin >> a[i];
			sum += a[i];
		}
		sort(a, a + n);
		if (sum % k != 0){
			cout << "0" << endl;
		}
		else{
			dich = sum / k;
			tick = 0;
			try_at(0, 0);
			if (tick == k) cout << "1" << endl;
			else cout << "0" << endl;
		}
	}
}