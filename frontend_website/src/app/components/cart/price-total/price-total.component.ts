import {Component, inject} from '@angular/core';
import {MatCard, MatCardActions, MatCardContent} from '@angular/material/card';
import {CartService} from '../../../services/cart.service';
import {RouterLink} from '@angular/router';
import {LoginService} from '../../../services/login.service';
import {TranslateModule} from "@ngx-translate/core";   // <--- standalone only
import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-price-total',
  imports: [
    MatCard,
    MatCardActions,
    MatCardContent,
    RouterLink,
    TranslateModule,
  ],
  templateUrl: './price-total.component.html',
  styleUrl: './price-total.component.scss'
})
export class PriceTotalComponent{
  protected cartService = inject(CartService);
  protected loginService = inject(LoginService);

  constructor(private translate: TranslateService) {
    this.translate.addLangs(['nl', 'en']);
    this.translate.setDefaultLang('nl');
  }

  protected get cartTotal() {
    return this.cartService.getCartTotal();

  }


}
