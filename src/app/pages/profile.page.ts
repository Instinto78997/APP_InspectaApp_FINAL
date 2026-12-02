import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastController, IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonCard, IonCardContent, IonInput, IonButton, IonLabel, IonSpinner } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { ApiService } from '../services/api.service';
import { Profile } from '../models';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonCard, IonCardContent, IonInput, IonButton, IonLabel, IonSpinner],
  templateUrl: './profile.page.html',
  styleUrl: './profile.page.scss',
})
export class ProfilePage {
  data: Profile = { id: 0, fullName: '', email: '', studentId: '', phone: '', role: '', zone: '' };
  loading = true;
  private auth = inject(AuthService);
  private api = inject(ApiService);
  private router = inject(Router);
  private toast = inject(ToastController);
  private changeDetector = inject(ChangeDetectorRef);

  async ionViewWillEnter(): Promise<void> { await this.loadProfile(); }

  async loadProfile(): Promise<void> {
    this.loading = true;
    try {
      this.data = { ...await this.auth.profile() };
    } catch {
      await this.notify('No se pudo cargar el perfil', 'danger');
    } finally {
      this.loading = false;
      this.changeDetector.detectChanges();
    }
  }

  async save(): Promise<void> {
    try {
      this.data = await firstValueFrom(this.api.updateProfile(this.data));
      this.changeDetector.detectChanges();
      await this.notify('Perfil actualizado');
    } catch {
      await this.notify('No se pudo guardar el perfil', 'danger');
    }
  }

  async logout(): Promise<void> {
    await this.auth.logout();
    await this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  private async notify(message: string, color = 'success'): Promise<void> {
    const toast = await this.toast.create({ message, duration: 2400, color });
    await toast.present();
  }
}
