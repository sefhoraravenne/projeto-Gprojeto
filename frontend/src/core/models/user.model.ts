export type UserRole = 'GESTOR' | 'COMERCIAL';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}
