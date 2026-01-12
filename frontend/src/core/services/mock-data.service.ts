import { Injectable, signal } from '@angular/core';
import { Collaborator } from '../models/collaborator.model';
import { Client } from '../models/client.model';
import { Project } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class MockDataService {
  collaborators = signal<Collaborator[]>([
    { id: 1, name: 'Ana Pereira', role: 'Gestor', email: 'gestor@email.com', password: '123', avatar: 'https://picsum.photos/id/237/100/100' },
    { id: 2, name: 'Carlos Souza', role: 'Comercial', email: 'comercial@email.com', password: '123', avatar: 'https://picsum.photos/id/238/100/100' },
    { id: 3, name: 'Mariana Costa', role: 'Gestor', email: 'mariana.costa@email.com', password: '123', avatar: 'https://picsum.photos/id/239/100/100' },
    { id: 4, name: 'João Silva', role: 'Comercial', email: 'joao.silva@email.com', password: '123', avatar: 'https://picsum.photos/id/240/100/100' }
  ]);

  clients = signal<Client[]>([
    { id: 1, name: 'Tech Solutions', commercialManagerId: 2, entryDate: '2023-01-15T12:00:00.000Z', active: true },
    { id: 2, name: 'Inova Corp', commercialManagerId: 4, entryDate: '2022-11-20T12:00:00.000Z', active: true },
    { id: 3, name: 'Future Systems', commercialManagerId: 2, entryDate: '2023-05-10T12:00:00.000Z', active: false },
    { id: 4, name: 'Global Connect', commercialManagerId: 4, entryDate: '2023-08-01T12:00:00.000Z', active: true }
  ]);

  projects = signal<Project[]>([
    { id: 1, name: 'Sistema de E-commerce', details: 'Desenvolvimento completo de uma plataforma de vendas online B2C.', clientId: 1, managerId: 1, commercialId: 2, startDate: '2024-02-01T12:00:00.000Z', endDate: '2024-08-01T12:00:00.000Z', budget: 150000 },
    { id: 2, name: 'Aplicativo Mobile de Saúde', details: 'App para iOS e Android para monitoramento de saúde e bem-estar.', clientId: 2, managerId: 3, commercialId: 4, startDate: '2024-03-15T12:00:00.000Z', endDate: '2024-10-15T12:00:00.000Z', budget: 250000 },
    { id: 3, name: 'Plataforma de IA', details: 'Plataforma de análise de dados com Machine Learning para o setor financeiro.', clientId: 4, managerId: 1, commercialId: 4, startDate: '2024-05-20T12:00:00.000Z', endDate: '2024-12-20T12:00:00.000Z', budget: 320000 },
  ]);
}
