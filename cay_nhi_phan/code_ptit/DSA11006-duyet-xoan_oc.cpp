#include<bits/stdc++.h>
using namespace std;
struct node{
	int data;
	node *l = NULL, *r = NULL;
	node (int data){
		this ->data = data;
	}	
};
int par, chil;
char c;
void build (node *root){
	if (root == NULL){
		return;
	}
	if (root->data == par){
		if (c == 'L') root->l = new node (chil);
		else root -> r = new node (chil);
	}
	else{
		build(root->l);
		build(root->r);
	}
}

void lev_order(node *root){
	queue<node *> q;
	q.push(root);
	int i = 0;
	while(q.size()){
		int sz = q.size();
		vector<int> tmp;
		while(sz --){
			node *f = q.front();
			q.pop();
			tmp.push_back(f->data);
			if (f->l != NULL) q.push(f->l);
			if (f->r != NULL) q.push(f->r);		
		}
		if (i%2 == 1){
			for (auto x : tmp){
				cout << x << " ";
			}
		}
		else {
			reverse(tmp.begin(), tmp.end());
			for (auto x : tmp){
				cout << x << " ";
			}
		}
		tmp.clear();
		i++;		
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
			if (root == NULL){
				root = new node (par);
			}
			build(root);
		}
		lev_order(root);
		cout << endl;
	}
}