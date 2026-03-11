import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-store',
  templateUrl: './store.component.html',
  styleUrls: ['./store.component.css']
})
export class StoreComponent implements OnInit {
  asa: any[] = []; // Ensure 'asa' is an array
  submittedData: any[] = [];
  users: any[] = []; // This array doesn't seem to be used for displaying submitted data

  ngOnInit() {
    this.submittedData = JSON.parse(localStorage.getItem('asa') || '[]');
    console.log(this.submittedData);
    this.asa = [...this.submittedData]; // Create a copy to avoid direct modification
  }

  deleteUser(index: number) {
    this.submittedData.splice(index, 1); // Correctly remove from submittedData
    this.asa = [...this.submittedData]; // Update 'asa' to reflect the change
    localStorage.setItem('asa', JSON.stringify(this.asa)); // Use the correct key 'asa'
  }
}