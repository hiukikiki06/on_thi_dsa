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
void build (node * root){
	if (root == NULL) return;
	if (root->data == par){
		if (c == 'L') root -> l = new node(chil);
		else root -> r = new node(chil);
	}
	else {
		build (root->l);
		build (root->r);		
	}
}
bool level_order_check(node *root){
	queue<node *> q;
	q.push(root);
	int expected = 1;  
	while(q.size()){
		if (expected != q.size()) return 0;
		int sz = q.size();
		while(sz--){
			node *f = q.front(); q.pop();
			if (f->l != NULL) q.push(f->l);
			if (f->r != NULL) q.push(f->r);
		}
		expected *= 2;
	}
	return 1; 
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
		if (level_order_check(root)) cout << "Yes\n";
		else cout << "No\n";
		
	}
}