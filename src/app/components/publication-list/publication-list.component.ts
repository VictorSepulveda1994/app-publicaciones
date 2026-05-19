import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonItem, IonLabel, IonList, IonText } from '@ionic/angular/standalone';

import { Publication } from '../../models/publication.model';
import { PublicationItemComponent } from '../publication-item/publication-item.component';

@Component({
  selector: 'app-publication-list',
  standalone: true,
  imports: [CommonModule, IonItem, IonLabel, IonList, IonText, PublicationItemComponent],
  templateUrl: './publication-list.component.html',
  styleUrl: './publication-list.component.scss'
})
export class PublicationListComponent {
  @Input({ required: true }) publications: Publication[] = [];
  @Output() deleteRequested = new EventEmitter<Publication>();

  trackByPublicationId(_: number, publication: Publication): string {
    return publication.id;
  }
}
