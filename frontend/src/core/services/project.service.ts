import { inject, Injectable } from '@angular/core';
import { Project } from '../models/project.model';
import { ApiService } from './api.service';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private apiService = inject(ApiService);
  
  async getProjects(): Promise<Project[]> {
    try {
      console.log('📤 [ProjectService] Buscando projetos...');
      const response = await firstValueFrom(
        this.apiService.get<Project[]>('/projects')
      );
      
      console.log('📥 [ProjectService] Resposta recebida:', JSON.stringify(response, null, 2));
      
      if (response.status === 'success' && response.data) {
        console.log('✅ [ProjectService] Projetos retornados:', response.data.length);
        if (response.data.length > 0) {
          console.log('📋 [ProjectService] Primeiro projeto:', JSON.stringify(response.data[0], null, 2));
        }
        return response.data;
      }
      
      console.warn('⚠️ [ProjectService] Resposta sem dados ou status diferente de success');
      return [];
    } catch (error) {
      console.error('❌ [ProjectService] Erro ao buscar projetos:', error);
      throw error;
    }
  }

  async getProjectById(id: string): Promise<Project | undefined> {
    try {
      const response = await firstValueFrom(
        this.apiService.get<Project>(`/projects/${id}`)
      );
      
      if (response.status === 'success' && response.data) {
        return response.data;
      }
      
      return undefined;
    } catch (error) {
      console.error('Erro ao buscar projeto:', error);
      throw error;
    }
  }
  
  async getProjectsByClientId(clientId: string): Promise<Project[]> {
    try {
      console.log('📤 [ProjectService] Buscando projetos do cliente:', clientId);
      const response = await firstValueFrom(
        this.apiService.get<Project[]>(`/projects/${clientId}/related`)
      );
      
      console.log('📥 [ProjectService] Resposta recebida:', JSON.stringify(response, null, 2));
      
      if (response.status === 'success' && response.data) {
        console.log('✅ [ProjectService] Projetos relacionados retornados:', response.data.length);
        if (response.data.length > 0) {
          console.log('📋 [ProjectService] Primeiro projeto relacionado:', JSON.stringify(response.data[0], null, 2));
        }
        return response.data;
      }
      
      console.warn('⚠️ [ProjectService] Resposta sem dados ou status diferente de success');
      return [];
    } catch (error) {
      console.error('❌ [ProjectService] Erro ao buscar projetos do cliente:', error);
      throw error;
    }
  }

  async addProject(project: Omit<Project, 'id'>): Promise<Project> {
    try {
      const response = await firstValueFrom(
        this.apiService.post<Project>('/projects', project)
      );
      
      if (response.status === 'success' && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Erro ao criar projeto');
    } catch (error) {
      console.error('Erro ao criar projeto:', error);
      throw error;
    }
  }

  async updateProject(updatedProject: Project): Promise<Project> {
    try {
      const { id, ...updateData } = updatedProject;
      const response = await firstValueFrom(
        this.apiService.patch<Project>(`/projects/${id}`, updateData)
      );
      
      if (response.status === 'success' && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Erro ao atualizar projeto');
    } catch (error) {
      console.error('Erro ao atualizar projeto:', error);
      throw error;
    }
  }

  async deleteProject(id: string): Promise<void> {
    try {
      const response = await firstValueFrom(
        this.apiService.delete(`/projects/${id}`)
      );
      
      if (response.status !== 'success') {
        throw new Error(response.message || 'Erro ao excluir projeto');
      }
    } catch (error) {
      console.error('Erro ao excluir projeto:', error);
      throw error;
    }
  }
}
