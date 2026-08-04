import { AuthService } from './../services/auth.service';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {jwtDecode} from 'jwt-decode'
import { Decodedtoken } from '../decodedtoken';
import { Router } from '@angular/router';
@Component({
  selector: 'app-factorauth',
  imports: [ReactiveFormsModule],
  templateUrl: './factorauth.component.html',
  styleUrl: './factorauth.component.scss'
})
export class FactorauthComponent {


  _AuthService=inject(AuthService);
  _Router=inject(Router)

  email:any
  role:any
  data:any
  iserror:boolean=false


  OTP=new FormGroup({
    code: new FormControl(null,[Validators.required]),
    userEmail:new FormControl(null,[Validators.required])
  })


   ngOnInit(){
    this.email= localStorage.getItem('email')
     this.OTP.patchValue({
      userEmail: this.email
    });
   }



  getdata(form:any){
    if(form.valid){
      console.log(form);
      this._AuthService.OTP(form.value).subscribe({
        next:(res)=>{

          console.log(res);
          this.data=res.data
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
          if ( localStorage.getItem('role')=='Quality'){
            this._Router.navigate(['/quality'])
          }else if(localStorage.getItem('role')=='Sales'){
            this._Router.navigate(['/sales'])
          }else{
              this.iserror=true

          }
         


        },
        error:(err)=>{
          console.log(err);
          this.iserror=true
          
        }
      })
      
    }
  }
}
