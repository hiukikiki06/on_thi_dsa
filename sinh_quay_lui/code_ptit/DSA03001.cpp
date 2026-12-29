#include<bits/stdc++.h>
using namespace std;
int dem(int n){
    int sum = n;
    int cnt = 0;
    while(sum > 0){
        if (sum >= 1000){
            cnt += sum / 1000;
            sum = sum % 1000;
        }
        else if (sum >= 500){
            cnt += sum / 500;
            sum = sum % 500;
        }
        else if(sum >= 200){
            cnt += sum / 200;
            sum = sum % 200;
        }
        else if(sum >= 100){
            cnt += sum / 100;
            sum = sum % 100;
        }
        else if(sum >= 50){
            cnt += sum / 50;
            sum = sum % 50;
        }
        else if(sum >= 20){
            cnt += sum / 20;
            sum = sum % 20;
        }
        else if(sum >= 10){
            cnt += sum / 10;
            sum = sum % 10;
        }
        else if(sum >= 5){
            cnt += sum / 5;
            sum = sum % 5;
        }
        else if(sum >= 2){
            cnt += sum / 2;
            sum = sum % 2;
        }
        else if(sum >= 1){
            cnt += sum / 1;
            sum = sum % 1;
        }
    }
    return cnt;   
}
int main(){
    int t;
    cin >> t;
    while(t--){
        int n;
        cin >> n;
        cout << dem(n) << endl;
    }
}