import { ChangeDetectionStrategy, Component, effect, inject, input, OnInit, output, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { Client } from '../../core/models/client.model';
import { ClientService } from '../../core/services/client.service';
import { NotificationService } from '../../core/services/notification.service';
import { Collaborator } from '../../core/models/collaborator.model';
import { CollaboratorService } from '../../core/services/collaborator.service';
import { CommonModule } from '@angular/common';

function notFutureDateValidator(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: any } | null => {
    if (!control.value) {
      return null;
    }
    
    // Get today's date in São Paulo timezone
    const now = new Date();
    const saoPauloDate = new Date(now.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
    const today = new Date(saoPauloDate.getFullYear(), saoPauloDate.getMonth(), saoPauloDate.getDate());
    today.setHours(0, 0, 0, 0);
    
    // Parse date as São Paulo timezone by splitting and re-constructing
    const parts = control.value.split('-').map((p: string) => parseInt(p, 10));
    const controlDate = new Date(parts[0], parts[1] - 1, parts[2]);
    controlDate.setHours(0, 0, 0, 0);

    return controlDate > today ? { futureDate: { value: control.value } } : null;
  };
}


@Component({
  selector: 'app-client-form',
  templateUrl: './client-form.component.html',
  imports: [ReactiveFormsModule, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientFormComponent implements OnInit {
  private fb: FormBuilder = inject(FormBuilder);
  private clientService = inject(ClientService);
  private collaboratorService = inject(CollaboratorService);
  private notificationService = inject(NotificationService);

  client = input<Client | null>();
  formSaved = output<boolean>();

  isLoading = signal(false);
  commercials = signal<Collaborator[]>([]);

  clientForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    commercialManagerId: [null as string | null, Validators.required],
    entryDate: ['', [Validators.required, notFutureDateValidator()]],
    active: [true],
  });
  
  constructor() {
    effect(() => {
      const client = this.client();
      if(client) {
         const formattedDate = client.entryDate.split('T')[0];
         this.clientForm.patchValue({...client, entryDate: formattedDate});
      } else {
        this.clientForm.reset({ active: true, entryDate: new Date().toISOString().split('T')[0] });
      }
    });
  }

  ngOnInit() {
    this.loadCommercials();
  }

  private toUtcNoon(dateString: string): string {
    const parts = dateString.split('-').map(p => parseInt(p, 10));
    const utcDate = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2], 12));
    return utcDate.toISOString();
  }

  async loadCommercials() {
    try {
      const commercials = await this.collaboratorService.getCollaboratorsByRole('COMERCIAL');
      this.commercials.set(commercials);
    } catch (error) {
      this.notificationService.error('Falha ao carregar gerentes comerciais.');
    }
  }

  async onSubmit() {
    if (this.clientForm.invalid) {
      this.notificationService.error('Formulário inválido. Verifique os campos.');
      return;
    }

    this.isLoading.set(true);
    const formValue = this.clientForm.value;
    const entryDate = this.toUtcNoon(formValue.entryDate!);

    try {
      if (this.client()) {
        const updatedClient: Client = {
          id: this.client()!.id,
          name: formValue.name!,
          commercialManagerId: String(formValue.commercialManagerId!),
          entryDate,
          active: formValue.active!,
        };
        await this.clientService.updateClient(updatedClient);
        this.notificationService.success('Cliente atualizado com sucesso!');
      } else {
        const newClient = {
          name: formValue.name!,
          commercialManagerId: String(formValue.commercialManagerId!),
          entryDate,
          active: formValue.active!,
        };
        await this.clientService.addClient(newClient);
        this.notificationService.success('Cliente adicionado com sucesso!');
      }
      this.formSaved.emit(true);
    } catch (error) {
      this.notificationService.error('Falha ao salvar cliente.');
      console.error(error);
      this.formSaved.emit(false);
    } finally {
      this.isLoading.set(false);
    }
  }
}
