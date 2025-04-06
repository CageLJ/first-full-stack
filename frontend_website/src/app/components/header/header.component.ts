import {Component, inject} from '@angular/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import {RouterLink} from '@angular/router';
import {LoginService} from '../../services/login.service';
import {TranslatePipe, TranslateService} from '@ngx-translate/core';
import {TranslateModule} from "@ngx-translate/core";   // <--- standalone only

@Component({
  selector: 'app-header',
  imports: [MatSlideToggleModule, RouterLink, TranslatePipe, TranslateModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  protected loginService = inject(LoginService);
  private translateService = inject(TranslateService)

  switchLanguage(language: string) {
    this.translateService.use(language);
  }
  constructor(private translate: TranslateService) {
    this.translate.addLangs(['nl', 'en']);
    this.translate.setDefaultLang('nl');
  }

}
