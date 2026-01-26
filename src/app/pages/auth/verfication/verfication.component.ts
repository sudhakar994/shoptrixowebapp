import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { AlertMessages } from '../../../core/alert/alert-messages';
import { AlertService } from '../../../core/alert/alert.service';
import { ApiService } from '../../../core/services/api.service';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { Message } from 'primeng/message';

@Component({
  selector: 'app-verfication',
  standalone:true,
      imports: [Message, ButtonModule, CheckboxModule, InputTextModule, PasswordModule, FormsModule, RouterModule, RippleModule,ReactiveFormsModule,CommonModule],
  templateUrl: './verfication.component.html',
  styleUrl: './verfication.component.scss'
})
export class VerficationComponent {
  verifyForm!: FormGroup;
  submitted = false;
  isLoading = false;
isShowMessage = false;
 message:string= "";
  constructor(private localStorageService:LocalStorageService, private _router: Router,private fb: FormBuilder,private alertService: AlertService, private apiService : ApiService) {}

  ngOnInit(): void {
    this.verifyForm = this.fb.group({
      code: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]]
    });
  }

  get f(): { [key: string]: AbstractControl } {
    return this.verifyForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.verifyForm.invalid) {
      return;
    }
    var VerificationRequest = { VerificationCode: this.verifyForm.controls['code'].value, UserId: "", Status: "" };
    this.apiService.post("api/user/validateverficationcode",VerificationRequest).subscribe((res: any) => {
      if(res != null && res == "Success"){
           this._router.navigate(['dashboard/client-management']);
      }
      else{
          this.verifyForm.enable();
          // Reset the form
          this.isLoading = false;
          this.isShowMessage = true;
          this.message = AlertMessages.Warning.InvalidVerificationCode;
          this.verifyForm.reset();
          //this.alertService.showAlert(AlertMessages.Warning.InvalidVerificationCode, "warn")
      }
      
  });  
  }

  resendCode(): void {
    debugger;
    var email = localStorage.getItem('Email');
    if(email == null){

    }
      var resendCodeRequest = {VerificationCode: "", UserId: "", Email: localStorage.getItem('Email')};
   this.apiService.post("api/user/resendcode",resendCodeRequest).subscribe((res: any) => {
      if(res != null && res.Status == "Success"){
          this.alertService.showAlert(AlertMessages.Warning.VerificationCodeSent, "success")
      }
      else{
          this.verifyForm.enable();
          // Reset the form
          this.verifyForm.reset();
          this.alertService.showAlert(AlertMessages.Warning.ErrorOccured, "warn")
      }
      
  });  
  }
}
