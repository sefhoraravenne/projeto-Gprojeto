import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

export interface ApiResponse<T = any> {
  status: 'success' | 'error';
  message: string;
  data?: T;
  errors?: Record<string, string>;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:3000/api';

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('access_token');
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  }

  get<T>(endpoint: string): Observable<ApiResponse<T>> {
    console.log('📤 [ApiService] GET:', `${this.baseUrl}${endpoint}`);
    return this.http.get<ApiResponse<T>>(`${this.baseUrl}${endpoint}`, {
      headers: this.getHeaders(),
    }).pipe(
      catchError((error) => {
        console.error('❌ [ApiService] Erro na requisição GET:', error);
        return this.handleError(error);
      })
    );
  }

  post<T>(endpoint: string, body: any): Observable<ApiResponse<T>> {
    console.log('📤 [ApiService] POST:', `${this.baseUrl}${endpoint}`, body);
    return this.http.post<ApiResponse<T>>(`${this.baseUrl}${endpoint}`, body, {
      headers: this.getHeaders(),
    }).pipe(
      catchError((error) => {
        console.error('❌ [ApiService] Erro na requisição POST:', error);
        return this.handleError(error);
      })
    );
  }

  patch<T>(endpoint: string, body: any): Observable<ApiResponse<T>> {
    return this.http.patch<ApiResponse<T>>(`${this.baseUrl}${endpoint}`, body, {
      headers: this.getHeaders(),
    }).pipe(
      catchError(this.handleError.bind(this))
    );
  }

  delete<T>(endpoint: string): Observable<ApiResponse<T>> {
    console.log('📤 [ApiService] DELETE:', `${this.baseUrl}${endpoint}`);
    return this.http.delete<ApiResponse<T>>(`${this.baseUrl}${endpoint}`, {
      headers: this.getHeaders(),
    }).pipe(
      tap(response => console.log('📥 [ApiService] DELETE Response:', response)),
      catchError((error) => {
        console.error('❌ [ApiService] Erro na requisição DELETE:', error);
        return this.handleError(error);
      })
    );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('🚨 [ApiService] Tratando erro:', {
      status: error.status,
      statusText: error.statusText,
      error: error.error,
      url: error.url
    });

    let errorMessage = 'Ocorreu um erro desconhecido';

    if (error.error instanceof ErrorEvent) {
      // Erro do lado do cliente
      console.error('🚨 [ApiService] Erro do cliente:', error.error);
      errorMessage = `Erro: ${error.error.message}`;
    } else {
      // Erro do lado do servidor
      console.error('🚨 [ApiService] Erro do servidor:', error.status, error.error);
      
      if (error.error?.message) {
        errorMessage = error.error.message;
        console.log('📝 [ApiService] Mensagem do servidor:', error.error.message);
      } else if (error.status === 0) {
        // Erro de conexão (backend não está rodando)
        console.error('🚨 [ApiService] Backend não está acessível');
        errorMessage = 'Não foi possível conectar ao servidor. Verifique se o backend está rodando.';
      } else if (error.status === 400) {
        // Bad Request - geralmente erro de validação
        const validationErrors = error.error?.errors || {};
        const firstError = Object.values(validationErrors)[0];
        errorMessage = firstError ? String(firstError) : (error.error?.message || 'Dados inválidos');
        console.log('📝 [ApiService] Erro de validação:', validationErrors);
      } else if (error.status === 401) {
        errorMessage = 'Não autorizado. Faça login novamente.';
        localStorage.removeItem('access_token');
        localStorage.removeItem('project_manager_user');
      } else if (error.status === 403) {
        errorMessage = 'Acesso negado. Você não tem permissão para esta ação.';
      } else if (error.status === 404) {
        errorMessage = 'Recurso não encontrado.';
      } else if (error.status === 409) {
        errorMessage = error.error?.message || 'Conflito: recurso já existe.';
      } else if (error.status >= 500) {
        errorMessage = 'Erro interno do servidor. Tente novamente mais tarde.';
      }
    }

    console.error('🚨 [ApiService] Mensagem de erro final:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}

