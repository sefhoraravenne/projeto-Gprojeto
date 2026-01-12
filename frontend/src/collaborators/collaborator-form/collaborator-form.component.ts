import { ChangeDetectionStrategy, Component, effect, inject, input, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Collaborator, CollaboratorRole } from '../../core/models/collaborator.model';
import { CollaboratorService } from '../../core/services/collaborator.service';
import { NotificationService } from '../../core/services/notification.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-collaborator-form',
  templateUrl: './collaborator-form.component.html',
  imports: [ReactiveFormsModule, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CollaboratorFormComponent {
  private fb: FormBuilder = inject(FormBuilder);
  private collaboratorService = inject(CollaboratorService);
  private notificationService = inject(NotificationService);

  collaborator = input<Collaborator | null>();
  formSaved = output<boolean>();

  isLoading = signal(false);
  isEditMode = signal(false);
  roles: CollaboratorRole[] = ['GESTOR', 'COMERCIAL'];

  collaboratorForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    role: ['' as CollaboratorRole, Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.minLength(6)]],
  });
  
  constructor() {
    effect(() => {
      const collab = this.collaborator();
      this.isEditMode.set(!!collab);
      if(collab) {
        this.collaboratorForm.patchValue(collab);
        this.collaboratorForm.get('password')?.setValidators([Validators.minLength(6)]); // Password not required, but if present, must be valid
        this.collaboratorForm.get('password')?.updateValueAndValidity();
      } else {
        this.collaboratorForm.reset();
        this.collaboratorForm.get('password')?.setValidators([Validators.required, Validators.minLength(6)]);
        this.collaboratorForm.get('password')?.updateValueAndValidity();
      }
    });
  }

  async onSubmit() {
    if (this.collaboratorForm.invalid) {
      this.notificationService.error('Formulário inválido. Verifique os campos.');
      return;
    }

    this.isLoading.set(true);
    const formValue = this.collaboratorForm.value;

    try {
      if (this.collaborator()) {
        const updatedCollaborator: Collaborator = {
          id: this.collaborator()!.id,
          name: formValue.name!,
          role: formValue.role!,
          email: formValue.email!,
          avatar: this.collaborator()!.avatar, // Manter avatar atual
          // Only update password if a new one is provided
          ...(formValue.password && { password: formValue.password })
        };
        await this.collaboratorService.updateCollaborator(updatedCollaborator);
        this.notificationService.success('Colaborador atualizado com sucesso!');
      } else {
        const newCollaborator = {
          name: formValue.name!,
          role: formValue.role!,
          email: formValue.email!,
          password: formValue.password!,
          avatar: 'https://picsum.photos/id/241/100/100', // Avatar padrão
        };
        await this.collaboratorService.addCollaborator(newCollaborator);
        this.notificationService.success('Colaborador adicionado com sucesso!');
      }
      this.formSaved.emit(true);
    } catch (error) {
      this.notificationService.error('Falha ao salvar colaborador.');
      console.error(error);
      this.formSaved.emit(false);
    } finally {
      this.isLoading.set(false);
    }
  }
}
