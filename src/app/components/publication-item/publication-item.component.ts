import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  IonButton,
  IonIcon,
  IonImg,
  IonItem
} from '@ionic/angular/standalone';

import { Publication } from '../../models/publication.model';
import { PublicationDatePipe } from '../../pipes/publication-date.pipe';

@Component({
  selector: 'app-publication-item',
  standalone: true,
  imports: [IonButton, IonIcon, IonImg, IonItem, PublicationDatePipe],
  templateUrl: './publication-item.component.html',
  styleUrl: './publication-item.component.scss'
})
export class PublicationItemComponent {
  @Input({ required: true }) publication!: Publication;
  @Output() deleteRequested = new EventEmitter<Publication>();

  requestDelete(): void {
    this.deleteRequested.emit(this.publication);
  }
}
