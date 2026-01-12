import { inject, Injectable } from '@angular/core';
import { Collaborator, CollaboratorRole } from '../models/collaborator.model';
import { ApiService } from './api.service';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CollaboratorService {
  private apiService = inject(ApiService);

  async getCollaborators(): Promise<Collaborator[]> {
    try {
      const response = await firstValueFrom(
        this.apiService.get<Collaborator[]>('/users')
      );
      
      if (response.status === 'success' && response.data) {
        // Converter para o formato esperado pelo frontend
        return response.data.map(user => ({
          id: user.id,
          name: user.name,
          role: user.role as CollaboratorRole,
          email: user.email,
          avatar: user.avatar,
        }));
      }
      
      return [];
    } catch (error) {
      console.error('Erro ao buscar colaboradores:', error);
      throw error;
    }
  }

  async getCollaboratorsByRole(role: CollaboratorRole): Promise<Collaborator[]> {
    try {
      const roleParam = role.toUpperCase();
      const response = await firstValueFrom(
        this.apiService.get<Collaborator[]>(`/users?role=${roleParam}`)
      );
      
      if (response.status === 'success' && response.data) {
        return response.data.map(user => ({
          id: user.id,
          name: user.name,
          role: user.role as CollaboratorRole,
          email: user.email,
          avatar: user.avatar,
        }));
      }
      
      return [];
    } catch (error) {
      console.error('Erro ao buscar colaboradores por role:', error);
      throw error;
    }
  }
  
  async getCollaboratorById(id: string): Promise<Collaborator | undefined> {
    try {
      const response = await firstValueFrom(
        this.apiService.get<Collaborator>(`/users/${id}`)
      );
      
      if (response.status === 'success' && response.data) {
        const user = response.data;
        return {
          id: user.id,
          name: user.name,
          role: user.role as CollaboratorRole,
          email: user.email,
          avatar: user.avatar,
        };
      }
      
      return undefined;
    } catch (error) {
      console.error('Erro ao buscar colaborador:', error);
      throw error;
    }
  }

  async addCollaborator(collaborator: Omit<Collaborator, 'id'>): Promise<Collaborator> {
    try {
      console.log('📤 [CollaboratorService] Criando colaborador');
      const createData = {
        nomeCompleto: collaborator.name,
        email: collaborator.email,
        password: collaborator.password!,
        role: collaborator.role.toUpperCase(),
        // Avatar padrão será definido pelo backend se não fornecido
        avatarUrl: collaborator.avatar || 'https://picsum.photos/id/241/100/100',
      };
      
      console.log('📤 [CollaboratorService] Payload de criação:', JSON.stringify(createData, null, 2));
      
      const response = await firstValueFrom(
        this.apiService.post<Collaborator>('/users', createData)
      );
      
      if (response.status === 'success' && response.data) {
        const user = response.data;
        return {
          id: user.id,
          name: user.name,
          role: user.role as CollaboratorRole,
          email: user.email,
          avatar: user.avatar,
        };
      }
      
      throw new Error(response.message || 'Erro ao criar colaborador');
    } catch (error) {
      console.error('Erro ao criar colaborador:', error);
      throw error;
    }
  }

  async updateCollaborator(updatedCollaborator: Collaborator): Promise<Collaborator> {
    try {
      console.log('📤 [CollaboratorService] Atualizando colaborador:', updatedCollaborator.id);
      const { id, password, avatar, ...updateData } = updatedCollaborator;
      
      const updatePayload: any = {
        nomeCompleto: updateData.name,
        email: updateData.email,
        role: updateData.role.toUpperCase(),
      };
      
      // Não enviar avatarUrl se não for fornecido ou se for o padrão
      // O avatar é gerenciado separadamente através do sistema de upload
      if (password) {
        updatePayload.password = password;
      }
      
      console.log('📤 [CollaboratorService] Payload de atualização:', JSON.stringify(updatePayload, null, 2));
      
      const response = await firstValueFrom(
        this.apiService.patch<Collaborator>(`/users/${id}`, updatePayload)
      );
      
      if (response.status === 'success' && response.data) {
        const user = response.data;
        return {
          id: user.id,
          name: user.name,
          role: user.role as CollaboratorRole,
          email: user.email,
          avatar: user.avatar,
        };
      }
      
      throw new Error(response.message || 'Erro ao atualizar colaborador');
    } catch (error) {
      console.error('Erro ao atualizar colaborador:', error);
      throw error;
    }
  }

  async deleteCollaborator(id: string): Promise<void> {
    try {
      const response = await firstValueFrom(
        this.apiService.delete(`/users/${id}`)
      );
      
      if (response.status !== 'success') {
        throw new Error(response.message || 'Erro ao excluir colaborador');
      }
    } catch (error) {
      console.error('Erro ao excluir colaborador:', error);
      throw error;
    }
  }
}
