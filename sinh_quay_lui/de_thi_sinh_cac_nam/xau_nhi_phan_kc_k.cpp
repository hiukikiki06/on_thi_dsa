#include<bits/stdc++.h>
using namespace std;
int n,k;
string path;
int cnt;
void try_at(int idx){
	if(idx == n){
		if (cnt % k == 0) cout << path<< endl;
		cnt ++;
		return;
	}
	for (char i = '0'; i <= '1';i++){
		path.push_back(i);
		try_at(idx + 1);
		path.pop_back();
	}
}
int main(){
	cin >> n >> k;
	cnt = 0;
	try_at(0);
}