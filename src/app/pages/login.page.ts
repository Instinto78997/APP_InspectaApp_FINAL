import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController, ToastController, IonContent, IonCard, IonCardContent, IonInput, IonButton, IonIcon, IonText } from '@ionic/angular';
import { IonInputPasswordToggle } from '@ionic/angular/ion-input-password-toggle';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonCard, IonCardContent, IonInput, IonInputPasswordToggle, IonButton, IonIcon, IonText],
  template: `
    <ion-content class="login" [fullscreen]="true">
      <main class="login-shell">
        <header class="login-brand">
          <span class="accent-rule" aria-hidden="true"></span>
          <h1>Inspecciones con evidencia</h1>
          <p>Documenta cada visita con claridad y confianza.</p>
        </header>
        <ion-card class="login-card">
          <ion-card-content>
            <h2>Bienvenido</h2>
            <p class="login-intro">Ingresa a tu cuenta para continuar</p>
            <form #form="ngForm" (ngSubmit)="submit()">
              <label for="login-email">Correo electrónico</label>
              <ion-input id="login-email" class="login-input" name="email" type="email" inputmode="email"
                autocomplete="username" placeholder="nombre@empresa.com" [(ngModel)]="email"
                required email #correo="ngModel"></ion-input>
              <ion-text class="field-error" *ngIf="correo.invalid && correo.touched">Ingresa un correo válido.</ion-text>
              <label for="login-password">Contraseña</label>
              <ion-input id="login-password" class="login-input" name="password" type="password"
                  autocomplete="current-password" placeholder="Tu contraseña" [(ngModel)]="password"
                  required minlength="6" #pass="ngModel">
                <ion-input-password-toggle slot="end" showIcon="eye-outline" hideIcon="eye-off-outline"></ion-input-password-toggle>
              </ion-input>
              <ion-text class="field-error" *ngIf="pass.invalid && pass.touched">Mínimo 6 caracteres.</ion-text>
              <ion-button expand="block" type="submit" [disabled]="form.invalid">
                Entrar <ion-icon name="arrow-forward-outline" slot="end"></ion-icon>
              </ion-button>
            </form>
          </ion-card-content>
        </ion-card>
      </main>
    </ion-content>
  `,
  styles: [`
    .login { --background: #D6C7C2; }
    .login-shell { box-sizing: border-box; display: flex; flex-direction: column; justify-content: center; width: min(100%, 560px); min-height: 100%; margin: 0 auto; padding: 30px 22px; }
    .login-brand { padding: 8px 4px 26px; color: #2B2426; }
    .accent-rule { display: block; width: 56px; height: 5px; margin-bottom: 22px; border-radius: 4px; background: #B08D57; }
    .login-brand h1 { max-width: 440px; margin: 0; color: #2B2426; font-size: clamp(34px, 9vw, 42px); font-weight: 750; line-height: 1.08; letter-spacing: -1.4px; }
    .login-brand p { max-width: 380px; margin: 14px 0 0; color: #514649; font-size: 16px; line-height: 1.45; }
    .login-card { --background: #2B2426; margin: 0; border: 1px solid #B08D57; border-radius: 22px; color: #FFFFFF; box-shadow: 0 12px 30px #2B242633; }
    .login-card ion-card-content { padding: 26px 24px 28px; }
    .login-card h2 { margin: 0; color: #FFFFFF; font-size: 24px; font-weight: 700; }
    .login-intro { margin: 7px 0 22px; color: #D6C7C2; font-size: 15px; }
    .login-card label { display: block; margin: 18px 0 7px; color: #F5EFEC; font-size: 14px; font-weight: 700; }
    .login-input { --background: #F5EFEC; --color: #2B2426; --placeholder-color: #66595B; --placeholder-opacity: 1; --padding-start: 14px; min-height: 52px; border: 1px solid #B08D57; border-radius: 10px; font-size: 16px; }
    .login-input ion-input-password-toggle { --color: #5A0F1B; }
    .field-error { display: block; margin-top: 6px; color: #F2B7B7; font-size: 12px; }
    .login-card ion-button { --background: #8C2430; --background-activated: #5A0F1B; --color: #FFFFFF; --border-radius: 12px; height: 52px; margin-top: 26px; font-weight: 700; letter-spacing: .5px; }
    .login-card ion-button ion-icon { color: #FFFFFF; }
    @media (max-height: 700px) { .login-shell { justify-content: flex-start; padding-top: 20px; } .login-brand { padding-bottom: 18px; } .login-brand h1 { font-size: 32px; } }
  `],
})
export class LoginPage {
  email = '';
  password = '';
  private auth = inject(AuthService);
  private router = inject(Router);
  private loading = inject(LoadingController);
  private toast = inject(ToastController);

  async submit(): Promise<void> {
    const loader = await this.loading.create({ message: 'Validando acceso…' });
    await loader.present();
    try {
      await this.auth.login(this.email.trim(), this.password);
      await this.router.navigateByUrl('/home', { replaceUrl: true });
    } catch (error: any) {
      const message = error?.error?.message || 'No se pudo iniciar sesión. Verifica la conexión y los datos.';
      const toast = await this.toast.create({ message, duration: 3000, color: 'danger' });
      await toast.present();
    } finally {
      await loader.dismiss();
    }
  }
}
