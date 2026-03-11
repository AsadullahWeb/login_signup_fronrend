import { Component } from '@angular/core';
import { ProductService } from '../product.service';
@Component({
  selector: 'app-new',
  templateUrl: './new.component.html',
  styleUrls: ['./new.component.css']
})
export class NewComponent {
data : any=[];
students = {id:1, name:'asad', class:'web'}
constructor (private srv : ProductService){}
getdata(){
  this.srv.getdata().subscribe((resp:any)=>{
    console.log(resp);
    this.data=resp;
  })
}
post(){
  this.srv.post(this.students).subscribe(response=>{
  console.log('post succesful');
  },
  error=>{
    console.log('post error' , error)
  }
);
}
put(){
  this.srv.put(this.students).subscribe(responce =>{
   console.log('sucessful');
  },
  error=>{
    console.log('error' , error);
    
  }
);
}
Delete(){
  const id=1;
  this.srv.Delete(this.students).subscribe(responce =>{
console.log('post sucessful');

  },
  error=>{
    console.log('post error' , error);
    
  }
);
}
}
// 
