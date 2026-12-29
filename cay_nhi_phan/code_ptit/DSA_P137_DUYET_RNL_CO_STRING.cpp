#include<bits/stdc++.h>
using namespace std;
vector<string> tmp;
struct node{
    string data;
    node *l = NULL, *r = NULL;
    node (string data){
        this -> data = data;
    }
};

node *build(){
    if (tmp.empty() || tmp[0] == "N"){
        return NULL;
    }
    queue<node *> q;
    node *root = new node(tmp[0]);
    q.push(root);
    int i = 1;
    while(q.size() && i < tmp.size()){
        node *curr = q.front();
        q.pop();
        if (i < tmp.size() && tmp[i] != "N"){
            curr-> l = new node(tmp[i]);
            q.push(curr->l);
        }
        i++;
        if (i < tmp.size() && tmp[i] != "N"){
            curr-> r = new node(tmp[i]);
            q.push(curr->r);
        }
        i++;
    }
    return root;
}
void RNL(node *root){
    if (root == NULL) return;
    RNL(root -> r);
    cout << root -> data << " ";
    RNL (root -> l);
}
int main(){
    int t;
    cin >> t;
    cin.ignore();
    while(t--){
        string s;
        getline(cin, s);
        while(s.empty() && cin.good()) getline(cin, s);
        stringstream ss (s);
        string word;
        tmp.clear();
        while(ss >> word){
            tmp.push_back(word);        
        }
        node *root = build();
        RNL(root);
        cout << endl;
    }
}