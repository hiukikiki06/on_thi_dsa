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
	while(q.size()){
		int cnt = 0;
		node *f = q.front(); q.pop();
		if (f->l != NULL) {
			q.push(f->l);
			cnt ++;	
		}
		if (f->r != NULL) {
			q.push(f->r);
			cnt ++;
		}
		if (cnt == 1) return 0;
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
		if (level_order_check(root)) cout << "1\n";
		else cout << "0\n";
		
	}
}