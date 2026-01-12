import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Project } from '../../core/models/project.model';
import { Client } from '../../core/models/client.model';
import { Collaborator } from '../../core/models/collaborator.model';
import { ProjectService } from '../../core/services/project.service';
import { ClientService } from '../../core/services/client.service';
import { CollaboratorService } from '../../core/services/collaborator.service';
import { NotificationService } from '../../core/services/notification.service';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import { ProjectFormComponent } from '../project-form/project-form.component';
import { BrDatePipe } from '../../shared/pipes/br-date.pipe';
import { BrCurrencyPipe } from '../../shared/pipes/br-currency.pipe';
import { AuthService } from '../../auth/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { filter, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

interface ProjectViewModel extends Project {
  clientName: string;
  managerName: string;
  commercialName: string;
}

@Component({
  selector: 'app-project-list',
  templateUrl: './project-list.component.html',
  imports: [ModalComponent, ProjectFormComponent, BrDatePipe, BrCurrencyPipe, CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectListComponent implements OnInit, OnDestroy {
  private projectService = inject(ProjectService);
  private clientService = inject(ClientService);
  private collaboratorService = inject(CollaboratorService);
  private notificationService = inject(NotificationService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  private destroy$ = new Subject<void>();

  allProjects = signal<ProjectViewModel[]>([]);
  clients = signal<Client[]>([]);
  isLoading = signal(true);
  isModalOpen = signal(false);
  selectedProject = signal<Project | null>(null);
  modalTitle = signal('Adicionar Projeto');
  
  filterClientId = signal<string | null>(null);

  currentUser = this.authService.currentUser;
  isGestor = computed(() => this.authService.hasRole(['GESTOR']));

  filteredProjects = computed(() => {
    const projects = this.allProjects();
    const filterId = this.filterClientId();
    console.log('🔍 [ProjectList] filteredProjects computed:', {
      totalProjects: projects.length,
      filterId,
      filterIdType: typeof filterId,
      filtered: filterId ? projects.filter(p => p.clientId === filterId).length : projects.length
    });
    // Se filterId for null, undefined, string vazia ou string "null", retornar todos
    if (!filterId || filterId === '' || filterId === 'null') {
      console.log('🔍 [ProjectList] Sem filtro - retornando todos os projetos');
      return projects;
    }
    const filtered = projects.filter(p => p.clientId === filterId);
    console.log('🔍 [ProjectList] Com filtro - retornando', filtered.length, 'projetos');
    return filtered;
  });

  ngOnInit() {
    console.log('🚀 [ProjectList] Component inicializado');
    this.loadData();
    
    // Reload data when navigating to this route
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe((event: NavigationEnd) => {
        console.log('🧭 [ProjectList] Navegação detectada:', event.url);
        if (event.url.includes('/projects') || event.urlAfterRedirects.includes('/projects')) {
          console.log('🔄 [ProjectList] Recarregando dados após navegação...');
          this.loadData();
        }
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  async loadData() {
    console.log('🔄 [ProjectList] Iniciando carregamento de dados...');
    this.isLoading.set(true);
    try {
      console.log('📥 [ProjectList] Buscando projetos, clientes e colaboradores...');
      const [projects, clients, collaborators] = await Promise.all([
        this.projectService.getProjects(),
        this.clientService.getClients('active'),
        this.collaboratorService.getCollaborators(),
      ]);

      console.log('📊 [ProjectList] Dados recebidos:', {
        projects: projects.length,
        clients: clients.length,
        collaborators: collaborators.length
      });

      if (projects.length > 0) {
        console.log('📋 [ProjectList] Primeiro projeto recebido:', JSON.stringify(projects[0], null, 2));
      }

      const projectViewModels = projects.map(p => {
        const viewModel = {
          ...p,
          clientName: p.clientName || clients.find(c => c.id === p.clientId)?.name || 'N/A',
          managerName: p.managerName || collaborators.find(c => c.id === p.managerId)?.name || 'N/A',
          commercialName: p.commercialName || collaborators.find(c => c.id === p.commercialId)?.name || 'N/A',
        };
        console.log('🔄 [ProjectList] ViewModel criado:', JSON.stringify(viewModel, null, 2));
        return viewModel;
      });

      console.log('✅ [ProjectList] ViewModels criados:', projectViewModels.length);

      const user = this.currentUser();
      console.log('👤 [ProjectList] Usuário atual:', user?.role, 'ID:', user?.id, 'É gestor?', this.isGestor());
      
      // O backend já filtra automaticamente por gestor/comercial, então apenas configurar os dados recebidos
      if(this.isGestor()) {
        console.log('👔 [ProjectList] Configurando como GESTOR - projetos já filtrados pelo backend');
        this.allProjects.set(projectViewModels);
        // Filtrar clientes que têm projetos com este gestor
        const gestorClientIds = new Set(projectViewModels.map(p => p.clientId));
        const gestorClients = clients.filter(c => gestorClientIds.has(c.id));
        console.log('👔 [ProjectList] Clientes do gestor:', gestorClients.length);
        this.clients.set(gestorClients);
      } else if (user?.role === 'COMERCIAL') {
        console.log('💼 [ProjectList] Configurando como COMERCIAL - projetos já filtrados pelo backend');
        this.allProjects.set(projectViewModels);
        const userClientIds = new Set(projectViewModels.map(p => p.clientId));
        this.clients.set(clients.filter(c => userClientIds.has(c.id)));
      }
      
      console.log('✅ [ProjectList] Dados configurados. Total de projetos:', this.allProjects().length);
      if (this.allProjects().length > 0) {
        console.log('📋 [ProjectList] Primeiro projeto configurado:', JSON.stringify(this.allProjects()[0], null, 2));
        console.log('💰 [ProjectList] Budget do primeiro projeto:', this.allProjects()[0].budget);
        console.log('👤 [ProjectList] ClientName do primeiro projeto:', this.allProjects()[0].clientName);
        console.log('👔 [ProjectList] ManagerName do primeiro projeto:', this.allProjects()[0].managerName);
        console.log('💼 [ProjectList] CommercialName do primeiro projeto:', this.allProjects()[0].commercialName);
      }
      
      // Forçar detecção de mudanças
      this.cdr.markForCheck();
    } catch (error) {
      console.error('❌ [ProjectList] Erro ao carregar dados:', error);
      this.notificationService.error('Falha ao carregar dados.');
    } finally {
      this.isLoading.set(false);
      console.log('🏁 [ProjectList] Carregamento finalizado');
      this.cdr.markForCheck();
    }
  }
  
  onFilterChange(value: string | null) {
    console.log('🔍 [ProjectList] Filtro alterado - valor recebido:', value, 'tipo:', typeof value);
    // Garantir que null, undefined, string vazia ou "null" sejam tratados como null
    const filterValue = (value === '' || value === 'null' || value === null || value === undefined) ? null : value;
    console.log('🔍 [ProjectList] Filtro processado:', filterValue);
    this.filterClientId.set(filterValue);
    this.cdr.markForCheck();
  }

  openModal(project: Project | null = null) {
    if (project) {
      this.selectedProject.set(project);
      this.modalTitle.set('Editar Projeto');
    } else {
      this.selectedProject.set(null);
      this.modalTitle.set('Adicionar Projeto');
    }
    this.isModalOpen.set(true);
  }

  closeModal() {
    console.log('🚪 [ProjectList] Fechando modal...');
    this.isModalOpen.set(false);
    this.selectedProject.set(null);
    console.log('✅ [ProjectList] Modal fechado, selectedProject resetado');
  }

  onFormSaved(success: boolean) {
    console.log('✅ [ProjectList] FormSaved event - success:', success);
    if (success) {
      console.log('🔄 [ProjectList] Recarregando dados e fechando modal...');
      this.closeModal();
      this.loadData();
      console.log('✅ [ProjectList] Modal fechado e dados recarregados');
    }
  }

  async deleteProject(project: Project) {
    const confirmed = await this.notificationService.confirm(
      'Excluir Projeto?',
      `Você realmente deseja excluir o projeto "${project.name}"?`
    );
    if (confirmed) {
      try {
        await this.projectService.deleteProject(project.id);
        this.notificationService.success('Projeto excluído com sucesso!');
        this.loadData();
      } catch (error) {
        this.notificationService.error('Falha ao excluir projeto.');
        console.error(error);
      }
    }
  }
}
