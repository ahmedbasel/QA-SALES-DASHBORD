import { AppiontmetService } from './../services/appiontmet.service';
import { Component, inject, effect } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SignalRService } from './../services/SignalR.service';

@Component({
  selector: 'app-sales-inbox',
  templateUrl: './sales-inbox.component.html',
  styleUrls: ['./sales-inbox.component.scss']
})
export class SalesInboxComponent {


  route = inject(ActivatedRoute);

  _AppiontmetService = inject(AppiontmetService);

  _SignalR = inject(SignalRService);


  Id: string = '';

  statusOpen: boolean = true;

  appion: any[] = [];

  statusaccepted:boolean = false;



  constructor(){


    effect(()=>{


      const change = this._SignalR.appointmentChanged();



      if(change){


        console.log(
          "Sales Inbox SignalR Update",
          change
        );



        
        if(change.relatedEntityId == this.Id){


          console.log(
            "Reload Sales Inbox"
          );


          this.loadAppointmentDates(this.Id);


        }



        this._SignalR.appointmentChanged.set(null);


      }



    });



  }





  ngOnInit() {


    this.Id = this.route.snapshot.paramMap.get('id')!;


    console.log(
      'Appointment ID:',
      this.Id
    );



    this.loadAppointmentDates(this.Id);


  }







  loadAppointmentDates(id:string){


    this.statusOpen = true;



    this._AppiontmetService
    .getappoinmetsdate(id)
    .subscribe({


      next:(res:any)=>{


        this.appion = res.data.dataResults;



        console.log(
          "Appointments data:",
          this.appion
        );



        this.statusOpen = false;






      },


      error:(err)=>{


        console.error(
          'Error fetching appointment dates:',
          err
        );


        this.statusOpen = false;


      }


    });


  }








 confirmAppointment(dateId:string){


  console.log(
    'Confirm appointment date:',
    dateId
  );



  this._AppiontmetService
  .accept(dateId)
  .subscribe({


    next:(res:any)=>{


      console.log(res);



      this.appion =
      this.appion.map((appointment:any)=>{


        if(appointment.id === dateId){


          return {

            ...appointment,

            status:"Accepted"

          };


        }


        return appointment;


      });



      this.statusaccepted = true;



    },


    error:(err)=>{

      console.log(err);

    }


  });


}







rejectAppointment(dateId:string){


  this._AppiontmetService
  .reject(dateId)
  .subscribe({


    next:(res:any)=>{


      console.log(
        'Rejected:',
        res
      );



      this.appion =
      this.appion.map((appointment:any)=>{


        if(appointment.id === dateId){


          return {

            ...appointment,

            status:"Rejected"

          };


        }


        return appointment;


      });



      this.statusaccepted = false;



    },


    error:(err)=>{


      console.log(
        err
      );


    }


  });



}








ApprovedITP(id:any){


  this._AppiontmetService
  .ApprovedITP(id)
  .subscribe({


    next:(res:Blob)=>{


      const url =
      window.URL.createObjectURL(res);


      const a =
      document.createElement('a');


      a.href = url;


      a.download =
      `packing-list-.pdf`;


      a.click();



      window.URL.revokeObjectURL(url);


    },


    error:(err)=>{


      console.log(err);


    }


  });



}



}