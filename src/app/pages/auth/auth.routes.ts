import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup/signup.component';
import { VerficationComponent } from './verfication/verfication.component';
import { AccessComponent } from './access/access.component';
import { ErrorComponent } from './error/error.component';
import { ForgotpasswordComponent } from './forgotpassword/forgotpassword.component';
import { ResetpasswordComponent } from './resetpassword/resetpassword.component';
import { CreateresumeComponent } from './createresume/createresume.component';
import { PublicGuard } from '../../common/auth/public.guard';

export default [
   { path: 'access', component: AccessComponent },
    { path: 'error', component: ErrorComponent },
    { path: 'login', component: LoginComponent ,canActivate: [PublicGuard]},
    { path: 'signup', component: SignupComponent,canActivate: [PublicGuard] },
    { path: 'verification', component: VerficationComponent,canActivate: [PublicGuard] },
    {path:'forgot-password',component:ForgotpasswordComponent,canActivate: [PublicGuard]},
    {path:'reset-password',component:ResetpasswordComponent,canActivate: [PublicGuard]}
] as Routes;
