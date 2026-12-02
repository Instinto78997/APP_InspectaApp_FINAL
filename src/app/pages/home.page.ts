import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon,
  IonSearchbar, IonSegment, IonSegmentButton, IonLabel, IonRefresher, IonRefresherContent,
  IonCard, IonCardContent, IonChip, IonFab, IonFabButton, IonSpinner, IonText,
} from '@ionic/angular';
import { ApiService } from '../services/api.service';
import { AuthService } from '../services/auth.service';
import { PhotoService } from '../services/photo.service';
import { Inspection, Profile } from '../models';

@Component({
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
    IonButton, IonIcon, IonSearchbar, IonSegment, IonSegmentButton, IonLabel, IonRefresher,
    IonRefresherContent, IonCard, IonCardContent, IonChip, IonFab, IonFabButton, IonSpinner, IonText,
  ],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage {
  private api = inject(ApiService);
  private auth = inject(AuthService);
  private photoService = inject(PhotoService);
  private changeDetector = inject(ChangeDetectorRef);
  private router = inject(Router);
  items: Inspection[] = [];
  shown: Inspection[] = [];
  profile: Profile | null = null;
  status = 'Todas';
  query = '';
  loading = false;
  error = '';
  lastFour = '2200';
  private failedPhotoIds = new Set<string>();
  photoSources: Record<string, string> = {};

  async ionViewWillEnter(): Promise<void> {
    try {
      this.profile = await this.auth.profile();
      this.lastFour = (this.profile.studentId || '202302200').slice(-4);
    } catch {}
    await this.load();
  }

  async load(): Promise<void> {
    this.loading = true;
    this.error = '';
    try {
      this.items = await this.api.inspections().toPromise() || [];
      this.failedPhotoIds.clear();
      this.photoSources = {};
      this.filter();
      void this.loadPhotoPreviews(this.items);
    } catch {
      this.error = 'No fue posible conectar con el backend.';
    } finally {
      this.loading = false;
    }
  }

  filter(): void {
    const query = this.query.toLowerCase().trim();
    this.shown = this.items.filter(item =>
      (this.status === 'Todas' || item.status === this.status) &&
      (!query || item.siteName.toLowerCase().includes(query) || item.code.toLowerCase().includes(query)),
    );
  }

  async refresh(event: any): Promise<void> {
    await this.load();
    event.target.complete();
  }

  open(item: Inspection): void { void this.router.navigate(['/detalle', item.id]); }
  goProfile(): void { void this.router.navigateByUrl('/perfil'); }
  create(event: Event): void { event.stopPropagation(); void this.router.navigateByUrl('/nueva'); }
  photoUrl(url: string): string {
    const absoluteUrl = url.startsWith('http') ? url : url.replace('/api', '');
    return absoluteUrl + (absoluteUrl.includes('?') ? '&' : '?') + 'v=2';
  }
  private async loadPhotoPreviews(items: Inspection[]): Promise<void> {
    await Promise.all(items.map(async item => {
      const photo = item.photos?.[0];
      if (!photo) return;
      const key = String(photo.id);
      try { this.photoSources[key] = await this.photoService.loadAsDataUrl(photo.url); }
      catch (error) { console.error('Could not load inspection photo', photo.url, error); this.failedPhotoIds.add(key); }
    }));
    this.changeDetector.detectChanges();
  }
  isPhotoFailed(id: number | string): boolean { return this.failedPhotoIds.has(String(id)); }
  markPhotoFailed(id: number | string): void { this.failedPhotoIds.add(String(id)); }
}
