#include<bits/stdc++.h>
using namespace std;
struct node{
    int data;
    node *l = NULL, *r = NULL;
    node (int data){
        this -> data = data;
    }
};
int par, chil;
char c;

void build(node *root ){
    if (root == NULL) return;
    if (root -> data == par){
        if (c == 'L') root->l = new node(chil);
        else root->r = new node (chil);
    }
    else {
        build (root -> l);
        build (root -> r);
    }
}

void rv_lever_order(node *root){
    if (root == NULL) return;
    queue<node*> q;
    vector<int> tmp;
    q.push(root);
    while(q.size()){
        node *f = q.front();
        q.pop();
        tmp.push_back(f->data);
        if (f->r != NULL) q.push(f->r);
        if (f->l != NULL) q.push(f->l);
    }  
    for (int i = tmp.size() - 1 ; i >= 0; i--){
        cout << tmp[i] << " ";
    }
}
int main(){
    int t;
    cin >> t;
    while(t--){
        int n;
        cin >> n;
        node *root = NULL;
        while(n--){
            cin >> par >> chil >> c;
            if (root == NULL) root = new node(par);
            build(root);
        }
        rv_lever_order(root);
        cout << endl;
    }    
}