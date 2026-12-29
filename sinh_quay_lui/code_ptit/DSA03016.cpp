#include<bits/stdc++.h>
using namespace std;

int main(){
    int t;
    cin >> t;
    while(t--){
        int s,d;
        cin >> s >> d;
        int a[d];
        for(int i = 0; i < d; i++){
            a[i] = 0;
        }
        int sum = s;
        for(int i = d - 1; i >=0; i--){
            if(i==0){
                a[i] = sum;
                break;
            }
            a[i] = 9;
            if(sum - a[i] <= 0 ){
                a[i]--;
            }
            sum = sum - a[i];
        }
        for(int i = 0; i < d; i++){
            cout << a[i];
        }
        cout << endl;
    }

}