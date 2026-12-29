#include<bits/stdc++.h>
using namespace std;
// cau truc cua node

struct node{
	int key;
	node *left;
	node *right; 
};

// cau truc cua cay
typedef struct node *tree;

// khoi tao cay rong
void creat_tree(tree &t){
	t = NULL;	
}

// khoi tao 1 node
node *create_node(int x){
	node *data = new node;
	if (data == NULL) return NULL; // xay ra qua trinh cap phat bo nho that bai, bo nho day r
	data->key = x;
	data->left = data->right = NULL;
	return data;
}
// them node vao cay
bool add_node(tree &t, int x){
	// tim vi tri de them 
	if (t != NULL){
		if (t->key == x) return false; // x da co trong cay
		if (t->key > x) return add_node( t->left, x); // them vao nhanh con ben trai
		else return add_node(t->right, x); // them vao nhanh con ben phai 
	}
	// tim duoc vi tri t de them 
	t = create_node(x);
	return true; 
}
// duyet truoc NLR
void NLR (tree t){
	if (t != NULL){
		cout << t->key << " ";  // node
		NLR (t->left); // left
		NLR (t->right); // right
	}	
}
// duyet giua lNR
void LNR (tree t){
	if (t != NULL){
		LNR (t->left); // left
		cout << t->key << " ";  // node
		LNR (t->right); // right
	}	
}
// duyet sau LRN
void LRN (tree t){
	if (t!= NULL){
		LRN (t->left); // left
		LRN (t->right); // right
		cout << t->key <<" "; // node
	}
}

// tim kiem phan tu trong cay

node *search (tree t, int x){
	node *p = t;
	while (p!=NULL){
		if (p->key == x) return p; // tim thay
		if (p->key > x){
			p = p->left;
		}
		else p = p->right;
	}
	return NULL ; // khong tim thay
}
int main(){
	tree s;
	// khoi tao cay rong
	creat_tree(s);
	int a[10];
	for (int i =0; i < 10; i++){
		cin >> a[i];
	}
	for (int i = 0; i < 10; i++){
		add_node(s, a[i]);
	}
	cout << "cay duyet truoc NLR: "; 
	NLR(s);
	cout << endl;
	cout << "cay duyet giua LNR: ";
	LNR(s); 
	cout << endl;
	cout << "cay duyet sau LRN: ";
	LRN(s);
	cout << endl;
	// tim kiem khoa x
	int x;
	cout << "nhap khoa x de xem co ton tai trong cay";
	cin >> x;
	if (search (s, x) == NULL){
		cout << "khong tim thay";
	}
	else cout << "tim thay";
	
	
}