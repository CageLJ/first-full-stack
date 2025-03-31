import { Routes } from '@angular/router';
import {HomePageComponent} from './pages/home-page/home-page.component';
import {ProductListComponent} from './components/product-stuff/product-list/product-list.component';
import {LoginPageComponent} from './pages/login-page/login-page.component';
import {CartPageComponent} from './pages/cart-page/cart-page.component';
import {ProductPageComponent} from './pages/product-page/product-page.component';

export const routes: Routes = [
  {path:"", component: HomePageComponent},
  {path:"products", component: ProductPageComponent},
  {path:"login", component:LoginPageComponent},
  {path: "cart", component:CartPageComponent},
];
