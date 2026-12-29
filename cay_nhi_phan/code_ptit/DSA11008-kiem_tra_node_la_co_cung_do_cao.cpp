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

void build (node * root){
	if (root == NULL) return;
	if (root->data == par){
		if (c == 'L') root->l = new node(chil);
		else root->r = new node(chil);
	}
	else {
		build(root->l);
		build(root->r);
	}
}
bool check_level_order(node *root){
	queue<node *> q;
	q.push(root);
	while(q.size()){
		int sz = q.size();
		bool found = 0;
		while(sz--){
			int cnt = 0;
			node *f = q.front();
			q.pop();
			if (f->l != NULL){
				cnt++;
				q.push(f->l);
				found = 1;
			}
			if (f->r != NULL){
				cnt++;
				q.push(f->r);
				found = 1;
			}
			if(found == 1 && cnt == 0){
				return 0;
			}
		}	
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
		if (check_level_order(root)) cout << "1\n";
		else cout << "0\n";		
	}
}