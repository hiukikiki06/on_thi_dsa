#include<bits/stdc++.h>
using namespace std;
int main(){
    int t;
    cin >> t;
    while(t--){
        string s;
        cin >> s;
        stack<int> st;
        int sua = 0;
        for(int i = 0; i < s.size();i++){
            if (s[i] == '('){
                st.push(s[i]);
            }
            else{
                if (s[i] == ')'){
                    if (st.empty()) {
                        st.push('(');
                        sua++;
                    }
                    else st.pop(); 
                }
            }
        }
        sua += st.size() / 2;
        cout << sua << endl;       
    }
}