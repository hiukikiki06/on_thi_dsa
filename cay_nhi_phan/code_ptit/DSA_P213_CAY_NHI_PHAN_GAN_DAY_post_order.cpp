#include<bits/stdc++.h>
using namespace std;
int a[10001];
int n;
struct node{
    int data;
    node *l = NULL, *r = NULL;
    node (int data){
        this->data = data;
    }
};
// xay cay theo level order
node* build(int i){
    if (i >= n) return NULL;
    node *root = new node(a[i]);
    root -> l = build(2*i+1);
    root -> r = build(2*i+2);
    return root;
}

void post_order(node *root){
    if (root != NULL){
        post_order(root->l);
        post_order(root->r);
        cout << root->data <<" ";
    }
}
int main(){
    int t;
    cin >> t;
    while(t--){
        cin >> n;
        for (int i =0; i < n;i ++){
            cin >> a[i];
        }
        node *root = build(0);
        post_order(root);
        cout << endl;
    }
}