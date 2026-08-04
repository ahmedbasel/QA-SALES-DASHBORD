import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { SignalRService } from './SignalR.service';


@Injectable({
  providedIn: 'root'
})
export class NotificationService {


  private readonly _HttpClient = inject(HttpClient);


   private unreadCountSubject = new BehaviorSubject<number>(0);

   private _SignalRService = inject(SignalRService);


getNotifications(
  pageNumber:number = 1,
  pageSize:number = 10
):Observable<any>{

  let params = new HttpParams()
    .set('pageNumber', pageNumber)
    .set('pageSize', pageSize);


  return this._HttpClient.get(
    'https://sewedy.runasp.net/api/v1/notification',
    {params}
  );

}




  setUnreadCount(count:number){

    this.unreadCountSubject.next(count);

  }

getUnreadCount(){

  this.getNotifications(1,1000)
  .subscribe({

    next:(res)=>{

      let unread = res.data.dataResults.filter(
        (notification:any)=> !notification.isRead
      ).length;


     this._SignalRService.setUnreadCount(unread);

    },

    error:(err)=>{
      console.log(err);
    }

  });

}

markNotificationAsRead(notificationId:string): Observable<any>{

  return this._HttpClient.patch(
    `https://sewedy.runasp.net/api/v1/notification/${notificationId}/mark-as-read`,
    {}
  );

}
}