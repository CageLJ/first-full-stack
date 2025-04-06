import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Login} from '../../../../ToDoApp/src/app/models/login';
import {ResponseLoginData} from '../models/ResponseLoginData';
import {tap} from 'rxjs';
import {environment} from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private httpClient = inject(HttpClient)
  private loggedIn: boolean = false;
  private token: string | null = null;

  constructor() {
    this.loadTokenFromLocalStorage()
    if (this.token!= null) {
      this.loggedIn = true;
    }
  }

  public logout(){
    this.loggedIn = false;
    this.token = null;
    localStorage.removeItem('authToken');
  }

  public isLoggedIn() {
    return this.loggedIn;
  }

  public getToken() {
    return this.token;
  }

  public register(login: Login) {
    const subscription = this.httpClient.post<ResponseLoginData>(
      environment.apiUrl + '/auth/register',
      login
    ).pipe(
      tap(responseData => {
        if (responseData.token) {
          this.loggedIn = true;
          this.token = responseData.token;
          this.saveTokenInLocalStorage(responseData.token);
        }
      })
    );
    return subscription;
  }

  public login(login: Login) {
    const subscription = this.httpClient.post<ResponseLoginData>(
      environment.apiUrl + '/auth/login',
      login
    ).pipe(
      tap(responseData => {
        if (responseData.token) {
          this.loggedIn = true;
          this.token = responseData.token;
          this.saveTokenInLocalStorage(responseData.token);
        }
      })
    );
    return subscription;
  }

  private saveTokenInLocalStorage(token: string) {
    localStorage.setItem('authToken', token)
  }

  private loadTokenFromLocalStorage() {
    this.token = localStorage.getItem('authToken');
  }


}
