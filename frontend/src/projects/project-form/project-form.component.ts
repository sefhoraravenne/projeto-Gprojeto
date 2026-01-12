import { ChangeDetectionStrategy, Component, effect, inject, input, OnInit, output, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Project } from '../../core/models/project.model';
import { Client } from '../../core/models/client.model';
import { Collaborator } from '../../core/models/collaborator.model';
import { ProjectService } from '../../core/services/project.service';
import { ClientService } from '../../core/services/client.service';
import { CollaboratorService } from '../../core/services/collaborator.service';
import { NotificationService } from '../../core/services/notification.service';
import { CommonModule } from '@angular/common';

export const dateRangeValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const startControl = control.get('startDate');
  const endControl = control.get('endDate');
  if (!startControl?.value || !endControl?.value) {
    return null;
  }
  
  // Parse dates considering São Paulo timezone
  const startParts = startControl.value.split('-').map((p: string) => parseInt(p, 10));
  const startDate = new Date(startParts[0], startParts[1] - 1, startParts[2]);
  startDate.setHours(0, 0, 0, 0);

  const endParts = endControl.value.split('-').map((p: string) => parseInt(p, 10));
  const endDate = new Date(endParts[0], endParts[1] - 1, endParts[2]);
  endDate.setHours(0, 0, 0, 0);

  return startDate > endDate ? { dateRange: true } : null;
};

@Component({
  selector: 'app-project-form',
  templateUrl: './project-form.component.html',
  imports: [ReactiveFormsModule, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectFormComponent implements OnInit {
  private fb: FormBuilder = inject(FormBuilder);
  private projectService = inject(ProjectService);
  private clientService = inject(ClientService);
  private collaboratorService = inject(CollaboratorService);
  private notificationService = inject(NotificationService);

  project = input<Project | null>();
  formSaved = output<boolean>();

  isLoading = signal(false);
  clients = signal<Client[]>([]);
  managers = signal<Collaborator[]>([]);
  commercials = signal<Collaborator[]>([]);

  projectForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    details: ['', [Validators.required, Validators.maxLength(200)]],
    clientId: [null as string | null, Validators.required],
    managerId: [null as string | null, Validators.required],
    commercialId: [null as string | null, Validators.required],
    startDate: ['', Validators.required],
    endDate: ['', Validators.required],
    budget: [null as number | null, [Validators.required, Validators.min(0.01)]],
  }, { validators: dateRangeValidator });

  constructor() {
    effect(() => {
      const proj = this.project();
      console.log('🔄 [ProjectForm] Effect triggered - project:', proj ? proj.id : 'null');
      if(proj) {
         const formattedStartDate = proj.startDate.split('T')[0];
         const formattedEndDate = proj.endDate.split('T')[0];
         console.log('📝 [ProjectForm] Preenchendo formulário com projeto:', proj.id);
         this.projectForm.patchValue({...proj, startDate: formattedStartDate, endDate: formattedEndDate });
      } else {
        console.log('🧹 [ProjectForm] Projeto é null, resetando formulário');
        this.projectForm.reset({
          name: '',
          details: '',
          clientId: null,
          managerId: null,
          commercialId: null,
          startDate: '',
          endDate: '',
          budget: null,
        });
      }
    });
  }

  ngOnInit() {
    this.loadFormData();
  }
  
  private toUtcNoon(dateString: string): string {
    const parts = dateString.split('-').map(p => parseInt(p, 10));
    const utcDate = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2], 12));
    return utcDate.toISOString();
  }

  async loadFormData() {
    try {
      const [clients, managers, commercials] = await Promise.all([
        this.clientService.getClients('active'),
        this.collaboratorService.getCollaboratorsByRole('GESTOR'),
        this.collaboratorService.getCollaboratorsByRole('COMERCIAL'),
      ]);
      this.clients.set(clients);
      this.managers.set(managers);
      this.commercials.set(commercials);
    } catch (error) {
      this.notificationService.error('Falha ao carregar dados do formulário.');
    }
  }

  async onSubmit() {
    if (this.projectForm.invalid) {
      this.notificationService.error('Formulário inválido. Verifique os campos.');
      return;
    }

    this.isLoading.set(true);
    const formValue = this.projectForm.value;
    
    const projectData = {
      name: formValue.name!,
      details: formValue.details!,
      clientId: String(formValue.clientId!),
      managerId: String(formValue.managerId!),
      commercialId: String(formValue.commercialId!),
      startDate: this.toUtcNoon(formValue.startDate!),
      endDate: this.toUtcNoon(formValue.endDate!),
      budget: formValue.budget!,
    };

    try {
      console.log('💾 [ProjectForm] Salvando projeto...', projectData);
      if (this.project()) {
        console.log('🔄 [ProjectForm] Atualizando projeto existente:', this.project()!.id);
        await this.projectService.updateProject({ id: this.project()!.id, ...projectData });
        this.notificationService.success('Projeto atualizado com sucesso!');
      } else {
        console.log('➕ [ProjectForm] Criando novo projeto');
        await this.projectService.addProject(projectData);
        this.notificationService.success('Projeto adicionado com sucesso!');
      }
      console.log('✅ [ProjectForm] Projeto salvo com sucesso, limpando formulário...');
      this.projectForm.reset();
      console.log('🧹 [ProjectForm] Formulário limpo');
      this.formSaved.emit(true);
    } catch (error) {
      console.error('❌ [ProjectForm] Erro ao salvar projeto:', error);
      this.notificationService.error('Falha ao salvar projeto.');
      this.formSaved.emit(false);
    } finally {
      this.isLoading.set(false);
    }
  }
}
