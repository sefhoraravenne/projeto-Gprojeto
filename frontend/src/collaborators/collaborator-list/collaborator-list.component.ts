import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { Collaborator } from '../../core/models/collaborator.model';
import { CollaboratorService } from '../../core/services/collaborator.service';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import { CollaboratorFormComponent } from '../collaborator-form/collaborator-form.component';
import { NotificationService } from '../../core/services/notification.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-collaborator-list',
  templateUrl: './collaborator-list.component.html',
  imports: [ModalComponent, CollaboratorFormComponent, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CollaboratorListComponent implements OnInit {
  private collaboratorService = inject(CollaboratorService);
  private notificationService = inject(NotificationService);

  collaborators = signal<Collaborator[]>([]);
  isLoading = signal(true);
  isModalOpen = signal(false);
  selectedCollaborator = signal<Collaborator | null>(null);
  modalTitle = signal('Adicionar Colaborador');

  ngOnInit() {
    this.loadCollaborators();
  }

  async loadCollaborators() {
    this.isLoading.set(true);
    try {
      const collaborators = await this.collaboratorService.getCollaborators();
      this.collaborators.set(collaborators);
    } catch (error) {
      this.notificationService.error('Falha ao carregar colaboradores.');
      console.error(error);
    } finally {
      this.isLoading.set(false);
    }
  }

  openModal(collaborator: Collaborator | null = null) {
    if (collaborator) {
      this.selectedCollaborator.set(collaborator);
      this.modalTitle.set('Editar Colaborador');
    } else {
      this.selectedCollaborator.set(null);
      this.modalTitle.set('Adicionar Colaborador');
    }
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onFormSaved(success: boolean) {
    if (success) {
      this.loadCollaborators();
      this.closeModal();
    }
  }

  async deleteCollaborator(collaborator: Collaborator) {
    const confirmed = await this.notificationService.confirm(
      'Excluir Colaborador?',
      `Você realmente deseja excluir ${collaborator.name}?`
    );
    if (confirmed) {
      try {
        await this.collaboratorService.deleteCollaborator(collaborator.id);
        this.notificationService.success('Colaborador excluído com sucesso!');
        this.loadCollaborators();
      } catch (error) {
        this.notificationService.error('Falha ao excluir colaborador.');
        console.error(error);
      }
    }
  }
}
