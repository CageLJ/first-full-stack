import {Component, inject} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {LoginService} from './services/login.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'webshop-frontend';
  private loginService = inject(LoginService)
  constructor() {
    this.loginService.logout();
  }
}
