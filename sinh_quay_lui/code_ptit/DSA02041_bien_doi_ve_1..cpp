#include<bits/stdc++.h>
using namespace std;
int n;
int min_cnt = 99999;
void try_at(int times){
	if (n == 1){
		if (times < min_cnt){
			min_cnt = times;
		}
		return;
	}
	if (n % 2 == 0){
		n = n / 2;
		try_at(times + 1);
		n = n * 2;
	}
	if (n % 3 == 0){
		n =  n / 3;
		try_at(times + 1);
		n = n * 3;
	}
	n = n - 1;
	try_at(times + 1);
	n = n + 1;
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n;
		min_cnt = 99999;
		try_at(1);
		cout << min_cnt - 1<< endl;
	}
}