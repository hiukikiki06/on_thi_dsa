#include<bits/stdc++.h>
using namespace std;
struct node{
	int data; // dữ  liệu của node
	node *l = NULL, *r = NULL; // 2 con trỏ trỏ tới cây con trái và cây con phải
	node (int data){ // 3. hàm khởi tạo
		this -> data = data;  // gán giá trị truyền cho thuộc tính node
	}	
};

int n;
int pre[1001] ; // mang luu preorder
map<int, int> indexof; // map luu chi so cua inorder
int cur_idx  ; // con tro cua mang inorder

node *build (int l, int r){
	if (l > r){
		return NULL;
	}
	node *root = new node(pre[cur_idx]);
	int m = indexof[pre[cur_idx]]; // tim vi tri cua con tro dang tro hien tai cua preorder toi inorder
	cur_idx ++;
	root ->l = build(l, m - 1);
	root ->r = build(m+1, r);
	return root;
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
		cin >> n;
		for(int i =0; i < n;i++){
			int e;
			cin >> e;
			indexof[e] = i;
		}
		for(int i = 0; i < n;i++){
			cin >> pre[i];
		}
		cur_idx = 0; // khoi tao con tro cua mang preorder = 0
		node *root = build(0, n-1);
		postorder(root);
		cout << endl;
		indexof.clear();
	}
}