import { SignalRService } from './../services/SignalR.service';
import { Router } from '@angular/router';
import { error, log } from 'console';
import { AppiontmetService } from './../services/appiontmet.service';
import { Component, inject, effect } from '@angular/core';import { NgModel } from '@angular/forms';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-appointment',
  imports: [FormsModule],
  templateUrl: './appointment.component.html',
  styleUrl: './appointment.component.scss'
})
export class AppointmentComponent {
appointments:any[]=[]
pageNumber: number=1 ;
pageSize: number = 5;
totalCount: number = 0;
statuss: any = 'ALL';
searchText: string = '';
iserror:boolean=false

_AppiontmetService=inject(AppiontmetService)
_R=inject(Router)
_SignalR = inject(SignalRService);

constructor() {

  effect(() => {

    console.log("Effect Running");

    const change = this._SignalR.appointmentChanged();

    console.log("Current Value", change);

    if (change) {

      console.log("SignalR Update Received");

      this.loadAppointments(this.pageNumber);

    }

  });

}
ngOnInit() {

  this.loadAppointments(this.pageNumber);


 


}

loadAppointments(page: number) {
     this.pageNumber = page;

  

  this._AppiontmetService.getAppointments(
    page,
    this.pageSize,
    this.statuss,
    this.searchText
  ).subscribe({
    next:(res)=>{
    this.appointments = res.data.dataResults;
    this.totalCount = res.data.totalCount;
    this.iserror=false

    console.log(res);
    console.log(this.appointments);
    
  },
    error:(err)=>{
      console.log(err);
          if (err.status === 404) {
        this.appointments = [];
        this.iserror = true;
      }
    }
  }) 

   
 
}
previousPage() {
  if (this.pageNumber > 1) {
    this.loadAppointments(this.pageNumber - 1);
  }
}

nextPage() {

  if (this.pageNumber < this.totalPages) {
    this.loadAppointments(this.pageNumber + 1);
  }
}

get totalPages(): number {
  return Math.ceil(this.totalCount / this.pageSize);
}


goToSendAppointment(id: number) {
  this._R.navigate(['/quality/send-appointment', id]);
}

editAppointment(id:string){


this._SignalR.requestLock(id).then(res=>{

console.log(res);

});


}

finishAppointment(id:string){


this._SignalR.releaseLock(id);


}

Downloadlist(id:any){

  this._AppiontmetService.Packinglist(id).subscribe({
    next:(res: Blob)=>
      {

    console.log(res);
    const url = window.URL.createObjectURL(res);
    const a = document.createElement('a');
    a.href = url;
    a.download = `packing-list-.pdf`; 
    a.click();

    window.URL.revokeObjectURL(url);
      },
    error:(err)=>{
      console.log(err);
      
    }
  })
}


}
