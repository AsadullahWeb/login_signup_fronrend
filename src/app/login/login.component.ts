import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  myForm: FormGroup;
  errorMessage: string = '';

  constructor(private router: Router) {
    this.myForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      pasword: new FormControl('', [Validators.required, Validators.minLength(6)])
    });
  }

  onSubmit() {
    if (this.myForm.valid) {
      let submittedData = JSON.parse(localStorage.getItem('users') || '[]');

      let userFound = submittedData.find((user: any) =>
        user.email === this.myForm.value.email &&
        user.pasword === this.myForm.value.pasword
      );

      if (userFound) {
        console.log('Login Successful test');
  localStorage.setItem('isLoggedIn', 'true')
        this.router.navigate(['/home']); 
      } else {
        this.errorMessage = 'Invalid Email or Password!';
      }
    } else {
      this.errorMessage = 'Please fill all fields correctly!';
    }
  }
  Router(url : any){
    this.router.navigate([url])
  }
}