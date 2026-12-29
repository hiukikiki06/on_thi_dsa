#include<bits/stdc++.h>
using namespace std;
int n,k;
int sum =0;
int cnt =0;
void try_at(int a[], int idx, int cur_sum){
	if (cur_sum == sum){
		cnt++;
		return;
	}
 	for (int j = idx; j < n; j++){
 		try_at(a, j + 1, cur_sum + a[j]);	
	}
}
int main(){
	cin >> n >> k;
	int a[n];
	sum = 0;
	cnt = 0;
	for (auto &x : a){
		cin >> x;
		sum += x;
	}
	if (sum % k != 0){
		cout << 0;
	}
	else {
		sum /= k;
		cnt = 0;
		try_at(a,0,0);
		cout << cnt ;
	}		
} 