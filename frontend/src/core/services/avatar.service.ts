import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AvatarService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:3000/api';

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('access_token');
    let headers = new HttpHeaders();
    // Não definir Content-Type para multipart/form-data - o navegador fará isso automaticamente

    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  }

  async uploadAvatar(file: File): Promise<string> {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await firstValueFrom(
        this.http.post<{ status: string; message: string; data: { avatarUrl: string } }>(
          `${this.baseUrl}/avatars`,
          formData,
          { headers: this.getHeaders() }
        )
      );

      if (response.status === 'success' && response.data?.avatarUrl) {
        return response.data.avatarUrl;
      }

      throw new Error(response.message || 'Erro ao fazer upload do avatar');
    } catch (error) {
      console.error('Erro ao fazer upload do avatar:', error);
      throw error;
    }
  }

  async deleteAvatar(): Promise<void> {
    try {
      await firstValueFrom(
        this.http.delete<{ status: string; message: string }>(
          `${this.baseUrl}/avatars`,
          { headers: this.getHeaders() }
        )
      );
    } catch (error) {
      console.error('Erro ao deletar avatar:', error);
      throw error;
    }
  }
}

