#include<bits/stdc++.h>
using namespace std;
int n,k,sum;
vector<int> a;
int cnt = 0;
void try_at(int idx, int cur_sum){
	if (a.size() == k && cur_sum == sum){
		cnt++;
		return;
	}
	for (int j = idx; j <= n; j++){
		if(cur_sum + j > sum){
			break;
		}
		a.push_back(j);
		try_at(j + 1, cur_sum + j);
		a.pop_back();
	}
}
int main(){
	while(1){
		cin >> n >> k >> sum;
		if (!n && !k && !sum) break;
		a.clear();
		cnt = 0;
		try_at(1,0);
		cout << cnt << endl;
	}
	
}