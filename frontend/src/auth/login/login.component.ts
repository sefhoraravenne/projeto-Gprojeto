import { ChangeDetectionStrategy, Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  imports: [ReactiveFormsModule, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent implements OnInit {
  // FIX: Explicitly type FormBuilder to resolve type inference issue.
  private fb: FormBuilder = inject(FormBuilder);
  private authService = inject(AuthService);
  private notificationService = inject(NotificationService);

  isLoading = signal(false);

  loginForm = this.fb.group({
    email: ['gestor@email.com', [Validators.required, Validators.email]],
    password: ['123456', [Validators.required, Validators.minLength(6)]],
  });

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }

  ngOnInit() {
    // Debug: verificar se o componente está carregando
    console.log('LoginComponent carregado');
  }

  async onSubmit() {
    console.log('📝 [LoginComponent] Formulário submetido');
    console.log('📝 [LoginComponent] Form válido:', this.loginForm.valid);
    console.log('📝 [LoginComponent] Valores:', this.loginForm.value);

    if (this.loginForm.invalid) {
      console.log('❌ [LoginComponent] Formulário inválido');
      this.notificationService.error('Por favor, preencha todos os campos corretamente.');
      return;
    }

    this.isLoading.set(true);
    const { email, password } = this.loginForm.value;

    console.log('🔐 [LoginComponent] Tentando fazer login...', { email });

    try {
      const user = await this.authService.login(email!, password!);
      console.log('✅ [LoginComponent] Login bem-sucedido:', user);
      if (!user) {
        console.log('❌ [LoginComponent] Usuário não retornado');
        this.notificationService.error('Email ou senha inválidos.');
      }
    } catch (error: any) {
      console.error('❌ [LoginComponent] Erro no login:', error);
      console.error('❌ [LoginComponent] Mensagem de erro:', error.message);
      const errorMessage = error.message || 'Ocorreu um erro ao tentar fazer login.';
      this.notificationService.error(errorMessage);
    } finally {
      this.isLoading.set(false);
      console.log('🏁 [LoginComponent] Processo de login finalizado');
    }
  }
}
