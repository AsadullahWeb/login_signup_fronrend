import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TestGuard implements CanActivate {
  constructor(private router : Router){}
  canActivate(): boolean {  
    const isLoggedIn:any = localStorage.getItem('isLoggedIn') === 'true';
    console.log(isLoggedIn)
    if (isLoggedIn) {
    
    return true; 
  } else{
    this.router.navigate(['/login']);
    return false; 
  }
  }
  
}
