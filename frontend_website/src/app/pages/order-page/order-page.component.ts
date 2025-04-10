import {Component, inject} from '@angular/core';
import {HeaderComponent} from '../../components/header/header.component';
import {CartService} from '../../services/cart.service';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormControl, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatCard, MatCardActions, MatCardContent} from '@angular/material/card';
import {RouterLink} from '@angular/router';
import {addressRegx, cityRegx, postcodeRegx} from '../../models/order-validation';
import {TranslateModule} from "@ngx-translate/core";   // <--- standalone only
import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-order-page',
  imports: [
    HeaderComponent,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatCard,
    MatCardActions,
    MatCardContent,
    ReactiveFormsModule,
    RouterLink,
    TranslateModule
  ],
  templateUrl: './order-page.component.html',
  styleUrl: './order-page.component.scss'
})
export class OrderPageComponent {
  cartService = inject(CartService);
  firstnameFormControl = new FormControl('', [Validators.required, Validators.minLength(2)]);
  lastnameFormControl = new FormControl('', [Validators.required, Validators.minLength(2)]);
  adressFormControl = new FormControl('', [Validators.required, Validators.pattern(addressRegx)]);
  postcodeFormControl = new FormControl('', [Validators.required, Validators.pattern(postcodeRegx)]);
  cityFormControl = new FormControl('', [Validators.required, Validators.pattern(cityRegx)]);

  protected firstname = "";
  protected lastname = "";
  protected adress = "";
  protected postcode = "";
  protected city = "";

  protected get cartTotal() {
    return this.cartService.getCartTotal();
  }

  protected checkout(): void {
    const nameUser:string = this.firstname + ' ' + this.lastname;
    const adress: string = this.adress + ", " + this.postcode + " " + this.city
    this.cartService.checkOut(nameUser, adress)
  }

  constructor(private translate: TranslateService) {
    this.translate.addLangs(['nl', 'en']);
    this.translate.setDefaultLang('nl');
  }
}
