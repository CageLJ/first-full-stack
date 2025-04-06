import {Product} from './product.model';

export interface Order {
  id: number;
  adress: string;
  nameUser: string;
  totalprice: string;
  products: any[];
}
