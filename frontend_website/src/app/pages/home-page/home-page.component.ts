  import { Component } from '@angular/core';
import {HeaderComponent} from '../../components/header/header.component';
  import {RouterLink} from '@angular/router';
  import {FeaturedProductsComponent} from '../../components/product-stuff/featured-products/featured-products.component';

@Component({
  selector: 'app-home-page',
  imports: [
    HeaderComponent,
    RouterLink,
    FeaturedProductsComponent,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {

}
