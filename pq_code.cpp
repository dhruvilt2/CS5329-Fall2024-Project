#include<bits/stdc++.h>
using namespace std;

int main(){
    
priority_queue<pair<int,pair<int,int>>,vector<pair<int,pair<int,int>>>,greater<pair<int,pair<int,int>>>> pq;
    
    vector<pair<int,pair<int,int>>> v;

    v.push_back({3,{1,5}});
    v.push_back({3,{1,4}});
    v.push_back({3,{2,7}});
    v.push_back({2,{8,5}});
    v.push_back({1,{6,5}});
    
    //PQ element at the moment
    cout<<"Priority queue element at the moment of adding new element:"<<endl;
    for(int i=0;i<=4;i++){
       pq.push(v[i]);
       pair<int,pair<int,int>> e=pq.top(); 
       cout<<e.first<<e.second.first<<e.second.second<<endl;
    }
    
    //PQ elements in order
    cout<<"Priority queue elements in order:"<<endl;
    while(!pq.empty()){
        pair<int,pair<int,int>> e=pq.top(); 
       cout<<e.first<<e.second.first<<e.second.second<<endl;
        pq.pop();
    }
    
    return 0;
    
}
