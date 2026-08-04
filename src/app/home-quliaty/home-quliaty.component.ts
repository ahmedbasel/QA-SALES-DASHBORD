import { Component } from '@angular/core';
import { QulaityDashComponent } from "../qulaity-dash/qulaity-dash.component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home-quliaty',
  imports: [QulaityDashComponent,RouterOutlet],
  templateUrl: './home-quliaty.component.html',
  styleUrl: './home-quliaty.component.scss'
})
export class HomeQuliatyComponent {

}
