import { Injectable, signal } from '@angular/core';

export type NotificationType = 'success' | 'error' | 'info';

@Injectable({
  providedIn: 'root',
})
export class NotificacionService {
  message = signal<string | null>(null);
  type = signal<NotificationType>('info');

  show(msg: string, type: NotificationType = 'success') {
    this.message.set(msg);
    this.type.set(type);

    setTimeout(() => {
      this.message.set(null);
    }, 3000);
  }
}
