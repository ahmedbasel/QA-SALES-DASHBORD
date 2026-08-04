import { Injectable ,inject} from '@angular/core';
import { HttpClient,HttpHeaders  } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Salesdata } from './salesdata';

@Injectable({
  providedIn: 'root'
})
export class AppiontmetService {

  constructor() { }

  _HttpClient=inject(HttpClient);
  _Router=inject(Router);



  createnewappionment(data:any):Observable<any>{

     const token = localStorage.getItem('token');
    return this._HttpClient.post('https://sewedy.runasp.net/api/v1/appointment',data,{
      headers:{
      Authorization:`Bearer ${token}`

      }
    })

  }
// getAppointments(
//   pageIndex: number = 1,
//   pageSize: number = 5,
//   role: 'Sales' | 'Quality' = 'Quality',
//   onlyMine: boolean = false,
//   status?: string,
//   search?: string
// ): Observable<any> {
//   const params: any = {
//     pageIndex: pageIndex.toString(),
//     pageSize: pageSize.toString(),
//   };

//   if (role === 'Sales' && onlyMine) {
//     params.onlyAppointmentsOfThisSalesUser = 'true';
//   }

//   if (status) params.status = status;
//   if (search) params.search = search;

//   return this._HttpClient.get('https://sewedy.runasp.net/api/v1/appointment', { params });
// }

getAppointments(
  pageIndex: number = 1, 
  pageSize: number = 5,
  status?: string,
  search?: string,
  onlyMine: boolean = true
): Observable<any> {

  let params: any = {
    pageIndex: pageIndex.toString(),
    pageSize: pageSize.toString(),
 
  };

  
  if (status && status !== 'ALL') {
    params.status = status;
  }
  if (search && search.trim() !== '') {
    params.search = search.trim();
  }
 if (onlyMine) {
    params.onlyAppointmentsOfThisSalesUser = 'true';
  }
  return this._HttpClient.get(
    'https://sewedy.runasp.net/api/v1/appointment',
    { params }
  );
}

getappoinmetsdate(id:any):Observable<any>{
  return this._HttpClient.get(`https://sewedy.runasp.net/api/v1/appointment/${id}/dates
`)
}

getappiontmentbyid(id:any):Observable<any>{

  return this._HttpClient.get(`https://sewedy.runasp.net/api/v1/appointment/${id}`)
}

setappionmetn(data:any):Observable<any>{
       const token = localStorage.getItem('token');
       const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone
return this._HttpClient.post('https://sewedy.runasp.net/api/v1/appointment/date',data,{
  headers:{
      Authorization:`Bearer ${token}`,
      'X-TimeZone': timeZone

  }
})
}
// /
Packinglist(id: any): Observable<Blob> {
  return this._HttpClient.get(
    `https://sewedy.runasp.net/api/v1/appointment/${id}/paking-list-file`,
    { responseType: 'blob' }
  );
}

ApprovedITP(id: any): Observable<Blob> {
  return this._HttpClient.get(
    `https://sewedy.runasp.net/api/v1/appointment/${id}/approved-itp-file`,
    { responseType: 'blob' }
  );
}



accept(ID:any):Observable<any>{
         const token = localStorage.getItem('token');
         const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone


  return this._HttpClient.patch(`https://sewedy.runasp.net/api/v1/appointment/date/${ID}/accept`,{},{
    headers:{
       Authorization:`Bearer ${token}`,
       'X-TimeZone': timeZone
    }
  })
}



reject(ID:any):Observable<any>{
   const token = localStorage.getItem('token');
   const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone

 return this._HttpClient.patch(`https://sewedy.runasp.net/api/v1/appointment/date/${ID}/reject`,{},{
    headers:{
       Authorization:`Bearer ${token}`,
       'X-TimeZone': timeZone
    }
  })
}
  
}
