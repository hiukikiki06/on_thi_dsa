#include<bits/stdc++.h>
using namespace std;
struct node{
	int data;
	node *l = NULL, *r = NULL;
	node (int data){ // constructor
		this->data = data;
	}	
};

int lev[1001]; // mang luu lever_order
map<int,int> indexof; // map luu chi so cua cac phan tu trong inorder
int n;

node *build(int i, int l, int r){
	if (i > n || l > r){
		return NULL;
	}
	node *root = new node(lev[i]);
	int m = indexof[lev[i]];
	root -> l = build(2*i + 1, l, m -1);
	root -> r = build(2*i + 2, m + 1, r);
	return root;
}

void post_order(node * root){
	if (root != NULL){
		post_order(root -> l);
		post_order(root -> r);
		cout << root->data << " ";	
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n;
		for (int i = 0; i < n; i++){
			int e;
			cin >> e;
			indexof[e] = i;
		}	
		for (int i = 0; i < n; i++){
			cin >> lev[i];
		}	
		node *root;
		root = build(0,0,n-1);
		post_order(root);
		indexof.clear();
		cout << endl;	
	}
}