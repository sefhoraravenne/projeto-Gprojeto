import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../auth/auth.service';
import { AvatarService } from '../../../core/services/avatar.service';
import { NotificationService } from '../../../core/services/notification.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent {
  authService = inject(AuthService);
  avatarService = inject(AvatarService);
  notificationService = inject(NotificationService);
  isMobileMenuOpen = signal(false);

  user = this.authService.currentUser;
  isGestor = computed(() => this.authService.hasRole(['GESTOR']));

  navLinks = [
    { path: '/projects', label: 'Projetos', roles: ['GESTOR', 'COMERCIAL'] },
    { path: '/clients', label: 'Clientes', roles: ['GESTOR', 'COMERCIAL'] },
    { path: '/collaborators', label: 'Colaboradores', roles: ['GESTOR'] },
  ];

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(val => !val);
  }

  logout() {
    this.authService.logout();
  }

  async onAvatarClick() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/jpeg,image/jpg,image/png,image/gif,image/webp';
    input.onchange = async (event: any) => {
      const file = event.target.files[0];
      if (file) {
        try {
          const maxSize = 5 * 1024 * 1024; // 5MB
          if (file.size > maxSize) {
            this.notificationService.error('Arquivo muito grande. Tamanho máximo: 5MB');
            return;
          }

          const avatarUrl = await this.avatarService.uploadAvatar(file);
          const currentUser = this.user();
          if (currentUser) {
            this.authService.currentUser.set({
              ...currentUser,
              avatar: avatarUrl,
            });
            this.notificationService.success('Avatar atualizado com sucesso!');
          }
        } catch (error: any) {
          this.notificationService.error(error.message || 'Erro ao fazer upload do avatar');
        }
      }
    };
    input.click();
  }
}
