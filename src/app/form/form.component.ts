import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent {
myForm: FormGroup;
constructor(){
  this.myForm = new FormGroup({
    name:new FormControl('', [Validators.required, Validators.minLength(3) ])
  });
}
onSubmit(){ 
  if (this.myForm.valid) {
    console.log(this.myForm.value);
    this.myForm.reset();
    
  }else{
    console.log('Form is invalid!');
  }
}
}
