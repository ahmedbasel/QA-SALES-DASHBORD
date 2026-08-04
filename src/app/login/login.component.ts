import { AuthService } from './../services/auth.service';
import { Component, inject } from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {jwtDecode} from 'jwt-decode'
import { Decodedtoken } from '../decodedtoken';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {


  _AuthService=inject(AuthService)
  _Router=inject(Router)

  data:any
  role:any

  isloading:boolean=false;
  isErrorlog:boolean=false
  errorr:any
  login= new FormGroup({
    emailOrUserName:new FormControl(null,[Validators.required,  Validators.email]),
    password:new FormControl(null,[Validators.required])

  })


 getdata(form:any){
  if(form.valid){
    this.isloading=true
    console.log(form);
    this._AuthService.login(form.value).subscribe({
      next:(res)=>
      {
        console.log(res);
        this.data=res.data

        console.log(this.data);
        this.isloading=false
       



        if(res.data.require2FA==true){
          console.log("YOU NEED TO CHECK YOUR EMAIL");
          localStorage.setItem('email',this.data.email)
          this._Router.navigate(['/2factor'])
          
        }else{
          console.log("Done");
          localStorage.setItem('token',this.data.token.value)
          localStorage.setItem('refersh',this.data.refreshToken.value)
          localStorage.setItem('expiresOn',this.data.token.expiresOn)
          localStorage.setItem('REFexpiresOn',this.data.refreshToken.expiresOn)
          localStorage.setItem('Fname',this.data.firstName)
          localStorage.setItem('Lname',this.data.lastName)

         


          let decodedtoken = jwtDecode<Decodedtoken>(this.data.token.value);

          console.log(decodedtoken);
          this.role = decodedtoken.role;
          console.log(this.role);
          localStorage.setItem('role',this.role) 
          localStorage.setItem('given_name',decodedtoken.given_name)



          if ( localStorage.getItem('role')=='Quality'){
            this._Router.navigate(['/quality'])
          }else if(localStorage.getItem('role')=='Sales'){
            this._Router.navigate(['/sales'])
          }

         
          
         

          

          

        
          
        }

      

       
        
      },
      error:(err)=>
      {
        console.log('Login error:', err);
        this.errorr=err.error
        console.log(this.errorr);
        
        
        this.isloading = false;
        this.isErrorlog = true; 

        
      }
    })

    
  }else{
    console.log('eeeeerrrrroorrr');
    
  }
  }

  
}
