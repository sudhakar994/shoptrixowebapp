import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { AlertMessages } from '../../../core/alert/alert-messages';
import { AlertService } from '../../../core/alert/alert.service';
import { ApiService } from '../../../core/services/api.service';
import { Message } from 'primeng/message';

@Component({
  selector: 'app-forgotpassword',
  standalone:true,
       imports: [Message, ButtonModule, CheckboxModule, InputTextModule, PasswordModule, FormsModule, RouterModule, RippleModule,ReactiveFormsModule,CommonModule],
  templateUrl: './forgotpassword.component.html',
  styleUrl: './forgotpassword.component.scss'
})
export class ForgotpasswordComponent {
  forgotPasswordForm!: FormGroup;
  submitted = false;
  isLoading = false;
 isShowMessage = false;
 message:string= "";
  constructor(private fb: FormBuilder,private alertService: AlertService, private apiService : ApiService) {}

  ngOnInit(): void {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
    });
  }

  get f() {
    return this.forgotPasswordForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;
 this.isShowMessage = false;
    if (this.forgotPasswordForm.invalid) {
      return;
    }

    this.isLoading = true;
debugger;
     var resendCodeRequest = {VerificationCode: "", UserId: "", Email: this.forgotPasswordForm.controls['email'].value};
       this.apiService.post("api/user/resetpassword",resendCodeRequest).subscribe((res: any) => {
            this.isLoading = false;
                this.submitted = false;
          if(res != null && res.Status == "Success"){
            this.isShowMessage = true;
            this.message = AlertMessages.Warning.ForgotPassword
              this.forgotPasswordForm.reset();
          }
          else if(res != null && res.Status =="Multiple Attempt"){
            this.isShowMessage = true;
            this.message = "Multiple attempts detected. Please contact support."
          }
          else{
              this.forgotPasswordForm.enable();
              // Reset the form
              this.forgotPasswordForm.reset();
              this.isShowMessage = true;
            this.message = AlertMessages.Warning.EmailNotRegistered;          
          }
          
      });  
  }
}
