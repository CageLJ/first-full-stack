import { Component } from '@angular/core';
import {HeaderComponent} from '../../components/header/header.component';
import {ProductListComponent} from '../../components/product-stuff/product-list/product-list.component';
import {TranslateService} from '@ngx-translate/core';
import {TranslateModule} from "@ngx-translate/core";


@Component({
  selector: 'app-product-page',
  imports: [
    HeaderComponent,
    ProductListComponent,
    TranslateModule,
  ],
  templateUrl: './product-page.component.html',
  styleUrl: './product-page.component.scss'
})
export class ProductPageComponent {
  constructor(private translate: TranslateService) {
    this.translate.addLangs(['nl', 'en']);
    this.translate.setDefaultLang('nl');
  }

}
