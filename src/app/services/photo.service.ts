import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Injectable({ providedIn: 'root' })
export class PhotoService {
  async capturePhoto(): Promise<string | null> {
    const photo = await Camera.getPhoto({
      quality: 85,
      allowEditing: false,
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Camera,
      promptLabelHeader: 'Foto de la publicación',
      promptLabelPhoto: 'Tomar foto',
      promptLabelPicture: 'Usar galería'
    });

    return photo.dataUrl ?? null;
  }
}
