import { Routes } from '@angular/router';
import { Dashboard } from './app/pages/dashboard/dashboard';
import { Documentation } from './app/pages/documentation/documentation';
import { Landing } from './app/pages/landing/landing';
import { Notfound } from './app/pages/notfound/notfound';
import { MainLayoutComponent } from './app/layout/main-layout/main-layout.component';

import { AuthGuard } from './app/common/auth/auth-guard';
import { CreateresumeComponent } from './app/pages/auth/createresume/createresume.component';
import { ResumecreateComponent } from './app/pages/resumebuilder/resumecreate/resumecreate.component';
import { ProfilebuilderComponent } from './app/pages/dashboard/profilebuilder/profilebuilder.component';
import { ClientmanagementComponent } from './app/pages/dashboard/clientmanagement/clientmanagement.component';
import { AddnewclientComponent } from './app/pages/dashboard/addnewclient/addnewclient.component';
import { ClientreportsComponent } from './app/pages/dashboard/clientreports/clientreports.component';
import { ReportTemplateComponent } from './app/pages/dashboard/report-template/report-template.component';
import { CampaignreportsComponent } from './app/pages/dashboard/campaignreports/campaignreports.component';
import { OnboardingInviteComponent } from './app/pages/dashboard/onboarding-invite-component/onboarding-invite-component.component';
import { ClientonboardingComponent } from './app/pages/dashboard/clientonboarding/clientonboarding.component';
import { TaskWorkflowComponent } from './app/pages/dashboard/task-workflow/task-workflow.component';


export const appRoutes: Routes = [
    {
        path: '',
        component: MainLayoutComponent,
        children: [
            { path: '', component: Dashboard,canActivate: [AuthGuard] },
            { path: 'uikit', loadChildren: () => import('./app/pages/uikit/uikit.routes') },
            { path: 'docum entation', component: Documentation },
            { path: 'pages', loadChildren: () => import('./app/pages/pages.routes') },
            { path: 'create/resume', component: ResumecreateComponent,},
            { path: 'dashboard/client-management', component: ClientmanagementComponent,canActivate: [AuthGuard] },
            { path: 'dashboard/reports', component: ClientreportsComponent,canActivate: [AuthGuard] },
             { path: 'dashboard/templates', component: ReportTemplateComponent,canActivate: [AuthGuard] },
             { path: 'dashboard/campaignreports', component: CampaignreportsComponent,canActivate: [AuthGuard] },
             { path: 'dashboard/client-onboarding', component: ClientonboardingComponent,canActivate: [AuthGuard] },
             { path: 'dashboard/task', component: TaskWorkflowComponent,canActivate: [AuthGuard] },


        ]
    },
    { path: 'landing', component: Landing },
    { path: 'notfound', component: Notfound },
    { path: 'auth', loadChildren: () => import('./app/pages/auth/auth.routes') },
    { path: '**', redirectTo: '/notfound' }
];
