import { HTTP_INTERCEPTORS, provideHttpClient, withFetch, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { ApplicationConfig } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter, withEnabledBlockingInitialNavigation, withInMemoryScrolling } from '@angular/router';
import Aura from '@primeng/themes/aura';
import { providePrimeNG } from 'primeng/config';
import { appRoutes } from './app.routes';
import { ConfirmationService, MessageService } from 'primeng/api';
import { HttpInterceptorService } from './app/core/services/http-interceptor.service';

export const appConfig: ApplicationConfig = {
    providers: [
        provideRouter(
            appRoutes,
            withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
            withEnabledBlockingInitialNavigation()
        ),

        provideHttpClient(
            withFetch(),
            withInterceptorsFromDi()   // ✅ Pull interceptors from DI
        ),

        provideAnimationsAsync(),

        providePrimeNG({ theme: { preset: Aura, options: { darkModeSelector: '.app-dark' } } }),
        MessageService,           // ✅ Needed for global toast messages
        ConfirmationService,       // ✅ Needed for PrimeNG confirm popup

        {
            provide: HTTP_INTERCEPTORS,  // ✅ IMPORTANT
            useClass: HttpInterceptorService,
            multi: true
        }
    ]
};
