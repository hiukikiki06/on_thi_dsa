//#include<bits/stdc++.h>
//using namespace std;
//int result(int x1, int x2, char sign){
//	if (sign == '+') return x1 + x2;
//	else if (sign == '-') return x1 - x2;
//	else if (sign == '*') return x1 * x2;
//	else return x1 / x2;
//}
//int main(){
//	int t;
//	cin >> t;
//	while(t--){
//		int n;
//		cin >> n;
//		vector<char> sign;
//		// nhap cac dau
//		int tmp = n / 2;
//		while(tmp--){
//			char c;
//			cin >> c;
//			sign.push_back(c);
//		}
//		// nhap cac so
//		int tmp2 = n - (n/2);
//		deque<int> num;
//		while(tmp2 --){
//			int x;
//			cin >> x;
//			num.push_back(x);
//		}
//		// tinh toan 
//		for (int i = n / 2 - 1; i >= 0; i--){
//			int x1 = num.back();
//			num.pop_back();
//			int x2 = num.back();
//			num.pop_back();
//			num.push_front(result(x2, x1, sign[i]));
//		}
//		cout << num.front() <<endl;
//		num.clear();	
//	}
//}



// cach 2=============================================
#include<bits/stdc++.h>
using namespace std;
string tree[1001];
int calc(int i){
	if (tree[i] == "+"){
		return calc (2*i+1) + calc (2*i+2);
	}
	else if (tree[i] == "-"){
		return calc (2*i+1) - calc (2*i+2);
	}
	else if (tree[i] == "*"){
		return calc (2*i+1) * calc (2*i+2);
	}
	else if (tree[i] == "/"){
		return calc (2*i+1) / calc (2*i+2);
	}
	else{
		return stoi(tree[i]);
	}
}

int main(){
	int t;
	cin >> t;
	while(t--){
		int n;
		cin >> n;
		for (int i = 0; i < n; i++){
			cin >> tree[i];
		}
		cout << calc(0) << "\n";
				
	}
}