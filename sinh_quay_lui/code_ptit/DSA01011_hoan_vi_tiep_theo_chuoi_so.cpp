#include<bits/stdc++.h>
using namespace std;
string s;
int dem = 0;
int main(){
	int t;
	cin >> t;
	while(t--){
		int num;
		cin >> num;
		cin >> s;
		char c[s.size()];
		dem ++;
		for (int i = 0; i < s.size(); i++){
			c[i] = s[i];
		}
		cout << dem << " ";
		if (!next_permutation(c , c + s.size())) {
			cout << "BIGGEST"<< endl;
		}
		else{
			for(int i = 0; i < s.size(); i++){
				cout << c[i];
			}
			cout << endl;
			}
	}
}