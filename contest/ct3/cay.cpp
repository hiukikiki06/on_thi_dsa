#include<bits/stdc++.h>
using namespace std;
#define ll long long
struct node{
    int data;
    node *l = NULL, *r = NULL;
    node (int data){
        this -> data = data;
    }
};

void build(node *&root , int x){
    if (root == NULL){
        root  = new node (x);
    }
    else {
        if (root -> data > x) build(root -> l, x);
        else build(root -> r, x);
    }
}

void pre_order(node *root){
    if (root == NULL) return;
    cout << root -> data <<" ";
    pre_order(root -> l);
    pre_order(root -> r);
}
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    while(t--){
        int n;
        cin >> n;
        node *root = NULL;
        while(n--){
            int x;
            cin >> x ;
            build(root , x);
        }
        pre_order(root);
        cout << endl;
    }
}   