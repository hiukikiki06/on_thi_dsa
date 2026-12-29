#include<bits/stdc++.h>
using namespace std;
bool check(int n, int a[]){
	for (int i = 1; i < n; i++){
		if (a[i] <= a[i-1]){
			return 0;
		}		
	}
	return 1;
}
int main(){
	int t;
	cin >> t;
	while(t--){
		int n;
		cin >> n;
		int a[n];
		for (int i =0 ;i < n; i++){
			cin >> a[i];
		}
		if (check(n,a)) cout << "1\n";
		else cout << "0\n";
		
	}
}