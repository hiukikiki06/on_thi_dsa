//#include<bits/stdc++.h>
//using namespace std;
//int n;
//vector<int> path;
//vector<vector<int>> tmp;
//void try_at(int idx){
//	if (idx >= n/2){
//		return;
//	}
//	for (int i = 0; i <= 1; i++){
//		path.push_back(i);
//		vector<int> res = path;
//		for(int j =path.size() - 1 ; j >= 0;j--){
//			res.push_back(path[j]);
//		}
//		tmp.push_back(res);
//		try_at(idx + 1);
//		path.pop_back();
//	}
//}
//bool cmp(const vector<int> &a ,const vector<int> &b){
//	if (a.size() != b.size()){
//		return a.size() < b.size();
//	}
//	return a < b;
//}
//int main(){
//    int t;
//    cin >> t;
//    while(t--){
//		cin >> n;
//		tmp.clear();
//		path.clear();
//		try_at(0);
//		sort(tmp.begin(), tmp.end(), cmp);
//		for (int i =0; i < tmp.size(); i++){
//			for (int j =0 ; j < tmp[i].size(); j ++){
//				cout << tmp[i][j];
//			}
//			cout << " ";
//		}    
//		cout << endl;
//    }
//}

#include<bits/stdc++.h>
using namespace std;
int n;
void compute(){
	queue<string> q;
	q.push("0");
	q.push("1");
	while(q.front().size() <= n / 2){
		string tmp = q.front();
		string res = tmp;
		for(int j = tmp.size() - 1; j >= 0; j--){
			res.push_back(tmp[j]);
		}
		cout << res << " ";
		q.pop();
		q.push(tmp + "0");
		q.push(tmp + "1");
	}
}
int main(){
    int t;
    cin >> t;
    while(t--){
        cin >> n;
        compute();
        cout << endl;
    }
}