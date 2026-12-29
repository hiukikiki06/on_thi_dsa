#include <bits/stdc++.h>
using namespace std;
int n;
int a[30];
int sum ;
int cnt = 0;
int min_cnt = 999999;
void Try(int i, int cur_sum, int cnt){
	// so tien hien tai lon hon ki luc tot nhat
	if (cnt > min_cnt) return;
	// neu da du tien thi cap nhat va dung lai
	if (cur_sum == sum){
		min_cnt = cnt;
		return;
	}
	// neu da xet het cac to tien 
	if (i == n || cur_sum > sum){
		return;
	}
	// chon to tien a[i]
	if (a[i] + cur_sum <= sum){
		Try(i+1, a[i] + cur_sum, cnt + 1); // xet to tien tiep theo
	}
	Try(i+1, cur_sum, cnt); // k chon to tien a[i]
}
int main(){
    int t;
    cin >> t;
    while(t--){
            cin >> n >> sum;
            for (int i = 0; i < n; i++){
                    cin >> a[i];
            }
            sort(a, a + n, greater<int>());
            Try(0, 0, 0);
			if (min_cnt == 999999) cout << "-1" << endl;
			else cout << min_cnt << endl;
			min_cnt = 999999;
	}
}