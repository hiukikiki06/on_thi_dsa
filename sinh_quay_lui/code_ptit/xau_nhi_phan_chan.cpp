#include <bits/stdc++.h>
using namespace std;
int n;
int s;
vector<int> path; 
void try_at(int idx){
    if (idx == n){
    	s = 0;
        for (int i = 0; i < path.size(); i++){
            s = s ^ path[i];
        }
        if (!s){
            for (int i =0; i < path.size(); i++){
            	cout << path[i] << " ";
            }
            cout << endl;   
        }
        return;
    }
    for (int j = 0; j <= 1; j++){
        path.push_back(j);
        try_at(idx + 1);
        path.pop_back();
    }
}
int main() 
{
    cin >> n;
    try_at(0);
}