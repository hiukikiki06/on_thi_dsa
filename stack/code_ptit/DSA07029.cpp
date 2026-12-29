#include<bits/stdc++.h>
using namespace std;
int main(){
    int t;
    cin >> t;
    while(t--){
        string s;
        cin >> s;
        string sum = "";
        for (int i = s.size() - 1; i >= 0; i--){
            if (isalpha(s[i])){
                sum +=s[i];
            }
            if (s[i] > '0' && s[i] <= '9'){
                int num = s[i] - '0' - 1;
                string tmp = sum;
                while(num--){
                    sum += tmp;
                }
            }
        }
        for(int i = sum.size()-1; i >= 0; i--){
            cout <<sum[i];
        }     
        cout << endl;  
    }
}