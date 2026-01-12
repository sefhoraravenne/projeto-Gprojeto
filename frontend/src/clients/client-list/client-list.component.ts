import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { Client } from '../../core/models/client.model';
import { ClientService } from '../../core/services/client.service';
import { NotificationService } from '../../core/services/notification.service';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import { ClientFormComponent } from '../client-form/client-form.component';
import { BrDatePipe } from '../../shared/pipes/br-date.pipe';
import { Router, RouterLink } from '@angular/router';
import { Collaborator } from '../../core/models/collaborator.model';
import { CollaboratorService } from '../../core/services/collaborator.service';
import { AuthService } from '../../auth/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-client-list',
  templateUrl: './client-list.component.html',
  imports: [ModalComponent, ClientFormComponent, BrDatePipe, RouterLink, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientListComponent implements OnInit {
  private clientService = inject(ClientService);
  private collaboratorService = inject(CollaboratorService);
  private notificationService = inject(NotificationService);
  private authService = inject(AuthService);
  private router = inject(Router);

  clients = signal<Client[]>([]);
  commercials = signal<Collaborator[]>([]);
  isLoading = signal(true);
  isModalOpen = signal(false);
  selectedClient = signal<Client | null>(null);
  modalTitle = signal('Adicionar Cliente');
  
  currentUser = this.authService.currentUser;
  isGestor = computed(() => this.authService.hasRole(['GESTOR']));

  ngOnInit() {
    this.loadData();
  }

  async loadData() {
    this.isLoading.set(true);
    try {
      const user = this.currentUser();
      const allCommercials = await this.collaboratorService.getCollaboratorsByRole('COMERCIAL');
      this.commercials.set(allCommercials);
      
      // O backend agora filtra automaticamente os clientes baseado no papel do usuário
      // Para COMERCIAL, retorna apenas clientes relacionados (direta ou indiretamente)
      // Para GESTOR, retorna todos os clientes
      const allClients = await this.clientService.getClients('active');
      this.clients.set(allClients);

    } catch (error) {
      this.notificationService.error('Falha ao carregar dados.');
      console.error(error);
    } finally {
      this.isLoading.set(false);
    }
  }

  getCommercialName(id: string): string {
    return this.commercials().find(c => c.id === id)?.name || 'N/A';
  }

  openModal(client: Client | null = null) {
    if (client) {
      this.selectedClient.set(client);
      this.modalTitle.set('Editar Cliente');
    } else {
      this.selectedClient.set(null);
      this.modalTitle.set('Adicionar Cliente');
    }
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
    this.selectedClient.set(null);
  }

  onFormSaved(success: boolean) {
    if (success) {
      this.loadData();
      this.closeModal();
    }
  }

  async deactivateClient(client: Client) {
    const confirmed = await this.notificationService.confirm(
      'Desativar Cliente?',
      `Você realmente deseja desativar ${client.name}?`
    );
    if (confirmed) {
      try {
        await this.clientService.setClientStatus(client.id, false);
        this.notificationService.success('Cliente desativado com sucesso!');
        this.loadData();
      } catch (error) {
        this.notificationService.error('Falha ao desativar cliente.');
        console.error(error);
      }
    }
  }

  viewClientDetails(client: Client) {
    this.router.navigate(['/clients', client.id]);
  }
}
