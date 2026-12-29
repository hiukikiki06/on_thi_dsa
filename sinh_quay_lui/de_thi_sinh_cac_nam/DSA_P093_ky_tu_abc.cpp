#include<bits/stdc++.h>
using namespace std;
int n;
bool check_abc(string s){
    int ct_A = count(s.begin(), s.end(), 'A');
    int ct_B = count(s.begin(), s.end(), 'B');
    int ct_C = count(s.begin(), s.end(), 'C');
    if (ct_C >= ct_B && ct_B >= ct_A && ct_A >= 1 && ct_B >= 1 && ct_C >= 1) return 1;
    return 0;
}
void compute(){
    queue<string> q;
    q.push("A");
    q.push("B");
    q.push("C");
    while(q.front().size() <= n){
        string s = q.front();
        q.pop();
        if (check_abc(s)){
            cout << s << endl;
        }
        q.push(s + "A");
        q.push(s + "B");
        q.push(s + "C");
    }
}
int main(){
    cin >> n;
    compute();
}