#include<bits/stdc++.h>
using namespace std;
int n;
string path;
bool used[256] ={0};
void try_at(int idx){
    if (path.size() == 2*n ){
        cout << path << endl;
        return;
    }
    if (idx < n){
	    for (char j = 'A'; j <= 'A' + n - 1; j++){
	        if (!used[j]){
	            used[j] = 1;
	            path.push_back(j);
	            try_at(idx+1);
	            path.pop_back();
	            used[j] = 0;
	        }
	    }    	
	}
    else {
        for (int i = 1; i <= n; i++){
	        path.push_back(i+'0');
	        try_at(idx+1);
	        path.pop_back();
        } 
    }
}
int main(){
    cin >> n;
    path = "";
    try_at(0);
}