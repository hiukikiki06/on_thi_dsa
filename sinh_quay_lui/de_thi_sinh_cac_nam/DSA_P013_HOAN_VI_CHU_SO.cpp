#include<bits/stdc++.h>
using namespace std;
int main(){
    int t;
    cin >> t;
    while(t--){
        vector<int> num;
        int n;
        cin >> n;
        while(n > 0){
            num.push_back(n%10);
            n/=10;
        }
        sort(num.begin(), num.end());
        if (num[0] != 0) cout << num[0];
        for(int i = 1; i < num.size(); i++) {
            cout << num[i];
        }
        cout << endl;
        while(next_permutation(num.begin(), num.end())){
            if (num[0] != 0) cout << num[0];
            for(int i = 1; i < num.size(); i++) {
                cout << num[i];
            }
            cout<< endl;
        }       
    }
}