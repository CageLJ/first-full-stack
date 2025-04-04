import {Component, inject} from '@angular/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import {RouterLink} from '@angular/router';
import {LoginService} from '../../services/login.service';

@Component({
  selector: 'app-header',
  imports: [MatSlideToggleModule, RouterLink,],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  protected loginService = inject(LoginService);
}
