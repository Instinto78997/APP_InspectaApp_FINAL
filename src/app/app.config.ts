import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  addOutline,
  alertCircleOutline,
  arrowForwardOutline,
  cameraOutline,
  checkmarkOutline,
  clipboardOutline,
  eyeOffOutline,
  eyeOutline,
  imageOutline,
  personCircleOutline,
  trashOutline,
} from 'ionicons/icons';
import { routes } from './app.routes';
import { authInterceptor } from './auth.interceptor';

addIcons({
  addOutline,
  alertCircleOutline,
  arrowForwardOutline,
  cameraOutline,
  checkmarkOutline,
  clipboardOutline,
  eyeOffOutline,
  eyeOutline,
  imageOutline,
  personCircleOutline,
  trashOutline,
});

export const appConfig: ApplicationConfig = {
  providers: [provideIonicAngular(), provideRouter(routes), provideHttpClient(withInterceptors([authInterceptor]))],
};
