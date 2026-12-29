#include<bits/stdc++.h>
using namespace std;
int n, s;
int a[10001];
int cnt;
void try_at(int idx, int cur_sum){
	for (int i = idx; i < n; i++){
		// Chỉ cắt tỉa (break) khi a[i] >= 0 (vì mảng đã sort tăng dần nên các số sau cũng >= 0)
        if (a[i] >= 0 && cur_sum + a[i] > s) {
            break;
        }
		if (cur_sum + a[i] == s) cnt++;
		try_at(i+1, cur_sum + a[i]);
	}
}
int main(){
 	cin >> n >> s;
 	for (int i = 0 ; i < n; i++){
 		cin >> a[i];
	}
	cnt = 0;
	sort (a, a + n);
	try_at(0,0);
	cout << cnt << endl;
}