import { Component ,inject} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from './../services/auth.service';
import { Router } from '@angular/router';
import { Decodedtoken } from '../decodedtoken';
import {jwtDecode} from 'jwt-decode'

@Component({
  selector: 'app-edituser',
  imports: [ReactiveFormsModule],
  templateUrl: './edituser.component.html',
  styleUrl: './edituser.component.scss'
})
export class EdituserComponent {
    fname=localStorage.getItem('Fname')
    lname=localStorage.getItem('Lname')


  USER=new FormGroup({
    firstName:new FormControl(this.fname,[Validators.required]),
    lastName:new FormControl(this.lname,[Validators.required]),
})


role=localStorage.getItem('role')

isdone:boolean=false
iserror:boolean=false
     



_AuthService=inject(AuthService);
  _Router=inject(Router)


getdata(form:any){
  if(form.valid){
    console.log(form);

    this._AuthService.edituser(form.value).subscribe({
      next:(res)=>
      {
        console.log(res.data);
     
         this.isdone=true
         setTimeout(()=>{
          this.isdone=false
         },3000)
        this._AuthService.getuserdata().subscribe({
          next:(res)=>{
            console.log(res);
             let fname=localStorage.setItem('Fname',res.data.firstName)
             let lname=localStorage.setItem('Lname',res.data.lastName)

            
          },
          error:(err)=>{
            console.log(err);
           
          }
        })
       
        
      },
      error:(err)=>
      {
        console.log(err);
        this.iserror=true
        setTimeout(()=>{
          this.iserror=false
        },3000)
        
      }
    })




    
  }else{
    console.log("errrrrror");
    
  }
}
}
