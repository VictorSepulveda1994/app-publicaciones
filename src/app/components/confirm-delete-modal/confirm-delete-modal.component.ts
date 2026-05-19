import { Component, Input } from '@angular/core';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  ModalController
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-confirm-delete-modal',
  standalone: true,
  imports: [IonButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar],
  templateUrl: './confirm-delete-modal.component.html',
  styleUrl: './confirm-delete-modal.component.scss'
})
export class ConfirmDeleteModalComponent {
  @Input() publicationTitle = '';

  constructor(private readonly modalController: ModalController) {}

  cancel(): void {
    void this.modalController.dismiss(false, 'cancel');
  }

  confirm(): void {
    void this.modalController.dismiss(true, 'confirm');
  }
}
