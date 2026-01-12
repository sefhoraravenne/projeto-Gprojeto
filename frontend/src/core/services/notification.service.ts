import { Injectable } from '@angular/core';
import Swal, { SweetAlertIcon } from 'sweetalert2';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private showToast(icon: SweetAlertIcon, title: string) {
    const Toast = Swal.mixin({
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.onmouseenter = Swal.stopTimer;
        toast.onmouseleave = Swal.resumeTimer;
      },
      customClass: {
        popup: 'swal-custom-popup',
        title: 'swal-custom-title'
      },
      color: '#f9fafb',
      background: '#1f2937'
    });
    Toast.fire({ icon, title });
  }

  success(message: string) {
    this.showToast('success', message);
  }

  error(message: string) {
    this.showToast('error', message);
  }

  async confirm(
    title: string = 'Você tem certeza?',
    text: string = 'Esta ação não pode ser revertida!',
    confirmButtonText: string = 'Sim, prossiga!'
  ): Promise<boolean> {
    const result = await Swal.fire({
      title,
      text,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText,
      cancelButtonText: 'Cancelar',
      customClass: {
        popup: 'swal-custom-popup',
        title: 'swal-custom-title',
        confirmButton: 'swal-custom-confirm-button',
        cancelButton: 'swal-custom-cancel-button'
      },
      color: '#f9fafb',
      background: '#1f2937'
    });
    return result.isConfirmed;
  }
}
