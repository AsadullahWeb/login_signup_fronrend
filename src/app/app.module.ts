import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';

import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { CreateTaskComponent } from './create-task/create-task.component';
import { ButtonComponent } from './button/button.component';
import { StoreComponent } from './store/store.component';
import { NavbarComponent } from './navbar/navbar.component';
import { HttpClientModule } from '@angular/common/http';
import { NewComponent } from './new/new.component';
import { FormComponent } from './form/form.component';
import { EditmodalComponent } from './editmodal/editmodal.component';



@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    SignupComponent,

    CreateTaskComponent,
    ButtonComponent,
    StoreComponent,
    NavbarComponent,
    NewComponent,
    FormComponent,
    EditmodalComponent,
    
  

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
