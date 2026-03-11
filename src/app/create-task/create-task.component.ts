import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-create-task',
  templateUrl: './create-task.component.html',
  styleUrls: ['./create-task.component.css']
})
export class CreateTaskComponent implements OnInit {
  myForm: FormGroup;
  submittedData: any[] = [];

  constructor(private router: Router, private srv: ProductService) {
    this.myForm = new FormGroup({
      title: new FormControl('', [Validators.required, Validators.minLength(3)]),
      date: new FormControl('', [Validators.required, Validators.minLength(1)]),
      lastDate: new FormControl('', [Validators.required, Validators.minLength(2)]),
      time: new FormControl('', [Validators.required, Validators.minLength(2)]),
      description: new FormControl('', [Validators.required, Validators.minLength(1)]),
      label: new FormControl('', [Validators.required, Validators.minLength(2)])
    });
  }
  route(url : any){
    this.router.navigate([url])
  }

  ngOnInit() {
    this.submittedData = JSON.parse(localStorage.getItem('asa') || '[]');
  }

  onSubmit() {
    if (this.myForm.valid) {

      const data = this.myForm.value;
      this.srv.TasklistTask(data).subscribe((resp:any) =>{
        console.log(resp)
        this.srv.CreatetaskTask(data).subscribe((resp:any) =>{
          console.log(resp)
        })
      })
      this.srv.CreatetaskTask(data)
      // let existingData = JSON.parse(localStorage.getItem('asa') || '[]');
      // existingData.push(this.myForm.value);
      // localStorage.setItem('asa', JSON.stringify(existingData));
      // this.submittedData = existingData;
      // console.log('Form submitted:', this.myForm.value);
      this.myForm.reset();
    } else {
      console.log('Form is invalid!');
      this.router.navigate(['bba']);
    }
  }
}
