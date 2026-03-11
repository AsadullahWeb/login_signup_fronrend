import { Injectable } from '@angular/core';
import {  HttpClient} from "@angular/common/http";
import { SignupComponent } from './signup/signup.component';
@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http :HttpClient) { }
  Delete(body : any){
    return this.http.delete("submittedData" , body)
  }

 getdata(){
  return this.http.get("https://jsonplaceholder.typicode.com/posts")
 }
post(body: any){
  return this.http.post("https://jsonplaceholder.typicode.com/posts" , body)
}
put(body:any){
  return this.http.put("https://jsonplaceholder.typicode.com/posts/1" ,body)
}
delete(body:any){
  return this.http.delete("https://jsonplaceholder.typicode.com/posts/1" , body)
}

SignupUser(body:any){
  return this.http.post('http://localhost:4500/signup', body)
}
DataUser(){
  return this.http.get('http://localhost:4500/data')
}

UpdatesignUser(user: any) {
  return this.http.put('http://localhost:4500/updatesign', user);
}


TasklistTask(body:any){
  return this.http.post('http://localhost:4500/tasklist' , body)
}
CreatetaskTask(body:any){
  return this.http.get('http://localhost:4500/createtask')
}
DeletesignUser(id:any){
  return this.http.delete('http://localhost:4500/deletesign/'+id)
}
} 
