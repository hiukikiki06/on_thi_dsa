#include<bits/stdc++.h>
using namespace std;
int n, k;
int a[45];
int cp[45];
bool ok;
void ktao(){
	for(int i = 1; i <= k; i++){
		cin >> a[i];
		cp[i] = a[i];
	}
}
void sinh(){
	int i = k;
	while(i >= 1 && a[i] == n-k+i){
		i--;
	}
	if ( i > 0 ){
		a[i] = a[i] + 1;
		for (int  j = i + 1; j <= k; j++){
			a[j] = a[j - 1] + 1;
		}
	}
	
}
int dem(int cnt){
	for(int i = 1; i <= k; i++){
		ok = 0;
		for (int j = 1; j <=k; j++){
			if (a[i] == cp[j]){
				ok = 1;
				break;
			}
		}
		if (!ok) cnt ++;
	}
	if (cnt == 0) return k;
	return cnt;
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n >> k;
		ok = 0;
		int cnt = 0;
		ktao();
		sinh();
		cout << dem(cnt) << endl;		
	}
}