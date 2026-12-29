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

node* build(int i){
    if (i >= n) return NULL;
    node *root = new node(a[i]);
    root -> l = build(2*i+1);
    root -> r = build(2*i+2);
    return root;
}

void in_order(node* root){
	if (root != NULL){
		in_order(root->l);
		cout << root -> data << " ";
		in_order(root->r);
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n;
		for (int i =0; i < n; i++){
			cin >> a[i];
		}
		node *root = build(0);
		in_order(root);
		cout << endl;
	}
}