import {Component, inject, OnInit, signal} from '@angular/core';
import {HeaderComponent} from '../../components/header/header.component';
import {OrderComponent} from '../../components/order/order.component';
import {Order} from '../../models/order';
import {environment} from '../../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {TranslateService} from '@ngx-translate/core';
import {TranslateModule} from "@ngx-translate/core";

@Component({
  selector: 'app-account-page',
  imports: [
    HeaderComponent,
    OrderComponent,
    TranslateModule
  ],
  templateUrl: './account-page.component.html',
  styleUrl: './account-page.component.scss'
})
export class AccountPageComponent {
  private httpClient = inject(HttpClient)
  protected orders = signal<Order[]>([])

  constructor(private translate: TranslateService) {
    this.translate.addLangs(['nl', 'en']);
    this.translate.setDefaultLang('nl');
    this.httpClient.get<Order[]>(
        environment.apiUrl + '/orders',
      ).subscribe({
        next: (responseData: Order[]) => {
          this.orders.set(responseData);
        },
        error: (error) => {
          console.log("i hav error")
        }
      })
  }

}
