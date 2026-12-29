#include<bits/stdc++.h>
using namespace std;
int n;
int a[20];
void try_at(int times){
	if (times >= 1){
		cout << "[";
		for (int i = 0; i < times ; i++){
		a[i] = a[i] + a[i+1];
		cout << a[i] << (i == times - 1 ? "" : " ");
		}
		cout << "]";
		cout << endl;
		try_at(times - 1);
	}	
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n;
		for (int i = 0; i < n; i++){
			cin >> a[i];
		}
		cout << "[";
		for (int i = 0; i < n; i++){
			cout << a[i] << (i == n - 1 ? "" : " ");
		}
		cout << "]";
		cout << endl;
		try_at(n-1);
	}
}