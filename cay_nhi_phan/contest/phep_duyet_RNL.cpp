#include<bits/stdc++.h>
using namespace std;
#define ll long long
vector<string> tmp;
struct node{
    string data;
    node *l = NULL, *r = NULL;
    node (string data){
        this -> data = data;
    }
};
node* build(){
    if (tmp.empty() || tmp[0] == "N") return NULL;
    int i = 1;
    queue<node *> q;
    node *root = new node(tmp[0]);
    q.push(root);
    while(q.size() && i < tmp.size()){
        node *cur = q.front();
        q.pop();
        if (i < tmp.size() && tmp[i] != "N"){
            cur -> l = new node(tmp[i]);
            q.push(cur->l);
        }
        i++;
        if (i < tmp.size() && tmp[i] != "N"){
            cur -> r = new node(tmp[i]);
            q.push(cur->r);
        }
        i++;
    }
    return root;
}
void RNL(node *root){
	if (root == NULL) return;
    RNL(root->r);
    cout << root -> data << " ";
    RNL(root->l);
}
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin >> t;
    cin.ignore();
    while(t--){
    	tmp.clear();
        string s;
        string word;
        getline(cin , s);
        while(s.empty() && cin.good()){
            getline(cin, s);
        }
        stringstream ss (s);
        while(ss >> word){
            tmp.push_back(word);
        }
        node *root = build();
        RNL(root);
        cout << endl;
    }
}