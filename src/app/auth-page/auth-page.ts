import { Component } from '@angular/core';
import { Login } from './login/login';
import { CreateAccount } from "./create-account/create-account";
import { ForgotUsername } from './forgot-username/forgot-username';
import { ForgotPassword } from "./forgot-password/forgot-password";
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-auth-page',
  imports: [Login,CommonModule,CreateAccount,ForgotUsername,ForgotPassword],
  templateUrl: './auth-page.html',
  styleUrl: './auth-page.css'
})
export class AuthPage {
      currentView:'login'|'forgotUsername'|'forgotPassword'|'otpAuth'|'createAccount'='login'

      swithView(view:typeof this.currentView){
            this.currentView=view;
      }
}
