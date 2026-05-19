import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'publicationDate',
  standalone: true
})
export class PublicationDatePipe implements PipeTransform {
  transform(value: string): string {
    const date = new Date(value);

    if (!value?.trim() || Number.isNaN(date.getTime())) {
      return 'no disponible';
    }

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }
}
