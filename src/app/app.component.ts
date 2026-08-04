import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./navbar/navbar.component";
import { HomeComponent } from "./home/home.component";
import { LoginComponent } from "./login/login.component";
import { QulaityDashComponent } from "./qulaity-dash/qulaity-dash.component";
import { HomeQuliatyComponent } from "./home-quliaty/home-quliaty.component";
import { FactorauthComponent } from "./factorauth/factorauth.component";
import { SignalRService } from './services/SignalR.service';

import { effect, inject } from '@angular/core';
@Component({
  selector: 'app-root',
  imports: [ RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})

export class AppComponent {
    constructor(
    private signalR: SignalRService
  ) {}
  title = 'app';

    ngOnInit(){

    this.signalR.startConnection();

  }
}
