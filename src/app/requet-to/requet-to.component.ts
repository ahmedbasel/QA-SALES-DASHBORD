import { Component ,inject} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { AppiontmetService } from '../services/appiontmet.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-requet-to',
  imports: [ReactiveFormsModule],
  templateUrl: './requet-to.component.html',
  styleUrl: './requet-to.component.scss'
})
export class RequetToComponent {
  _AppiontmetService=inject(AppiontmetService)
  _R=inject(Router)
   selectedFile!: File;
   selectedFile2!: File;
   isSumbit:boolean=false
   isdone:boolean=false
   isloading:boolean=false
    iserror:boolean=false
    showSuccess: boolean = false;
    req=new FormGroup({
    committeeName: new FormControl(null,[Validators.required]),
    numberOfAttendance: new FormControl(null),
    workOrder : new FormControl(null,[Validators.required]),
    packingListUploadId:new FormControl(null),
    approvedITPUploadId:new FormControl(null),

  })

 
    onFileChange(event: any) {
    this.selectedFile = event.target.files[0];
  }

   onFileChange2(event: any) {
    this.selectedFile2 = event.target.files[0];
  }



  submit() {
    
    this.isloading=true
    let mydata = new FormData();

    mydata.append('committeeName', this.req.value.committeeName!);
    mydata.append('numberOfAttendance', this.req.value.numberOfAttendance!);
    mydata.append('workOrder', this.req.value.workOrder!);
    mydata.append('packingListFile', this.selectedFile);
    mydata.append('approvedITPFile',this.selectedFile2)

    this._AppiontmetService.createnewappionment(mydata).subscribe({
      next: (res) => {
        console.log(res);
        
       this.isdone=true
       this.iserror=false
       this.isloading=false
    
 
    this._R.navigate(['sales/status'])

      },
      error: (err) => {
        console.log(err);
       this.isdone=false
       this.iserror=true
        this.isloading=false
      }
    });

  }
  
  


}