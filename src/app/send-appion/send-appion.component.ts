import { AppiontmetService } from './../services/appiontmet.service';
import { Component, inject, OnInit, OnDestroy, effect } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SignalRService } from './../services/SignalR.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-send-appion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './send-appion.component.html',
  styleUrls: ['./send-appion.component.scss']
})
export class SendAppionComponent implements OnInit  {


  _AppiontmetService = inject(AppiontmetService);
  _SignalR = inject(SignalRService);
  route = inject(ActivatedRoute);
  toastr=inject(ToastrService)


  appointment:any;
  isloading:boolean=false

  Id:any;

  createnewdata:boolean = true;

  showModal = false;

  status:any;

  acceptedDateInformation:any;

  approvedDateOnly:string = '';

  approvedDatetime:string = '';

  slectedfile!:File;
  ISdone:boolean=false
  iserror:boolean=false



  senddata = new FormGroup({

    appointmentId: new FormControl(null, Validators.required),

    factortName: new FormControl(null, Validators.required),

    appointmentDate: new FormControl(null, Validators.required),

    appointmentTime: new FormControl(null, Validators.required),

    informationMessage: new FormControl(null),

    approvedTechnicalOfferUploadId:new FormControl(null)

  });


constructor() {

  effect(() => {

    const change = this._SignalR.appointmentChanged();


    if(change){


      console.log(
        "Appointment Changed:",
        change
      );



      if(change.relatedEntityId == this.Id){


        console.log(
          "Reload Current Appointment"
        );


        this.loadAppointmentDetails();


      }


      this._SignalR.appointmentChanged.set(null);

    }


  });
 effect(()=>{


    const free = this._SignalR.appointmentFree();


    if(free){


      console.log(
        "Appointment Free",
        free
      );



      // نفس الميعاد؟
      if(free == this.Id){


        console.log(
          "Reload After Release Lock"
        );


        this.loadAppointmentDetails();


      }



      this._SignalR.appointmentFree.set(null);


    }



  });

  effect(()=>{
    const busy=this._SignalR.appointmentBusy()

    if(busy){

      console.log('appionemt busy',busy);
      if(busy.appointmentId == this.Id){


        console.log(
          "Reload After request Lock"
        );


        this.loadAppointmentDetails();


      }
      this._SignalR.appointmentBusy.set(null);
    }

     
  })

}

  ngOnInit() {


    this.Id = this.route.snapshot.paramMap.get('id');




    this.senddata.patchValue({

      appointmentId:this.Id

    });



    
    this.loadAppointmentDetails();




    



  }





  loadAppointmentDetails(){

    this.isloading=true
    this._AppiontmetService
    .getappiontmentbyid(this.Id)
    .subscribe({

      next:(res:any)=>{

        this.isloading=false
        this.appointment = res.data;


        console.log(
          "Appointment Data:",
          this.appointment
        );



        this.status =
        this.appointment.status;



        this.acceptedDateInformation =
        this.appointment.acceptedDateInformation;




        if(this.appointment.canCreateNewDate == false){

          this.createnewdata = false;

        }
        else{

          this.createnewdata = true;

        }




        if(this.acceptedDateInformation){


          const fullDate =
          this.acceptedDateInformation.dateOfAppointment;


          const fulltime =
          this.acceptedDateInformation.timeOfAppointment;



          this.approvedDateOnly =
          fullDate.split('T')[0];


          this.approvedDatetime =
          fulltime.split('T')[0];


        }


      },


      error:(err)=>{

        console.log(err);
        this.isloading=false
      }


    });



  }






  onFileChange(event:any){

    this.slectedfile = event.target.files[0];

  }





openModal(){

  this._SignalR.requestLock(this.Id)
  .then((res:any)=>{


    console.log("Lock Result", res);



    if(res === false){

      alert("Appointment is already opened by another user");
     
      return;

    }


    this.showModal = true;


    this.loadAppointmentDetails();


  })
  .catch(err=>{

    console.log(err);

  });


}




 closeModal(){

  this.showModal = false;

  this._SignalR.releaseLock(this.Id)
  .then(()=>{

    console.log("Lock Released");

  });

}




  getdata(form:any){



    if(!this.senddata.valid){

      alert(
        "Please fill all fields"
      );

      return;

    }




    let mydata = new FormData();



    mydata.append(
      'appointmentId',
      this.senddata.value.appointmentId!
    );


    mydata.append(
      'appointmentDate',
      this.senddata.value.appointmentDate!
    );


    mydata.append(
      'appointmentTime',
      this.senddata.value.appointmentTime!
    );


    mydata.append(
      'factortName',
      this.senddata.value.factortName!
    );


    mydata.append(
      'informationMessage',
      this.senddata.value.informationMessage!
    );


    mydata.append(
      'approvedTechnicalOfferFile',
      this.slectedfile
    );





    this._AppiontmetService
    .setappionmetn(mydata)
    .subscribe({


      next:(res)=>{


        // alert(
        //   "Date proposed successfully!"
        // );
         

        this.ISdone=true
         setTimeout(()=>{

    this.ISdone = false;

  },3000);

        console.log(res); 



        this.closeModal();



        this.loadAppointmentDetails();



      },


      error:(err)=>{

        console.error(err);
        this.ISdone=false
      }



    });



  }







  Downloadlist(id:any){


    this._AppiontmetService
    .Packinglist(id)
    .subscribe({

      next:(res:Blob)=>{


        const url =
        window.URL.createObjectURL(res);


        const a =
        document.createElement('a');


        a.href=url;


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







  ApprovedITP(id:any){


    this._AppiontmetService
    .ApprovedITP(id)
    .subscribe({

      next:(res:Blob)=>{


        const url =
        window.URL.createObjectURL(res);


        const a =
        document.createElement('a');


        a.href=url;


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

ngOnDestroy(){

  if(this.Id){

    this._SignalR.releaseLock(this.Id)
    .then(()=>{

      console.log("Lock Released");

    });

  }

}

}