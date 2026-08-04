import { Router } from '@angular/router';
import { AppiontmetService } from './../services/appiontmet.service';
import { Component, inject ,effect} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SignalRService } from './../services/SignalR.service';

@Component({
  selector: 'app-status-sales',
  imports: [FormsModule],
  templateUrl: './status-sales.component.html',
  styleUrl: './status-sales.component.scss'
})
export class StatusSalesComponent {
  
  _AppiontmetService=inject(AppiontmetService);
  _SignalR = inject(SignalRService);
   _R=inject(Router)
  appointments:any[]=[]
  pageNumber: number=1 ;
  pageSize: number = 5;
  totalCount: number = 0;
  statuss: any = 'ALL';
  searchText: string = '';
  onlyAppointmentsOfThisSalesUser: boolean = true; 
  iserror:boolean=false
  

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

  this.loadAppointments(
    this.pageNumber,
    this.statuss
  );


 
}

  loadAppointments(page: number,status: string = this.statuss) {
    this.pageNumber = page;

  
  

    this._AppiontmetService.getAppointments(page, this.pageSize,this.statuss,this.searchText,this.onlyAppointmentsOfThisSalesUser)
      .subscribe({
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
    if (this.pageNumber > 1) this.loadAppointments(this.pageNumber - 1);
  }

   nextPage() {
    const totalPages = Math.ceil(this.totalCount / this.pageSize);
    if(this.pageNumber < totalPages) this.loadAppointments(this.pageNumber + 1);
  }

  get totalPages(): number {
    return Math.ceil(this.totalCount / this.pageSize);
  }


  goToAppointment(id: number) {
   
    
  
     this._R.navigate(['/sales/inbox', id]);

    
   
    
  
}




}
