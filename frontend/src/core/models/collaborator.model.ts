export type CollaboratorRole = 'GESTOR' | 'COMERCIAL';

export interface Collaborator {
  id: string;
  name: string;
  role: CollaboratorRole;
  email: string;
  password?: string;
  avatar: string;
}
