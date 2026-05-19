import { AsyncPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonTitle,
  IonToolbar,
  ModalController
} from '@ionic/angular/standalone';

import { ConfirmDeleteModalComponent } from '../../components/confirm-delete-modal/confirm-delete-modal.component';
import { PublicationListComponent } from '../../components/publication-list/publication-list.component';
import { Publication } from '../../models/publication.model';
import { PublicationStorageService } from '../../services/publication-storage.service';

@Component({
  selector: 'app-publications-page',
  standalone: true,
  imports: [
    AsyncPipe,
    RouterLink,
    IonContent,
    IonFab,
    IonFabButton,
    IonHeader,
    IonIcon,
    IonTitle,
    IonToolbar,
    PublicationListComponent
  ],
  templateUrl: './publications-page.component.html',
  styleUrl: './publications-page.component.scss'
})
export class PublicationsPageComponent implements OnInit {
  readonly publications$ = this.publicationStorage.publications$;

  constructor(
    private readonly publicationStorage: PublicationStorageService,
    private readonly modalController: ModalController
  ) {}

  ngOnInit(): void {
    void this.publicationStorage.loadPublications();
  }

  async confirmDelete(publication: Publication): Promise<void> {
    const modal = await this.modalController.create({
      component: ConfirmDeleteModalComponent,
      componentProps: { publicationTitle: publication.title }
    });

    await modal.present();
    const { data, role } = await modal.onDidDismiss<boolean>();

    if (role === 'confirm' && data) {
      await this.publicationStorage.deletePublication(publication.id);
    }
  }
}
