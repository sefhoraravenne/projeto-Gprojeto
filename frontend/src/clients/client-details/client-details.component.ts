import { ChangeDetectionStrategy, Component, inject, OnInit, signal, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Client } from '../../core/models/client.model';
import { Project } from '../../core/models/project.model';
import { ClientService } from '../../core/services/client.service';
import { ProjectService } from '../../core/services/project.service';
import { NotificationService } from '../../core/services/notification.service';
import { BrDatePipe } from '../../shared/pipes/br-date.pipe';
import { BrCurrencyPipe } from '../../shared/pipes/br-currency.pipe';
import { CollaboratorService } from '../../core/services/collaborator.service';
import { CommonModule } from '@angular/common';

interface ProjectViewModel extends Project {
  managerName: string;
  commercialName: string;
}

@Component({
  selector: 'app-client-details',
  templateUrl: './client-details.component.html',
  imports: [RouterLink, BrDatePipe, BrCurrencyPipe, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private clientService = inject(ClientService);
  private projectService = inject(ProjectService);
  private collaboratorService = inject(CollaboratorService);
  private notificationService = inject(NotificationService);
  private cdr = inject(ChangeDetectorRef);

  client = signal<Client | null>(null);
  projects = signal<ProjectViewModel[]>([]);
  commercialManagerName = signal<string>('');
  isLoading = signal(true);

  ngOnInit() {
    this.loadData();
  }

  async loadData() {
    console.log('🔄 [ClientDetails] Iniciando carregamento de dados...');
    this.isLoading.set(true);
    const clientId = this.route.snapshot.paramMap.get('id');
    console.log('📋 [ClientDetails] ClientId:', clientId);
    if (clientId) {
      try {
        const client = await this.clientService.getClientById(clientId);
        console.log('👤 [ClientDetails] Cliente encontrado:', JSON.stringify(client, null, 2));
        if (client) {
          this.client.set(client);
          const [projects, commercialManager, allCollaborators] = await Promise.all([
            this.projectService.getProjectsByClientId(clientId),
            this.collaboratorService.getCollaboratorById(client.commercialManagerId),
            this.collaboratorService.getCollaborators()
          ]);
          
          console.log('📊 [ClientDetails] Dados recebidos:', {
            projects: projects.length,
            commercialManager: commercialManager?.name,
            collaborators: allCollaborators.length
          });

          if (projects.length > 0) {
            console.log('📋 [ClientDetails] Primeiro projeto recebido:', JSON.stringify(projects[0], null, 2));
          }
          
          const projectViewModels = projects.map(p => {
            const viewModel = {
              ...p,
              managerName: p.managerName || allCollaborators.find(c => c.id === p.managerId)?.name || 'N/A',
              commercialName: p.commercialName || allCollaborators.find(c => c.id === p.commercialId)?.name || 'N/A',
            };
            console.log('🔄 [ClientDetails] ViewModel criado:', JSON.stringify(viewModel, null, 2));
            return viewModel;
          });

          console.log('✅ [ClientDetails] ViewModels criados:', projectViewModels.length);
          this.projects.set(projectViewModels);
          this.commercialManagerName.set(commercialManager?.name || 'N/A');
          this.cdr.markForCheck();
        } else {
          console.error('❌ [ClientDetails] Cliente não encontrado');
          this.notificationService.error('Cliente não encontrado.');
        }
      } catch (error) {
        console.error('❌ [ClientDetails] Erro ao carregar detalhes:', error);
        this.notificationService.error('Falha ao carregar detalhes do cliente.');
      } finally {
        this.isLoading.set(false);
        this.cdr.markForCheck();
      }
    }
  }
}
