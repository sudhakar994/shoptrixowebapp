import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, AbstractControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { ApiService } from '../../../../core/services/api.service';
import { LocalStorageService } from '../../../../core/services/local-storage.service';
import { AlertService } from '../../../../core/alert/alert.service';
import { AlertMessages } from '../../../../core/alert/alert-messages';
import { DropdownModule } from 'primeng/dropdown';
import { Message } from 'primeng/message';

@Component({
  selector: 'app-signup',
  standalone:true,
      imports: [Message, ButtonModule, CheckboxModule, InputTextModule, PasswordModule, FormsModule, RouterModule, DropdownModule, RippleModule,ReactiveFormsModule,CommonModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent {
  signupForm!: FormGroup;
  submitted = false;
  isLoading = false;
   isShowMessage = false;
 message:string= "";
  roles = [
    { label: 'HR', value: 1 },
    { label: 'Employee', value: 2}
  ];
  constructor(private alertService: AlertService,private localStorageService:LocalStorageService, private fb: FormBuilder,private apiService:ApiService, private _router: Router,) {}

  ngOnInit(): void {
    this.signupForm = this.fb.group(
      {
        name: ['', [Validators.required, Validators.minLength(3)]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        terms: [false, [Validators.requiredTrue]],
      },
    );
  }

  // Getter for easy access to form controls in the template
  get f(): { [key: string]: AbstractControl } {
    return this.signupForm.controls;
  }

  // Custom validator to check if passwords match
  passwordMatchValidator(form: AbstractControl): { [key: string]: boolean } | null {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  }

  // Handle form submission
  onSubmit(): void {
    debugger;
    this.submitted = true;
          this.isShowMessage = false;

    if (this.signupForm.invalid) {
      return;
    }

    this.isLoading = true;

    var signUpRequest = { UserName: this.signupForm.controls['name'].value, Email: this.signupForm.controls['email'].value, Password: this.signupForm.controls['password'].value};

    this.apiService.post("api/user/register",signUpRequest).subscribe((res: any) => {
      if(res != null && res.Status == "Success" && res.JwtToken != ""){
         this.localStorageService.setLocalStorage("JwtToken",res.JwtToken);
         this.localStorageService.setLocalStorage("Email",res.Email)
         this.localStorageService.setLocalStorage("UserName",res.UserName)
          this._router.navigate(['auth/verification']);
      }
      else if(res != null && res.Status == "Verified"){
          this.signupForm.enable();
          this.isLoading = false;
          // Reset the form
          this.signupForm.reset();
          this.isShowMessage = true;
          this.message = AlertMessages.Warning.EmailAlreadyRegistered;
      }
      else{
          this.signupForm.enable();
          this.isShowMessage = true;
          this.isLoading = false;
          // Reset the form
          this.signupForm.reset();
          this.message = AlertMessages.Warning.ErrorOccured;
      }
      
  });   
  }
}
