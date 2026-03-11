import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../product.service';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.css']
})
export class ButtonComponent implements OnInit {

  users: any[] = [];
  isModalOpen = false;
  editForm: FormGroup;

  constructor(private router: Router, private src: ProductService, private fb: FormBuilder) {
    this.editForm = this.fb.group({
      id: [''],
      name: [''],
      email: [''],
      pasword: [''],
      confrmpasword: ['']
    });
  }

  ngOnInit() {
    this.getUserlist();
  }

  getUserlist() {
    this.src.DataUser().subscribe((resp: any) => {
      this.users = resp;
    });
  }

  deleteUser(id: string) {
    this.src.DeletesignUser(id).subscribe(() => {
      this.getUserlist();
    });
  }

  openEditModel(id: string) {
    const user = this.users.find(u => u._id === id);  // ✅ Use correct _id
    if (user) {
      console.log('Editing user:', user);  // ✅ Debugging
      this.editForm.patchValue({
        id: user._id,
        name: user.name,
        email: user.email,
        pasword: user.pasword,
        confrmpasword: user.confrmpasword || ''  // Optional
      });
      this.isModalOpen = true;
    } else {
      console.error("User not found for ID:", id);
    }
  }

  closeModal() {
    this.isModalOpen = false;
    this.editForm.reset();
  }

  updateUser() {
    const updatedUser = this.editForm.value;
    this.src.UpdatesignUser(updatedUser).subscribe(() => {
      this.getUserlist();
      this.closeModal();
    });
  }
}
