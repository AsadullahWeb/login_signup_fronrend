import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '../product.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  myForm: FormGroup;
  submittedData: any = [];  
  isUpdateMode: boolean = false;  // <--- yeh add karo

  constructor(private router: Router ,private srv: ProductService) {
    this.myForm = new FormGroup({
      name: new FormControl ('',[Validators.required, Validators.minLength(3) ]),
      email: new FormControl ('',[Validators.required, Validators.email]),
      pasword: new FormControl ('', [Validators.required, Validators.minLength(6)]),
      confrmpasword: new FormControl ('', [Validators.required, Validators.minLength(6)])
    });
  }
  ngOnInit() {
    this.submittedData = JSON.parse(localStorage.getItem('userlist') || '[]');
  }


  onSubmit() {
  if (this.myForm.valid) {
    const data = this.myForm.value;


    this.srv.SignupUser(data).subscribe((resp:any) =>{
      console.log(resp)
    })
    this.srv.DataUser().subscribe((resp:any) =>{
      console.log(resp)
    })
    this.myForm.reset();
    // Get existing users from localStorage
    // let existingUsers = JSON.parse(localStorage.getItem('users') || '[]');

    // Add new user
    this.submittedData.push({
      name: data.name,
      email: data.email,
      pasword: data.pasword // 👈 use 'pasword' here because that's your form control name
    });

    // Save updated user list
    localStorage.setItem('users', JSON.stringify(this.submittedData));

    console.log('Signup Success:', data);

    this.myForm.reset();
    this.router.navigate(['/login']);
  }
}


  // getUserlist(){
  //   if (this.myForm.valid){
  //     this.srv.DataUser().subscribe((resp: any)=>{
  //      console.log("Posted to API 2",resp);
  //   })
  //   }
  // }
  onUpdate() {  // <--- yeh add karo
    if (this.myForm.valid) {
      this.srv.UpdatesignUser(this.myForm.value).subscribe((resp: any) => {
        console.log('User updated:', resp);
        this.isUpdateMode = false;
        this.myForm.reset();
      });
    }
  }

   Router(url : any){
    this.router.navigate([url])
   }
}