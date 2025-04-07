  import { Component } from '@angular/core';
import {HeaderComponent} from '../../components/header/header.component';
  import {RouterLink} from '@angular/router';
  import {FeaturedProductsComponent} from '../../components/product-stuff/featured-products/featured-products.component';
  import {TranslateModule} from "@ngx-translate/core";
  import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-home-page',
  imports: [
    HeaderComponent,
    RouterLink,
    FeaturedProductsComponent,
    TranslateModule,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {
  constructor(private translate: TranslateService) {
    this.translate.addLangs(['nl', 'en']);
    this.translate.setDefaultLang('nl');
  }
}
