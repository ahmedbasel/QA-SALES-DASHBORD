import { QulaityDashComponent } from './qulaity-dash/qulaity-dash.component';
import { StatusSalesComponent } from './status-sales/status-sales.component';
import { Routes } from '@angular/router';
import { RequetToComponent } from './requet-to/requet-to.component';
import { NavbarComponent } from './navbar/navbar.component';
import { SalesInboxComponent } from './sales-inbox/sales-inbox.component';
import { HomeQuliatyComponent } from './home-quliaty/home-quliaty.component';
import { AppointmentComponent } from './appointment/appointment.component';
import { DataofcustomerComponent } from './dataofcustomer/dataofcustomer.component';
import { LoginComponent } from './login/login.component';
import { FactorauthComponent } from './factorauth/factorauth.component';
import { HomeComponent } from './home/home.component';
import { qualityGuard } from './gurds/quality.guard';
import { salesGuard } from './gurds/sales.guard';
import { authGuard } from './gurds/auth.guard';
import { loginGuard } from './gurds/login.guard';
import { RedirectComponent } from './redirect/redirect.component';
import { EdituserComponent } from './edituser/edituser.component';
import { HomeSalesComponent } from './home-sales/home-sales.component';
import { SendAppionComponent } from './send-appion/send-appion.component';
import { NotificationsComponent } from './notifications/notifications.component';

export const routes: Routes = [
    { path: '', component: RedirectComponent ,canActivate:[loginGuard],pathMatch:'full' },
    { path: 'login', component: LoginComponent ,canActivate:[loginGuard] },
    { path: '2factor', component: FactorauthComponent,canActivate:[loginGuard] },
    // { path: 'sales', component: HomeComponent,canActivate:[authGuard,salesGuard]},
    // { path: 'quality', component: QulaityDashComponent,canActivate:[authGuard,qualityGuard] },
   
    {
        path: 'quality',
        component: HomeQuliatyComponent,
        canActivate:[authGuard, qualityGuard],
        children: [
          { path: '', redirectTo: 'appointment', pathMatch: 'full' },
          { path: 'appointment', component: AppointmentComponent,canActivate:[authGuard, qualityGuard], },
          { path: 'dataofcustomer', component: DataofcustomerComponent,canActivate:[authGuard, qualityGuard], },
          { path: 'send-appointment/:id', component: SendAppionComponent, canActivate: [authGuard, qualityGuard], data:{renderMode:'client'} },
          { path: 'edituser', component: EdituserComponent,canActivate:[authGuard] },
          { path: 'notifications', component: NotificationsComponent,canActivate:[authGuard] },
        ]
    },

      {
        path: 'sales',
        component: HomeSalesComponent,
        canActivate:[authGuard, salesGuard],
        children: [
          { path: '', redirectTo: 'status', pathMatch: 'full' },
          { path: 'Request Appointment', component: RequetToComponent,canActivate:[authGuard, salesGuard], },
          { path: 'status', component: StatusSalesComponent,canActivate:[authGuard, salesGuard], },
          { path: 'inbox/:id', component: SalesInboxComponent,canActivate:[authGuard, salesGuard], data:{
   renderMode:'client'
 } },
          { path: 'edituser', component: EdituserComponent,canActivate:[authGuard] },
          { path: 'notifications', component: NotificationsComponent,canActivate:[authGuard] },
        ]
      },


    



    









];
