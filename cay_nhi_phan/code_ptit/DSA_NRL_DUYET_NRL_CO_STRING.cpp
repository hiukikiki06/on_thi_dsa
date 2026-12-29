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

node* build (){
    if (tmp.empty() || tmp[0] == "N") return NULL;
    queue<node*> q;
    node *root = new node(tmp[0]);
    q.push(root);
    int i = 1;
    while(q.size() && i < tmp.size()){
        node* curr = q.front();
        q.pop();
        // gan not trai
        if (i < tmp.size() && tmp[i] != "N"){
            curr -> l = new node(tmp[i]);
            q.push(curr->l);
        }
        i++;
        // gan con phai
        if (i < tmp.size() && tmp[i] != "N"){
            curr -> r = new node(tmp[i]);
            q.push(curr->r);
        }
        i++;
    }
    return root;
}

void NRL(node *root){
    if (root == NULL) return; 
    cout << root -> data << " ";
    NRL(root->r);
    NRL(root->l);
}
int main(){
    int t;
    cin >> t;
    cin.ignore();
    while(t--){
        string s;
        getline(cin, s);
        while (s.empty() && cin.good()) getline(cin, s); // phong th co dong trong
        string word; 
        stringstream ss (s);
        tmp.clear();
        while(ss >> word){
            tmp.push_back(word);
        }
        node *root = build();
        NRL(root);
        cout << endl;
    }
}