import { Component } from '@angular/core';
import {HeaderComponent} from '../../components/header/header.component';
import {ProductListComponent} from '../../components/product-stuff/product-list/product-list.component';

@Component({
  selector: 'app-product-page',
  imports: [
    HeaderComponent,
    ProductListComponent
  ],
  templateUrl: './product-page.component.html',
  styleUrl: './product-page.component.scss'
})
export class ProductPageComponent {

}
