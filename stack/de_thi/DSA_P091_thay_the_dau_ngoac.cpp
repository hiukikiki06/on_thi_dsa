#include<bits/stdc++.h>
using namespace std;
#define ll long long
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    while(t--){
        string s;
        cin >> s;
        vector<string> tmp(s.size());
        stack<int> st;
        for(int i = 0; i < s.size(); i++){
            if (s[i] == '('){
                st.push(i);
            }
            else if (s[i] == ')'){
                if (st.empty()){
                    tmp[i] = "-1";
                }
                else {
                    tmp[i] = "1";
                    tmp[st.top()] = "0";
                    st.pop();
                }
            }
            else { // neu la chu 
                tmp[i] = string(1,s[i]);
            }   
        }
        while(!st.empty()){
            tmp[st.top()] = "-1";
            st.pop();
        }       
        for(auto x : tmp) {
            cout << x;
        }
        tmp.clear();
        cout << endl;
    }
}