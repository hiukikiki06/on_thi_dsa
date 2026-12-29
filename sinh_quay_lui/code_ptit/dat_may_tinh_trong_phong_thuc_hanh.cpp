#include<bits/stdc++.h>
using namespace std;
int n;
bool used[256] = {0};
string s;
void try_at(int idx){
	if (idx == 2*n){
		cout << s << endl;
		return;
	}
	for (int j = 0; j < n; j++){
		if (idx < n){
            if (!used['A' + j]){
                used['A' + j] = 1;
                s.push_back('A' + j);
                try_at(idx + 1);
                used['A' + j] = 0;
                s.pop_back();
            }
        }
        else {
            s.push_back(j + 1 + '0');
            try_at(idx + 1);
            s.pop_back();
        }
	}
}
int main(){
	cin >> n;
    s = "";
    try_at(0);
}