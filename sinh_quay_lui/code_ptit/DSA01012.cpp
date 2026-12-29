#include <bits/stdc++.h>
using namespace std;
int n;

int main(){
    int t;
    cin >> t;
    while (t--){
        cin >> n;
        vector <string> ans;
        
        ans.push_back("0");
        ans.push_back("1");
        
        for (int i = 2; i <= n; i++){
            for(int j = ans.size() - 1; j >= 0; j--){
                ans.push_back("1"+ ans[j]);
                ans[j] = "0" + ans[j] ;
            }
        }
        for(int i = 0; i < ans.size() ; i++){
            cout << ans[i] << " ";
        }
        cout << endl;
    }
}