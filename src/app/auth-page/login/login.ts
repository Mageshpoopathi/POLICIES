import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  @Output()
  viewChange=new EventEmitter();

  handleForgotUsername(){
      this.viewChange.emit('forgotUsername');
  }
  handleForgotPassword(){
      this.viewChange.emit('forgotPassword');
  }

  handleCreateAccount(){
    this.viewChange.emit('createAccount');
  }

}
