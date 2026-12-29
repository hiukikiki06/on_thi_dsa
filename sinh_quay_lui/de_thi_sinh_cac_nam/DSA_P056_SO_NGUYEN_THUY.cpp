//#include<bits/stdc++.h>
//using namespace std;
//int n;
//vector<int> path;
//vector<vector<int>> tmp;
//void try_at(int idx){
//	if (idx >= 13 ) return; // vi de bai yeu cau sinh toi da 10 000 so nen de chi so index den tong tu 2^ 1 -> 2^13 la du
//  	for (int i = 4; i <= 5; i++){
//		path.push_back(i);
//		vector<int> res = path;
//		for (int j = path.size() -1 ; j >= 0; j--){
//			res.push_back(path[j]);
//		}
//		tmp.push_back(res);
//		try_at(idx+1);
//		path.pop_back();
//	}
//}
//
//bool cmp(const vector<int> &a, const vector<int> &b){
//	if (a.size() != b.size()){
//		return a.size() < b.size(); // sap xep theo so luong chu so tu nho den lon
//	}
//	return a < b; //sap xep tu be den lon
//}
//int main(){
//    int t;
//    cin >> t;
//    while(t--){
//		cin >> n;        
//		path.clear();
//		tmp.clear();
//		try_at(0);
//		sort(tmp.begin(), tmp.end(), cmp);
//		for (int i =0; i < n; i++){
//			for (int j = 0; j < tmp[i].size(); j++){
//				cout <<tmp[i][j];
//			}
//			cout <<" ";
//		}
//		cout << endl;
//    }
//}




#include<bits/stdc++.h>
using namespace std;
int n;
vector<string> path;
void compute(){
	queue<string> q;
	q.push("4");
	q.push("5");
	while(path.size() < 10000){
		string tmp = q.front();
		q.pop();
		string res = tmp;
		for(int j = tmp.size() -1 ; j >= 0; j--){
			res.push_back(tmp[j]);
		}
		path.push_back(res);
		q.push(tmp + "4");
		q.push(tmp + "5");
	}
}
int main(){
    int t;
    cin >> t;
    compute();
    while(t--){
 		cin >> n;
		for (int i =0 ; i < n; i++){
			cout << path[i] << " ";
		}       
		cout << endl;
    }
}