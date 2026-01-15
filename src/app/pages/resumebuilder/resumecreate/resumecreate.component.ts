import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';

@Component({
  selector: 'app-resumecreate',
  standalone:true,
  imports: [ButtonModule, CheckboxModule, InputTextModule, PasswordModule, FormsModule, RouterModule, RippleModule, ReactiveFormsModule, CommonModule],
  templateUrl: './resumecreate.component.html',
  styleUrl: './resumecreate.component.scss'
})
export class ResumecreateComponent {
 contactForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {}
 currentStep = 1;
  steps = ['Heading', 'Work History', 'Education', 'Skills', 'Summary', 'Finalize'];
  ngOnInit(): void {
    this.contactForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  get f() {
    return this.contactForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.contactForm.invalid) return;
    console.log('Form Submitted:', this.contactForm.value);
  }

}
