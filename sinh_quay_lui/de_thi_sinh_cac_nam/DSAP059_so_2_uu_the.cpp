#include<bits/stdc++.h>
using namespace std;
int n;
vector<string> ans;
void compute(){
	queue<string> q;
	q.push("1");
	q.push("2");
	
	while(ans.size() < 1000){
		string s = q.front();
		q.pop();
		
		int cnt2 = count(s.begin(), s.end(), '2');
		if (cnt2*2 > s.size()){
			ans.push_back(s);
		}
		q.push(s +"0");
		q.push(s +"1");
		q.push(s +"2");
	}
}
int main(){
	int t;
	cin >> t;
	compute();
	while(t--){
		cin >> n;
		for (int i = 0; i < n; i++){
			cout << ans[i] << " ";
		}
		cout << endl;
	}
}