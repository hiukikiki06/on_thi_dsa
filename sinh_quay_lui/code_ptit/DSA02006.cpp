#include<bits/stdc++.h>
using namespace std;
int n, sum;
int a[10];
vector <int> tmp;
bool found = 0;
void try_at(int idx, int cur_sum){
	if (cur_sum == sum){
		cout << "[";
		for (int j = 0; j < tmp.size(); j++){
			cout << tmp[j] << ((j == tmp.size() -1) ? "" : " ");
		}
		cout << "] ";
		found = 1;
		return;
	}
	
	for (int i = idx; i < n; i++){
		// nhanh can
		if (cur_sum + a[i] > sum) {
			break;
		}
		tmp.push_back(a[i]);
		try_at(i+1, cur_sum + a[i]);
		tmp.pop_back(); // quay lui
	}
	
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n >> sum;
		for (int i =  0; i < n; i++){
			cin >> a[i];
		}
		found = 0;
		sort(a, a + n);
		try_at(0,0);
		if (found == 0) cout << "-1";
		cout << endl;
	}
	
}