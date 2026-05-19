import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { BehaviorSubject } from 'rxjs';

import { Publication } from '../models/publication.model';

const STORAGE_KEY = 'peor-es-nada-publications';

@Injectable({ providedIn: 'root' })
export class PublicationStorageService {
  private readonly publicationsSubject = new BehaviorSubject<Publication[]>([]);
  readonly publications$ = this.publicationsSubject.asObservable();

  async loadPublications(): Promise<void> {
    const { value } = await Preferences.get({ key: STORAGE_KEY });
    const shouldNormalizeStoredData = Boolean(value);
    const publications = value
      ? this.normalizePublications(JSON.parse(value) as Partial<Publication>[])
      : this.getInitialPublications();
    this.publicationsSubject.next(publications);

    if (!value || shouldNormalizeStoredData) {
      await this.persist(publications);
    }
  }

  async addPublication(publication: Omit<Publication, 'id' | 'createdAt'>): Promise<void> {
    const newPublication: Publication = {
      ...publication,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };

    await this.persist([newPublication, ...this.publicationsSubject.value]);
  }

  async deletePublication(publicationId: string): Promise<void> {
    const updatedPublications = this.publicationsSubject.value.filter(
      (publication) => publication.id !== publicationId
    );

    await this.persist(updatedPublications);
  }

  private async persist(publications: Publication[]): Promise<void> {
    this.publicationsSubject.next(publications);
    await Preferences.set({ key: STORAGE_KEY, value: JSON.stringify(publications) });
  }

  private getInitialPublications(): Publication[] {
    return [
      {
        id: 'welcome-1',
        title: 'Bienvenida comunitaria',
        description: 'Primera publicación de ejemplo para la comunidad Peor es Nada.',
        imageUrl: 'https://picsum.photos/seed/peor-es-nada-1/300/220',
        createdAt: new Date().toISOString()
      },
      {
        id: 'welcome-2',
        title: 'Actividad vecinal',
        description: 'Imagen de referencia para mostrar cómo se verá una publicación guardada.',
        imageUrl: 'https://picsum.photos/seed/peor-es-nada-2/300/220',
        createdAt: new Date(Date.now() - 86_400_000).toISOString()
      }
    ];
  }

  private normalizePublications(publications: Partial<Publication>[]): Publication[] {
    return publications.map((publication) => ({
      id: publication.id ?? crypto.randomUUID(),
      title: publication.title ?? 'Publicación sin título',
      description: publication.description ?? '',
      imageUrl: publication.imageUrl ?? '',
      createdAt: this.getValidDateOrToday(publication.createdAt)
    }));
  }

  private getValidDateOrToday(value: string | undefined): string {
    const date = new Date(value ?? '');

    if (!value?.trim() || Number.isNaN(date.getTime())) {
      return new Date().toISOString();
    }

    return value;
  }
}
