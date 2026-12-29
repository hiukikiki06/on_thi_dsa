#include<bits/stdc++.h>
using namespace std;
int par, chil;
char c;

struct node{
    int data;
    node *l = NULL, *r = NULL;
    node (int data){
        this -> data = data;
    }
};
void build(node *root){
    if (root == NULL){
        return;
    }
    if (root->data == par){
        if (c == 'L') root -> l = new node (chil);
        else root -> r = new node (chil);
    }
    else {
        build(root->l);
        build(root->r);
    }
}

void get_inorder(node *root, vector<int> &v){
    if (root == NULL) return;
    get_inorder(root->l, v);
    v.push_back(root->data);
    get_inorder(root->r, v);
}

void set_bst(node *root, vector<int> &v, int &idx){
    if(root == NULL) return;
    set_bst(root->l, v, idx);
    root -> data = v[idx++];
    set_bst(root->r, v, idx);
}
void post_order(node *root){
    if(root == NULL) return;
    post_order(root->l);
    post_order(root->r);
    cout << root->data << " ";
}
int main(){
    int t;
    cin >> t;
    while(t--){
        int n;
        cin >> n;
        node *root = NULL;
        vector<int> v;
        int idx = 0;
        while(n--){
            cin >> par >> chil >> c;
            if (root == NULL){
                root = new node (par);
            }
            build(root);
        }
        get_inorder(root, v);
        sort(v.begin(), v.end());
        set_bst(root, v, idx);
        post_order(root);
        cout << endl;
    }
}