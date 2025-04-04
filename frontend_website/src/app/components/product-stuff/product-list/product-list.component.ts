import {Component, inject, OnInit} from '@angular/core';
import {ProductComponent} from '../product/product.component';
import {ProductService} from '../../../services/product.service';


@Component({
  selector: 'app-product-list',
  imports: [ProductComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);
  protected products = this.productService.getProducts();

  ngOnInit() {
  }
}
