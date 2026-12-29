#include<bits/stdc++.h>
using namespace std;
vector<int> path;
int n;
int cnt;
void try_at(int idx){
	if (idx == n){
		cnt ++;
		if (cnt % 2 == 0){
			cout << cnt << ": ";
			for (auto x : path){
				cout << x;
			}
			cout << endl;
		}
		return;
	}
	for (int j = 0; j <= 2; j++){
		path.push_back(j);
		try_at(idx+1);
		path.pop_back();
	}
}
int main(){
	cin >> n;
	path.clear();
	cnt = 0;
	try_at(0);
}