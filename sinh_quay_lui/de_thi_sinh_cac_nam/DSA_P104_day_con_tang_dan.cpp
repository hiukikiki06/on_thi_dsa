//#include<bits/stdc++.h>
//using namespace std;
//int n;
//vector<int> path;
//vector<string> res;
//int a[1000];
//bool check(vector<int> tmp){
//    for(int i = 1; i < tmp.size(); i++){
//        if(tmp[i] < tmp[i-1]){
//            return 0;
//        }
//    }
//    return 1;
//}
//void try_at(int idx){
//    for(int i = idx; i <= n; i++){
//        path.push_back(a[i]);
//        if(path.size() >= 3 && check(path)){
//        	string tmp = "";
//            for(int j = 1; j < path.size(); j++){
//            	tmp += to_string(path[j]);
//            	if (j < path.size() - 1) tmp += " ";
//			}
//			res.push_back(tmp);
//        }
//        try_at(i + 1);
//        path.pop_back();
//    }
//}
//int main(){
//    cin >> n;
//    for(int i = 1; i <= n;i++){
//        cin >> a[i];
//    }
//    path.push_back(0);
//    try_at(1);
//    sort(res.begin(), res.end());
//	for(auto x : res){
//		cout << x << endl;
//	}
//}





























#include<bits/stdc++.h>
using namespace std;
int n;
vector<int> path;
vector<string> res;
int a[1000];
void try_at(int idx){
    for(int i = idx; i <= n; i++){
    	if (a[i] > path.back()){ // Chỉ chọn tiếp nếu a[i] lớn hơn phần tử cuối cùng (tối ưu nhánh cận, bỏ được hàm check)
    		path.push_back(a[i]);
    		
        	if(path.size() >= 3){
	        	string tmp = "";
	            for(int j = 1; j < path.size(); j++){
	            	tmp += to_string(path[j]);
	            	if (j < path.size() - 1) tmp += " ";
				}
				res.push_back(tmp);
        	}
        try_at(i + 1);
        path.pop_back();	
		}
    }
}
int main(){
    cin >> n;
    for(int i = 1; i <= n;i++){
        cin >> a[i];
    }
    path.push_back(0);
    try_at(1);
    sort(res.begin(), res.end());
	for(auto x : res){
		cout << x << endl;
	}
}