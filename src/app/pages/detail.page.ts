import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ToastController, IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonCard, IonCardContent, IonChip, IonButton, IonIcon, IonModal, IonSpinner } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { ApiService } from '../services/api.service';
import { PhotoService } from '../services/photo.service';
import { Inspection } from '../models';

@Component({
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonCard, IonCardContent, IonChip, IonButton, IonIcon, IonModal, IonSpinner],
  templateUrl: './detail.page.html',
  styleUrl: './detail.page.scss',
})
export class DetailPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private api = inject(ApiService);
  private photoService = inject(PhotoService);
  private alerts = inject(AlertController);
  private toast = inject(ToastController);
  private changeDetector = inject(ChangeDetectorRef);
  item: Inspection | null = null;
  loading = true;
  loadError = 'No se pudo cargar la inspección.';
  large = '';
  failedPhotos = new Set<string>();
  photoSources: Record<string, string> = {};

  async ionViewWillEnter(): Promise<void> {
    this.loading = true;
    this.item = null;
    this.loadError = 'No se pudo cargar la inspección.';
    this.failedPhotos.clear();
    this.photoSources = {};
    this.changeDetector.detectChanges();
    const id = this.route.snapshot.paramMap.get('id');
    try {
      if (!id) throw new Error('Falta el identificador de la inspección.');
      this.item = await firstValueFrom(this.api.inspection(id));
      await Promise.all(this.item.photos.map(async photo => {
        try { this.photoSources[photo.url] = await this.photoService.loadAsDataUrl(photo.url); }
        catch (error) { console.error('Could not load inspection photo', photo.url, error); this.failedPhotos.add(photo.url); }
      }));
    } catch (error: any) {
      console.error('Could not load inspection detail', error);
      this.loadError = error?.error?.message || (error?.status === 404
        ? 'No se encontró esta inspección.'
        : 'No fue posible cargarla. Comprueba tu conexión e inténtalo de nuevo.');
      const toast = await this.toast.create({ message: this.loadError, duration: 2500, color: 'warning' });
      await toast.present();
    } finally {
      this.loading = false;
      this.changeDetector.detectChanges();
    }
  }

  hasPhotoFailed(url: string): boolean { return this.failedPhotos.has(url); }
  photoSource(url: string): string | undefined { return this.photoSources[url]; }
  markPhotoFailed(url: string): void { this.failedPhotos.add(url); }
  back(): void { void this.router.navigateByUrl('/home'); }
  zoom(url: string): void { this.large = this.photoSources[url] || ''; }

  async confirmDelete(): Promise<void> {
    const alert = await this.alerts.create({
      header: 'Eliminar inspección',
      message: 'Esta acción también elimina sus fotografías.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'destructive', handler: () => this.delete() },
      ],
    });
    await alert.present();
  }

  async delete(): Promise<void> {
    if (!this.item) return;
    try {
      await firstValueFrom(this.api.deleteInspection(this.item.id));
      const toast = await this.toast.create({ message: 'Inspección eliminada', duration: 2000, color: 'success' });
      await toast.present();
      this.back();
    } catch {
      const toast = await this.toast.create({ message: 'No se pudo eliminar', duration: 2200, color: 'danger' });
      await toast.present();
    }
  }
}
