#include <bits/stdc++.h>
using namespace std;
string s;
int n, k, ok;
void ktao()
{
    s = string(n, 'A');
}

void sinh()
{
    int i = n - 1;
    while (i >= 0 && s[i] == 'B')
    {
        s[i] = 'A';
        i--;
    }
    if (i < 0)
    {
        ok = 0;
    }
    else
    {
        s[i] = 'B';
    }
}
int check(string s, int k)
{
    int dem = 0, cnt = 0;
    for (int i = 0; i < n; i ++){
        if (s[i] == 'A'){
            cnt++;
        }
        else{
            if (cnt == k){
                dem++;
            }
            cnt = 0;
        }
    }
    if (dem == 1 || cnt == k){
        return 1;
    }
    return 0;
}

int main()
{
    cin >> n >> k;
    ok = 1;
    vector<string> res;
    ktao();
    while (ok)
    {
        if (check(s, k))
        {
            res.push_back(s);
        }
        sinh();
    }
    cout << res.size() << endl;
    for( int i = 0; i < res.size(); i++){
        cout << res[i] << endl;
    }
}