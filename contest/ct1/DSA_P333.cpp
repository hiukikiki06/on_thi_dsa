#include<bits/stdc++.h>
using namespace std;
#define ll long long
int n;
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
    if (root == NULL) return;
    if (root -> data == par){
        if (c == 'L') root -> l = new node (chil);
        else root -> r = new node (chil);
    }
    else {
        build (root -> l);
        build (root -> r);
    }
}

bool check(node *root){
    queue<node* > q;
    q.push(root);
    while(q.size()){
        int cnt = 0;
        bool found = 0;
        node *f = q.front();
        q.pop();
        if (f -> l != NULL){
            q.push(f->l);
            found = 1;
            cnt ++;
        } 
        if (f -> r != NULL){
            q.push(f->r);
            found = 1;
            cnt ++;
        } 
        if (found == 1 && cnt != 2){
            return 0;
        }
    }
    return 1;
}
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    while(t--){ 
        cin >> n;
        node* root = NULL;
        while(n--){
            cin >> par >> chil >> c;
            if (root == NULL) {
                root = new node (par);
            }
            build(root);
        }
        if (check(root)) cout << "YES\n";
        else  cout << "NO\n";
    }
}