#include<bits/stdc++.h>
using namespace std;
bool is_fib[3700005] = {0};
void calc(){
	int f0 = 0;
	int f1 = 1;
	is_fib[0] = 1;
	is_fib[1] = 1;
	while(true){
		int fn = f0 + f1;
		if (fn > 3700000) break;
			is_fib[fn] = 1;
		f0 = f1;
		f1 = fn;
	}
}
int main(){
	int n;
	cin >> n;
	calc();
	int a[n+1];
	int cnt = 1;
	cout << cnt << ": ";
	for (int i = 1; i<= n;i++){
		a[i] = i;
		cout << a[i] << " ";
	}
	cout << endl;
	cnt ++;
	while(next_permutation(a+1, a + n + 1)){
		if (is_fib[cnt]){
			cout << cnt << ": ";
			for (int i = 1; i<= n;i++){
				cout << a[i] << " ";
			}
			cout << endl;
		}
		cnt++;
	}
}