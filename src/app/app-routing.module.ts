import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SignupComponent } from './signup/signup.component';
import { LoginComponent } from './login/login.component';

import { CreateTaskComponent } from './create-task/create-task.component';
import { ButtonComponent } from './button/button.component';
import { StoreComponent } from './store/store.component';
import { NavbarComponent } from './navbar/navbar.component';
import { TestGuard } from './test.guard';
import { NewComponent } from './new/new.component';




const routes: Routes = [
  {path:'sign', component:SignupComponent},
  {path:'', component:LoginComponent},
  {path:'login', component:LoginComponent},
  {path:'', component:SignupComponent},
  {path:'home', component:NavbarComponent, canActivate: [TestGuard]},
  {path:'', component:LoginComponent},
  {path:'button', component:CreateTaskComponent, canActivate: [TestGuard]},
  {path:'', component:NavbarComponent},
  {path:'bba', component:StoreComponent, canActivate: [TestGuard]},
  {path:'', component:NavbarComponent},
  {path:'asa', component:ButtonComponent},
  {path:'', component:NavbarComponent},
  // {path:'service', component:NewComponent},
  // {path:'', component:NavbarComponent}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
