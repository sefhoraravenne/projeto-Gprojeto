import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  template: '<router-outlet />',
  imports: [RouterOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnInit {
  constructor(private router: Router) {}

  ngOnInit() {
    console.log('🏠 [AppComponent] Componente inicializado');
    // Garantir que a rota inicial seja /login se não houver usuário logado
    const hasToken = localStorage.getItem('access_token');
    const hasUser = localStorage.getItem('project_manager_user');
    
    console.log('🔍 [AppComponent] Verificando autenticação:', {
      hasToken: !!hasToken,
      hasUser: !!hasUser,
      currentRoute: this.router.url
    });
    
    if (!hasToken || !hasUser) {
      console.log('🧹 [AppComponent] Limpando dados inválidos do localStorage');
      // Limpar qualquer dado inválido
      localStorage.removeItem('access_token');
      localStorage.removeItem('project_manager_user');
    } else {
      console.log('✅ [AppComponent] Usuário autenticado encontrado');
    }
  }
}
