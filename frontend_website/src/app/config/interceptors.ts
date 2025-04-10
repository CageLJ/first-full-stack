import {HttpHandlerFn, HttpRequest} from '@angular/common/http';
import {LoginService} from '../services/login.service';
import {inject, signal} from '@angular/core';
import {CartProduct} from '../models/cartproduct.model';


export function authInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn){
  const loginService = inject(LoginService);
  const authToken = loginService.getToken()
  // constructor() {
  //
  // }

  if (authToken != null){
    const newRequest = req.clone({
      headers: req.headers.set("Authorization", "Bearer " + authToken)
    });
    return next(newRequest);
  }

  return next(req);
}
