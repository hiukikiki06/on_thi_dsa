#include <iostream>
#include <string>

using namespace std;

char c;
int k;
string cur = "";

void Try(char startChar) {
    if ((int)cur.length() == k) {
        cout << cur << "\n";
        return;
    }
    
    for (char ch = startChar; ch <= c; ++ch) {
        cur.push_back(ch);
        Try(ch); 
        // quay lui bỏ cur[k-1]
        cur.pop_back();
    }
}

int main() {
    if (cin >> c >> k) {
        Try('A');
    }
    return 0;
}
