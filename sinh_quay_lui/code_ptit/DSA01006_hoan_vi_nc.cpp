#include<bits/stdc++.h>
using namespace std;
int n;
vector<int> a;
bool used[15];
void try_at(int i){
	if (a.size() == n){
		for(auto x : a){
			cout << x;
		}
		cout << " ";
		return;
	}
	for (int j = n; j >= 1; j--){
		if (!used[j]){
			used[j] = 1;
			a.push_back(j);
			try_at(i-1);
			// quay lui
			a.pop_back();
			used[j] = 0;
		}
		
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n;
		try_at(3);
		cout << endl;	
	}
}