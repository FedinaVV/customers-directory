import { Component } from '@angular/core';
import {UpperCasePipe} from '@angular/common';
import {FormGroup, FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {AuthService} from '../../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-auth',
  imports: [UpperCasePipe, ReactiveFormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.scss',
})
export class Auth {

  form = new FormGroup({
    login: new FormControl<string>('', Validators.required),
    password: new FormControl<string>('', Validators.required)
  });

  constructor(private authService: AuthService) {}

  authCustom() {
    const login = this.form.controls.login.value;
    const password = this.form.controls.password.value;

    if (login && password) {
      this.authService.login(login, password);
    }
  }

}
