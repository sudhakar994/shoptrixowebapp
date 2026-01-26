import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { CommonModule } from '@angular/common';
import { AlertService } from '../../../core/alert/alert.service';
import { AlertMessages } from '../../../core/alert/alert-messages';
import { ApiService } from '../../../core/services/api.service';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { Message } from 'primeng/message';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [Message, ButtonModule, CheckboxModule, InputTextModule, PasswordModule, FormsModule, RouterModule, RippleModule, ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})

export class LoginComponent {
  loginForm: FormGroup;
  submitted = false;
  isLoading = false;
 isShowMessage = false;
 message:string= "";
  constructor(private _router: Router,private localStorageService:LocalStorageService,private fb: FormBuilder, private alertService: AlertService, private apiService : ApiService) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      remember: [false]
    });
  }

  get f(): { [key: string]: any } {
    return this.loginForm.controls;
  }
  onSubmit() {
    this.submitted = true;
 this.isShowMessage = false;
    if (this.loginForm.invalid) {
      //this.alertService.showAlert(AlertMessages.Warning.UnsavedChanges, "warn")
      return;
    }
    this.isLoading = true;
    let loginRequest = this.loginForm.getRawValue();
    this.apiService.post("api/user/authenticate",loginRequest).subscribe((res: any) => {
      if(res.Status=="Success"){
         this.localStorageService.setLocalStorage("JwtToken",res.JwtToken);
         this.localStorageService.setLocalStorage("Email",res.Email)
         this.localStorageService.setLocalStorage("UserName",res.UserName)
          this._router.navigate(['/dashboard/client-management']);
      }
      else{
        this.submitted = false;
        this.isLoading = false;
          this.loginForm.enable();
          // Reset the form
          this.loginForm.reset();
          // Set the alert
          this.isShowMessage = true;
          this.message = AlertMessages.Warning.InvalidCredentials;
                    //this.alertService.showAlert(AlertMessages.Warning.InvalidCredentials, "warn")
          //this.alertService.showAlert(AlertMessages.Warning.WrongCredential, "warn")
      }
      
  });

  }
}
