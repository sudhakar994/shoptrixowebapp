import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';

@Component({
  selector: 'app-createresume',
standalone:true,
      imports: [ButtonModule, CheckboxModule, InputTextModule, PasswordModule, FormsModule, RouterModule, RippleModule,ReactiveFormsModule,CommonModule],
  
  templateUrl: './createresume.component.html',
  styleUrl: './createresume.component.scss'
})
export class CreateresumeComponent {
  resumeForm!: FormGroup;
  submitted = false;
  isLoading = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.resumeForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      address: ['', Validators.required],
      summary: ['', [Validators.required, Validators.minLength(30)]],
      experience: ['', [Validators.required, Validators.minLength(20)]],
      education: ['', Validators.required],
      skills: ['', Validators.required],
    });
  }

  get f() {
    return this.resumeForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.resumeForm.invalid) {
      return;
    }

    this.isLoading = true;

    // Simulate resume generation logic
    setTimeout(() => {
      console.log('Resume submitted:', this.resumeForm.value);
      alert('Resume generated successfully!');
      this.isLoading = false;
    }, 2000);
  }
}
