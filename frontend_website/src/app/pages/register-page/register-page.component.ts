import {ErrorStateMatcher} from '@angular/material/core';
import {MatError, MatFormField} from '@angular/material/form-field';
import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {FormControl, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import {LoginService} from '../../services/login.service';
import {MatInput, MatLabel} from '@angular/material/input';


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
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './register-page.component.html',
  styleUrl: './register-page.component.scss'
})
export class RegisterPageComponent {
  protected email = "";
  protected password = "";

  emailFormControl = new FormControl('', [Validators.required, Validators.email]);
  passwordFromControl = new FormControl('', [Validators.required, Validators.pattern(StrongPasswordRegx)]);
  matcher = new MyErrorStateMatcher();

  private loginService = inject(LoginService);
  private router = inject(Router);

  hide = signal(true);
  protected clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
  };

  protected login(): void {
    console.log("logging in!")
    const loginData = {email: this.email, password: this.password};
    this.loginService.register(loginData).subscribe({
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
