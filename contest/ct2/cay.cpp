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

void build(node *& root, int x){
    if (root == NULL) {
        root = new node (x);
    }
    else {
        if (root -> data > x) build(root -> l, x);
        else build(root -> r, x); 
    }  
}

void level_order(node *root){
    queue<node *> q;
    q.push(root);
    int cnt = 1;
    while(q.size()){
        int sz = q.size();
        cout << "Level " << cnt << ": ";
        while(sz --){
            node *cur = q.front();
            cout << cur -> data << " ";
            q.pop();
            if (cur -> l != NULL) {
                q.push(cur->l);
            }
            if (cur -> r != NULL) {
                q.push(cur->r);
            }
        }
        cnt ++;
        cout<< endl;
    }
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
            cin >> x;
            build(root, x);
        }
        level_order(root);
    }   
}