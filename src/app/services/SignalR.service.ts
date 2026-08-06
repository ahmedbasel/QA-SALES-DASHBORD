import { Injectable, NgZone, inject, signal } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { AuthService } from './auth.service';
import { ToastrService } from 'ngx-toastr';
@Injectable({
  providedIn: 'root'
})
export class SignalRService {


private notificationSound = new Audio(
  'sounds/new-notification.mp3'
);
  private hubConnection!: signalR.HubConnection;


  private _AuthService = inject(AuthService);

  private ngZone = inject(NgZone);
  private _Toastr = inject(ToastrService);


  // Signals
  appointmentChanged = signal<any>(null);

  appointmentBusy = signal<any>(null);

  appointmentFree = signal<any>(null);

  unreadCount = signal<number>(0);

  latestNotification= signal<any>(null)



  startConnection() {


 if (
    this.hubConnection &&
    (
      this.hubConnection.state === signalR.HubConnectionState.Connected ||
      this.hubConnection.state === signalR.HubConnectionState.Connecting
    )
 ) {

    return;

 }



 const startHub = () => {


    this.hubConnection = new signalR.HubConnectionBuilder()

    .withUrl(
      'https://sewedy.runasp.net/hubs/appointment',
      {

        accessTokenFactory: () => {

          return this._AuthService.getToken() || '';

        }

      }

    )

    .withAutomaticReconnect()

    .build();



    this.hubConnection.start()

    .then(()=>{

       console.log('✅ Appointment Hub Connected');

       this.registerEvents();

    })

    .catch(err=>{

       console.error('❌ SignalR Error',err);

    });


 }



 if(this._AuthService.isTokenExpired()){


    this._AuthService.refreshtoken2()
    .subscribe(()=>{

        startHub();

    })


 }else{


    startHub();


 }


}





  private registerEvents() {



    // ===============================
    // Receive Notification
    // ===============================

    this.hubConnection.on(
      'ReceiveNotification',
      (data) => {


        this.ngZone.run(() => {



          console.log('📩 SignalR Notification:', data);



          console.log(
            '📌 Notification Type:',
            data.notficationType
          );

            this._Toastr.success(
    data.message,
    data.title
    );

    this.playNotificationSound();



          
          this.appointmentChanged.set(data);
          this.latestNotification.set(data)




          

          if(!data.isRead){


            this.unreadCount.update(

              count => count + 1

            );


          }





        });


      }
    );






    // ===============================
    // Appointment Busy
    // ===============================


    this.hubConnection.on(

      'AppointmentBusy',

      (
        appointmentId:string,
        userId:string
      ) => {


        this.ngZone.run(() => {



          console.log('🔒 Appointment Busy');



          this.appointmentBusy.set({

            appointmentId,

            userId

          });



        });



      }


    );








    // ===============================
    // Appointment Free
    // ===============================


    this.hubConnection.on(

      'AppointmentFree',

      (
        appointmentId:string
      ) => {



        this.ngZone.run(() => {



          console.log('🔓 Appointment Free');



          this.appointmentFree.set(

            appointmentId

          );



        });



      }


    );



  }





playNotificationSound() {
  this.notificationSound.currentTime = 0;

  this.notificationSound.play().catch(error => {
    console.log('Sound Error:', error);
  });
}

  
  setUnreadCount(count:number){


    this.unreadCount.set(count);


  }







  requestLock(id:string){

    return this.hubConnection.invoke(
      'RequestLock',
      id
    );

  }






  releaseLock(id:string){


    return this.hubConnection.invoke(
      'ReleaseLock',
      id
    );


  }







  stopConnection(){


    if(this.hubConnection){


      this.hubConnection.stop();


    }


  }



}