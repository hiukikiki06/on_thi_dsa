#include<bits/stdc++.h>
using namespace std;
int l, r;
int cnt;
void build(){
	cin >> l >> r;
    queue<int> q;
    for(int i = 1 ; i <= 5; i++){
        q.push(i);
    }
    while(q.size()){
        int x = q.front();
        q.pop();
        if(x >= l && x <= r){	
        	cnt ++;
		}
		if (x > r) break;
        for(int i = 0; i <= 5; i++){
			bool fail = 0;
			int tmp = x;
			while(tmp > 0){
				if (tmp % 10 == i){
					fail = 1;
					break;
				}
				tmp = tmp /10;
			}
			if (fail == 0) q.push(x*10 + i);
        }
    }
}
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin>> t;
    while(t--){
    	cnt = 0;
        build();
        cout << cnt << endl;
    }
}