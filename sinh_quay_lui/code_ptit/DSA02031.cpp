#include<bits/stdc++.h>
using namespace std;
char c;
string path = "";
bool used[256] = {0};

bool check(string path){
	for (int i = 1; i <= path.size() - 2; i++){
		if(path[i] == 'A' || path[i] == 'E'){
			if (path[i-1] != 'A' && path[i+1] != 'A' && path[i-1] != 'E' && path[i+1] != 'E'){
				return 0;
			}
		}
	}
	return 1;
}

void try_at(int indx){
    if (path.size() == c - 64 && check(path)){
     	cout << path;
        cout << endl;
        return;
    }
    for (int j = 0; j < c - 64; j++){
        if (!used['A' + j]){
            used['A'+j] = 1;
            path.push_back('A' + j);
            try_at(j+1);
            path.pop_back();
            used['A'+j] = 0;
        }
    }
}

int main(){
    cin >> c;
    path ="";
    try_at(0);
}