import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonImg,
  IonInput,
  IonItem,
  IonLabel,
  IonNote,
  IonTextarea,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';

import { PhotoService } from '../../services/photo.service';
import { PublicationStorageService } from '../../services/publication-storage.service';

@Component({
  selector: 'app-publication-form-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonBackButton,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonIcon,
    IonImg,
    IonInput,
    IonItem,
    IonLabel,
    IonNote,
    IonTextarea,
    IonTitle,
    IonToolbar
  ],
  templateUrl: './publication-form-page.component.html',
  styleUrl: './publication-form-page.component.scss'
})
export class PublicationFormPageComponent {
  readonly publicationForm = this.formBuilder.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(5)]],
    description: ['', [Validators.required, Validators.minLength(20)]],
    imageUrl: ['', [Validators.required]]
  });

  saving = false;
  photoError = '';

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly photoService: PhotoService,
    private readonly publicationStorage: PublicationStorageService,
    private readonly router: Router
  ) {}

  get title() {
    return this.publicationForm.controls.title;
  }

  get description() {
    return this.publicationForm.controls.description;
  }

  get imageUrl() {
    return this.publicationForm.controls.imageUrl;
  }

  async takePhoto(): Promise<void> {
    this.photoError = '';

    try {
      const photo = await this.photoService.capturePhoto();
      if (photo) {
        this.imageUrl.setValue(photo);
        this.imageUrl.markAsTouched();
      }
    } catch {
      this.photoError = 'No se pudo capturar la foto. Intenta nuevamente o revisa los permisos de cámara.';
    }
  }

  async savePublication(): Promise<void> {
    this.publicationForm.markAllAsTouched();

    if (this.publicationForm.invalid || this.saving) {
      return;
    }

    this.saving = true;
    await this.publicationStorage.addPublication(this.publicationForm.getRawValue());
    await this.router.navigateByUrl('/');
  }
}
