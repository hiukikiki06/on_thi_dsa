#include<bits/stdc++.h>
using namespace std;
struct node{
	char c;
	node *l = NULL, *r = NULL;
	node (char c){
		this->c = c;
	}	
};

void in_order(node *root){ // LNR
	if (root != NULL){
		in_order(root->l);
		cout << root->c;
		in_order(root->r);		
	}
}
int main(){
	int t;
	cin >> t;
	while(t--){
		string s;
		cin >> s;
		stack<node*> st;
		for (char c : s){
			if (isalpha(c)){
				st.push(new node(c));
			}
			else {
				node *sign = new node(c);
				sign->r = st.top(); st.pop();
				sign->l = st.top(); st.pop();
				st.push(sign);
			}
		}
		in_order(st.top());
		cout << endl;
	}
}