#include<bits/stdc++.h>
using namespace std;
int n;
int check(int a[]){
	for (int i = 2; i <= n - 1; i++){
		if(a[i] == a[i-1] + 1 || a[i] == a[i-1] - 1 || a[i] == a[i+1] + 1 || a[i] == a[i+1] - 1){
			return 0;
		}
	}
	return 1;
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n;
		int a[n];
		for (int i = 1; i <= n; i++){
			a[i] = i;
		}
		while(next_permutation(a + 1, a + n + 1)){
			if (check(a)){
				for (int i = 1; i <= n; i++){
					cout << a[i];
				}
				cout << endl;
			}
		}	
	}
}