import { Component } from '@angular/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [MatSlideToggleModule, RouterLink,],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

}
