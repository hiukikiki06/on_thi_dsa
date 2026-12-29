#include<bits/stdc++.h>
using namespace std;
struct node{
	int data;
	node *l = NULL, *r = NULL;
	node (int data){
		this->data = data;
	}	
};

void build (node *&root, int x){
	if (root == NULL){
		root = new node(x);
	}
	else {
		if (root->data > x){
			build (root->l, x);
		}
		else {
			build (root->r, x);
		}
	}
}

void preorder(node *root){
	if (root != NULL){
		cout << root->data << " ";
		preorder(root->l);
		preorder(root->r);		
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
			int x;
			cin >> x;
			build(root, x);
		}
		preorder(root);
		cout << endl;
	}
}