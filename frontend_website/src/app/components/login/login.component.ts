import {ErrorStateMatcher} from '@angular/material/core';
import {MatError, MatFormField, MatFormFieldModule} from '@angular/material/form-field';
import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {FormControl, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import {LoginService} from '../../services/login.service';
import {MatInput, MatLabel} from '@angular/material/input';
import {TranslateModule} from "@ngx-translate/core";
import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    MatLabel,
    MatInput,
    ReactiveFormsModule,
    MatError,
    MatFormField,
    RouterLink,
    TranslateModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,

  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})

export class LoginComponent {
  protected email = "";
  protected password = "";

  emailFormControl = new FormControl('', [Validators.required, Validators.email]);
  passwordFromControl = new FormControl('', [Validators.required, Validators.pattern(StrongPasswordRegx)]);
  matcher = new MyErrorStateMatcher();

  private loginService = inject(LoginService);
  private router = inject(Router);
  hide = signal(true);

  constructor(private translate: TranslateService) {
    this.translate.addLangs(['nl', 'en']);
    this.translate.setDefaultLang('en');
  }

  protected login(): void {
    const loginData = {email: this.email, password: this.password};
    this.loginService.login(loginData).subscribe({
      next: (responseData) => {
        this.router.navigate([''])
      },
      error: (error) => {
        console.log(error);
      }
    })
    }
}

import {
  FormGroupDirective,
  NgForm,
} from '@angular/forms';
import {StrongPasswordRegx} from '../../models/password';


export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

