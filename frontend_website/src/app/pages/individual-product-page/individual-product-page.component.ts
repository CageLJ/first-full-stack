import {Component, computed, inject, input, signal, OnInit} from '@angular/core';
import {HeaderComponent} from '../../components/header/header.component';
import {Product} from '../../models/product.model';
import {ProductService} from '../../services/product.service';
import {CartService} from '../../services/cart.service';
import {TranslateService} from '@ngx-translate/core';
import {TranslateModule} from "@ngx-translate/core";

@Component({
  selector: 'app-individual-product-page',
  imports: [
    HeaderComponent,
    TranslateModule,
  ],
  templateUrl: './individual-product-page.component.html',
  styleUrl: './individual-product-page.component.scss'
})
export class IndividualProductPageComponent implements OnInit {
  protected cartService = inject(CartService);
  productService = inject(ProductService);
  public id = input.required<number>();

  protected product = signal<Product | undefined>(undefined);
  imagePath = computed(() => "assets/images/" + this.product()!.image);

  constructor(private translate: TranslateService) {
    this.translate.addLangs(['nl', 'en']);
    this.translate.setDefaultLang('nl');
  }

  ngOnInit(): void {
  this.productService.loadSingleProduct(this.id()).subscribe({
      next: (responseData: Product) => {
        this.product.set(responseData);
      },
      error: (error) => {
        console.log("i hav error")
      }})
  }
}
