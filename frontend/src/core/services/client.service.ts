import { inject, Injectable } from '@angular/core';
import { Client } from '../models/client.model';
import { ApiService } from './api.service';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ClientService {
  private apiService = inject(ApiService);

  async getClients(filter: 'active' | 'inactive' | 'all' = 'all'): Promise<Client[]> {
    try {
      const response = await firstValueFrom(
        this.apiService.get<Client[]>(`/clients?filter=${filter}`)
      );
      
      if (response.status === 'success' && response.data) {
        return response.data;
      }
      
      return [];
    } catch (error) {
      console.error('Erro ao buscar clientes:', error);
      throw error;
    }
  }

  async getClientById(id: string): Promise<Client | undefined> {
    try {
      const response = await firstValueFrom(
        this.apiService.get<Client>(`/clients/${id}`)
      );
      
      if (response.status === 'success' && response.data) {
        return response.data;
      }
      
      return undefined;
    } catch (error) {
      console.error('Erro ao buscar cliente:', error);
      throw error;
    }
  }

  async addClient(client: Omit<Client, 'id'>): Promise<Client> {
    try {
      const response = await firstValueFrom(
        this.apiService.post<Client>('/clients', client)
      );
      
      if (response.status === 'success' && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Erro ao criar cliente');
    } catch (error) {
      console.error('Erro ao criar cliente:', error);
      throw error;
    }
  }

  async updateClient(updatedClient: Client): Promise<Client> {
    try {
      const { id, ...updateData } = updatedClient;
      const response = await firstValueFrom(
        this.apiService.patch<Client>(`/clients/${id}`, updateData)
      );
      
      if (response.status === 'success' && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Erro ao atualizar cliente');
    } catch (error) {
      console.error('Erro ao atualizar cliente:', error);
      throw error;
    }
  }

  async setClientStatus(id: string, active: boolean): Promise<Client> {
    try {
      const endpoint = active ? `/clients/${id}/activate` : `/clients/${id}/deactivate`;
      const response = await firstValueFrom(
        this.apiService.patch<Client>(endpoint, {})
      );
      
      if (response.status === 'success' && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Erro ao alterar status do cliente');
    } catch (error) {
      console.error('Erro ao alterar status do cliente:', error);
      throw error;
    }
  }
}
