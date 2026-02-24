import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';

import { NotificacionService } from '../../../services/notificacion-service'

@Component({
  selector: 'app-toast-component',
  imports: [CommonModule],
  templateUrl: './toast-component.html',
  styleUrl: './toast-component.css',
})
export class ToastComponent {
  public notification = inject(NotificacionService);
}
