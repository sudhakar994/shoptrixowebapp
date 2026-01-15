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

@Component({
  selector: 'app-verfication',
  standalone:true,
      imports: [ButtonModule, CheckboxModule, InputTextModule, PasswordModule, FormsModule, RouterModule, RippleModule,ReactiveFormsModule,CommonModule],
  templateUrl: './verfication.component.html',
  styleUrl: './verfication.component.scss'
})
export class VerficationComponent {
  verifyForm!: FormGroup;
  submitted = false;
  isLoading = false;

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
           this._router.navigate(['/dashboard/builder']);
      }
      else{
          this.verifyForm.enable();
          // Reset the form
          this.verifyForm.reset();
          this.alertService.showAlert(AlertMessages.Warning.InvalidVerificationCode, "warn")
      }
      
  });  
  }

  resendCode(): void {
    console.log('Resend code clicked');
    // You can add a service call here to resend the verification code
  }
}
