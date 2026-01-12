import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { Client } from '../../core/models/client.model';
import { Collaborator } from '../../core/models/collaborator.model';
import { ClientService } from '../../core/services/client.service';
import { CollaboratorService } from '../../core/services/collaborator.service';
import { NotificationService } from '../../core/services/notification.service';
import { BrDatePipe } from '../../shared/pipes/br-date.pipe';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-inactive-clients',
  templateUrl: './inactive-clients.component.html',
  imports: [BrDatePipe, RouterLink, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InactiveClientsComponent implements OnInit {
  private clientService = inject(ClientService);
  private collaboratorService = inject(CollaboratorService);
  private notificationService = inject(NotificationService);
  private authService = inject(AuthService);

  clients = signal<Client[]>([]);
  commercials = signal<Collaborator[]>([]);
  isLoading = signal(true);
  
  currentUser = this.authService.currentUser;
  isGestor = computed(() => this.authService.hasRole(['GESTOR']));

  ngOnInit() {
    this.loadData();
  }

  async loadData() {
    this.isLoading.set(true);
    try {
      const allCommercials = await this.collaboratorService.getCollaboratorsByRole('COMERCIAL');
      this.commercials.set(allCommercials);
      
      // O backend agora filtra automaticamente os clientes baseado no papel do usuário
      // Para COMERCIAL, retorna apenas clientes relacionados (direta ou indiretamente)
      // Para GESTOR, retorna todos os clientes
      const allClients = await this.clientService.getClients('inactive');
      this.clients.set(allClients);
    } catch (error) {
      this.notificationService.error('Falha ao carregar clientes inativos.');
      console.error(error);
    } finally {
      this.isLoading.set(false);
    }
  }

  getCommercialName(id: string): string {
    return this.commercials().find(c => c.id === id)?.name || 'N/A';
  }
  
  async activateClient(client: Client) {
    const confirmed = await this.notificationService.confirm(
      'Ativar Cliente?',
      `Você realmente deseja reativar ${client.name}?`,
      'Sim, reativar!'
    );
    if (confirmed) {
      try {
        await this.clientService.setClientStatus(client.id, true);
        this.notificationService.success('Cliente reativado com sucesso!');
        this.loadData();
      } catch (error) {
        this.notificationService.error('Falha ao reativar cliente.');
        console.error(error);
      }
    }
  }
}
