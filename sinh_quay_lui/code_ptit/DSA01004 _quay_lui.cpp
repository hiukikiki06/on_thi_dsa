#include<bits/stdc++.h>
using namespace std;
int n,k;
vector <int> a;
void try_at(int idx){
	if (a.size() == k){
		for(auto x : a){
			cout << x ;
		}
		cout << " ";
		return;
	}
	
	for (int j = idx; j <= n; j++){
		a.push_back(j);
		try_at(j+1);
		a.pop_back();
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n >> k;
		try_at(1);
		cout << endl;	
	}
}