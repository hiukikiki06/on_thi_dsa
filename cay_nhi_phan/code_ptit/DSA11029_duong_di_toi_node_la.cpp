#include<bits/stdc++.h>
using namespace std;
struct node{
	int data;
	node *l = NULL, *r = NULL;
	node (int data){
		this ->data = data;
	}
};
int n;
int par, chil;
void build(node *root){
	if (root == NULL){
		return;
	}
	if (root->data == par){
		node *f = root->l;
		int x = f->data;
		if (x != 0) root->l = new node (chil);
		else root->r = new node (chil); 
	}
	else {
		build(root->l);
		build(root->r);
	}
}

void post_order(node *root){
	post_order(root->l);
	post_order(root->r);
	cout << root->data << " ";
}
int main(){
	int t;
	cin >> t;
	while(t--){
		cin >> n;
		n--;
		node *root = NULL;
		while(n--){
			cin >> par >> chil;
			if (root == NULL){
				root = new node(par);
			}
			build(root);
		}
		post_order(root);
		cout << endl;
	}
}