
import { bootstrapApplication } from '@angular/platform-browser';
import { provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';
import { AppComponent } from './src/app/app.component';
import { APP_ROUTES } from './src/app/app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';

console.log('🚀 [Bootstrap] Inicializando aplicação Angular...');
console.log('🚀 [Bootstrap] Configurando providers...');

bootstrapApplication(AppComponent, {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(APP_ROUTES, withHashLocation()),
    provideHttpClient(),
    provideAnimations()
  ],
}).then(() => {
  console.log('✅ [Bootstrap] Aplicação Angular inicializada com sucesso!');
  console.log('✅ [Bootstrap] Rotas configuradas:', APP_ROUTES.length);
}).catch((err) => {
  console.error('❌ [Bootstrap] Erro ao inicializar aplicação:', err);
  console.error('❌ [Bootstrap] Stack trace:', err.stack);
  document.body.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: center; height: 100vh; background: #1f2937; color: white; font-family: sans-serif;">
      <div style="text-align: center; padding: 2rem;">
        <h1 style="font-size: 2rem; margin-bottom: 1rem;">Erro ao Carregar Aplicação</h1>
        <p style="margin-bottom: 1rem;">Verifique o console para mais detalhes.</p>
        <pre style="background: #111827; padding: 1rem; border-radius: 0.5rem; overflow: auto; text-align: left; max-width: 800px;">${err.message || err}</pre>
      </div>
    </div>
  `;
});

// AI Studio always uses an `index.tsx` file for all project types.
