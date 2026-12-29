#include<bits/stdc++.h>
using namespace std;
int cnt;
struct node{
	int data;
	node *l = NULL, *r = NULL;
	node (int data){
		this -> data = data;
	}	
};

void build (node *& root, int x){
	if (root == NULL){
		root = new node(x);
	}
	else{
		if (root -> data > x){
			build(root->l, x);
		}
		else{
			build(root->r, x);
		}
	}
}

void print_level_order(node *root){
	queue <node*> q;
	q.push(root);
	while(q.size()){
		bool found = 0;
		int sz = q.size();
		while(sz--){
			node *f = q.front();
			q.pop();
			if (f->l != NULL){
				found = 1;
				q.push(f->l);
			}
			if (f->r != NULL){
				found = 1;
				q.push(f->r);
			}		
		}
		if (found == 1){
			cnt ++;
		}
	}
	cout << cnt << endl;
}
int main(){
	int t;
	cin >> t;
	while(t--){
		int n;
		cin >> n;
		node *root = NULL;
		cnt = 0;
		while(n--){
			int e;
			cin >> e;
			build(root, e);
		}
		print_level_order(root);
	}
}