#include<bits/stdc++.h>
using namespace std;
int n, sum;
int a[30];
int cnt = 0;
int min_cnt = 999999;
void backtrack(int i, int cur_sum, int cnt){
	// neu da dem du to tien hoac tong hien tai lon hon 
	if (i == n || cur_sum > sum) return;
	// số tiền hiện tại lơn hơn kỉ lục
	if (cnt > min_cnt){
		return;
	}
	// nếu đã đủ tiền
	if (cur_sum == sum){
		min_cnt = cnt;
		return;
	}
	// chon a[i]
	if (a[i] + cur_sum <= sum){
		backtrack(i+1, a[i] + cur_sum, cnt + 1); // chon to tien tiep theo
	}
	// bo qua a[i]
	backtrack(i + 1, cur_sum, cnt);
}
int main(){
	cin >> n >> sum;
	for(int i = 0; i < n; i++){
		cin >> a[i];
	}
	sort(a, a + n, greater<int>());
	backtrack(0,0,0);
	if (min_cnt == 999999) cout << "-1" << endl;
	else cout << min_cnt << endl;
}