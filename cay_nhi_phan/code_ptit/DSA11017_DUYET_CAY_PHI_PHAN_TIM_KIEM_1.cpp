//#include<bits/stdc++.h>
//using namespace std;
//struct node{
//	int key;
//	node *left;
//	node *right;
//};
////cau truc cua 1 cay
//typedef struct node *tree;
//
//// khoi tao cay rong
//
//void create_tree(tree &t){
//	t = NULL;
//}
//// khoi tao mot node
//
//node *create_node(int x){
//	node *data = new node; // khoi tao mot node moi
//	if (data == NULL){
//		return NULL;
//	}
//	data->key = x;
//	data->left = data->right = NULL;
//	return data;
//}
//// them node vao cay
//bool add_node(tree &t, int x){
//	// tim vi tri de them
//	if (t != NULL){
//		if (t->key == x){
//			return false;
//		}
//		if (t->key > x){
//			return add_node (t->left, x);
//		}
//		else return add_node (t->right, x);
//	}
//	// tim duoc Node de them
//	t = create_node(x);
//	return true;
//}
//void post_order(tree &t){ // LRN
//	if (t != NULL){
//		post_order(t->left);
//		post_order(t->right);
//		cout << t->key << " ";
//	}
//	
//} 
//int main(){
//	int t;
//	cin >> t;
//	while (t--){
//		int n;
//		cin >> n;
//		int a[n];
//		for (int i = 0; i < n; i++){
//			cin >> a[i];
//		}
//		tree s;
//		create_tree(s);
//		for (int i = 0; i < n; i++){
//			add_node(s,a[i]);
//		}
//		post_order(s);
//		cout << endl;
//	}
//}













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

void postorder(node *root){
	if (root != NULL){
		postorder(root->l);
		postorder(root->r);	
		cout << root->data << " ";	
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
		postorder(root);
		cout << endl;
	}
}