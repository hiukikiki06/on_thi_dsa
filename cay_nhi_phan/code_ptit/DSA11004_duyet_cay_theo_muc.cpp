#include<bits/stdc++.h>
using namespace std;
struct node{
	int data;
	node *l = NULL, *r = NULL;
	node (int data){
		this->data = data;
	}
};

int par, chil;
char c;

void build(node *root){
	if (root == NULL) return;
	if (root -> data == par){
		if (c == 'L') root->l = new node(chil);
		else root->r = new node(chil);
	}
	else {
		build(root -> l);
		build(root -> r);
	}
}
void level_order(node *root){
	queue<node*> q;
	q.push(root);
	while(q.size()){
		cout << q.size();
		cout<< endl;
		node *f = q.front(); q.pop();
		cout << f->data << " ";
		if (f->l != NULL) q.push(f->l);
		if (f->r != NULL) q.push(f->r); 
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
			build (root);
		}
		level_order(root);
		cout << endl;
	}
}