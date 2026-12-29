#include<bits/stdc++.h>
using namespace std;
set<int> tmp;
struct node{
	int data;
	node *l = NULL, *r = NULL;
	node (int data){
		this -> data = data;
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
		else{
			build (root->r, x);
		}
	}
}
void print_follow_lev_order(node *root){
	queue<node*> q;
	q.push(root);
	while(q.size()){
		bool found = 0;
		node *f = q.front();
		q.pop();
		if (f->l != NULL) {
			q.push(f->l);
			found = 1;
		}
		if (f->r != NULL){
			q.push(f->r);
			found = 1;
		}
		if (found == 0){
			tmp.insert(f->data);
		}
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		int n;
		cin >> n;
		node *root = NULL;
		tmp.clear();
		while(n--){
			int e;
			cin >> e;
			build(root, e);
		}
		print_follow_lev_order(root);
		for(auto x : tmp){
			cout << x << " ";
		}
		cout << endl;
	}
}