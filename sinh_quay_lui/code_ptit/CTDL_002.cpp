#include<bits/stdc++.h>
using namespace std;
int n, sum;
int a[10];
vector <int> tmp;
int cnt = 0;
void try_at(int idx, int cur_sum){
	if (cur_sum == sum){
		for (int j = tmp.size() - 1 ; j >= 0; j--){
			cout << tmp[j] << " ";
		}
		cout << endl;
        cnt ++;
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
    cin >> n >> sum;
    for (int i =  0; i < n; i++){
        cin >> a[i];
    }
    sort(a, a + n, greater<int>());
    try_at(0,0);
    cout << cnt;
}