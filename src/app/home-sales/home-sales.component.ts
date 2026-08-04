import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from "../home/home.component";

@Component({
  selector: 'app-home-sales',
  imports: [RouterOutlet, HomeComponent],
  templateUrl: './home-sales.component.html',
  styleUrl: './home-sales.component.scss'
})
export class HomeSalesComponent {

}
