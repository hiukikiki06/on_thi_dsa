#include<bits/stdc++.h>
using namespace std;
int n,k;
vector<int> path;
bool is_fib[200005] = {0};
int cnt;
void calc(){
	int f0 = 0;
	int f1 = 1;
	is_fib[0] = 0;
	is_fib[1] = 1;
	while(1){
		int fn = f0 + f1;
		if (fn > 200000) break;
		is_fib[fn] = 1;
		f0 = f1;
		f1 = fn;
	}
}
void try_at(int idx){
	if (path.size() == k){
		if(is_fib[cnt] == 1){
			cout << cnt << ": ";
			for(auto x : path) cout << x << " ";
			cout << endl;
		}
		cnt ++;
		return;
	}
	for (int i = idx; i <= n;i++){
		path.push_back(i);
		try_at(i + 1);
		path.pop_back();
	}
}
int main(){
	cin >> n >>k;
	calc();
	cnt = 1;
	try_at(1);
}