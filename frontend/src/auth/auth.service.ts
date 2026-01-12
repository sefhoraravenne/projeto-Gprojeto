import { Injectable, signal, effect, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { User, UserRole } from '../core/models/user.model';
import { ApiService, ApiResponse } from '../core/services/api.service';
import { NotificationService } from '../core/services/notification.service';

const USER_STORAGE_KEY = 'project_manager_user';
const TOKEN_STORAGE_KEY = 'access_token';

interface LoginResponse {
  accessToken: string;
  user: User;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private router = inject(Router);
  private apiService = inject(ApiService);
  private notificationService = inject(NotificationService);

  currentUser = signal<User | null>(null);
  
  isLoggedIn = computed(() => this.currentUser() !== null);

  constructor() {
    this.loadUserFromStorage();
    effect(() => {
      const user = this.currentUser();
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
        localStorage.removeItem(TOKEN_STORAGE_KEY);
      }
    });
  }

  private loadUserFromStorage() {
    try {
      const userJson = localStorage.getItem(USER_STORAGE_KEY);
      const token = localStorage.getItem(TOKEN_STORAGE_KEY);
      
      if (userJson && token) {
        try {
          const user = JSON.parse(userJson);
          this.currentUser.set(user);
        } catch (error) {
          console.error('Erro ao carregar usuário do storage:', error);
          // Limpar dados inválidos sem fazer logout (evita loop)
          localStorage.removeItem(USER_STORAGE_KEY);
          localStorage.removeItem(TOKEN_STORAGE_KEY);
        }
      }
    } catch (error) {
      console.error('Erro ao acessar localStorage:', error);
    }
  }

  async login(email: string, password: string): Promise<User | null> {
    console.log('🔐 [AuthService] Iniciando login...', { email });
    try {
      console.log('📤 [AuthService] Enviando requisição para API...');
      const response = await this.apiService.post<LoginResponse>('/auth/login', {
        email,
        password,
      }).toPromise();
      console.log('📥 [AuthService] Resposta recebida:', response);

      if (response?.status === 'success' && response.data) {
        console.log('✅ [AuthService] Login bem-sucedido, salvando token...');
        localStorage.setItem(TOKEN_STORAGE_KEY, response.data.accessToken);
        console.log('💾 [AuthService] Token salvo no localStorage');
        
        // Converter role para o formato esperado pelo frontend
        const user: User = {
          ...response.data.user,
          role: response.data.user.role as UserRole,
        };
        
        console.log('👤 [AuthService] Usuário configurado:', user);
        this.currentUser.set(user);
        console.log('🧭 [AuthService] Navegando para dashboard...');
        this.router.navigate(['/']);
        return user;
      }
      
      console.log('❌ [AuthService] Resposta inválida:', response);
      this.currentUser.set(null);
      return null;
    } catch (error: any) {
      console.error('Erro no login:', error);
      this.currentUser.set(null);
      throw error;
    }
  }

  logout() {
    this.currentUser.set(null);
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    this.router.navigate(['/login']);
  }

  hasRole(roles: UserRole[]): boolean {
    const user = this.currentUser();
    if (!user) return false;
    
    // Converter role do backend para o formato do frontend
    const userRole = user.role.toUpperCase() as UserRole;
    return roles.some(role => role.toUpperCase() === userRole);
  }
}
