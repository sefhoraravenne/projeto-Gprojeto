# 🐛 Debug - Tela Preta no Frontend

## ✅ Correções Aplicadas

1. **tsconfig.json do backend**: Adicionado `types` e `include/exclude`
2. **AuthService**: Melhorado tratamento de erros no `loadUserFromStorage`
3. **ApiService**: Adicionado tratamento para erro de conexão (backend offline)
4. **AppComponent**: Adicionado `ngOnInit` para limpar dados inválidos
5. **LoginComponent**: Adicionado log de debug

## 🔍 Passos para Diagnosticar

### 1. Verificar Console do Navegador (F12)

Abra o DevTools e verifique:

**Console Tab:**
- Procure por erros em vermelho
- Procure pela mensagem: `"LoginComponent carregado"` (deve aparecer se o componente carregou)
- Procure por: `"Erro ao inicializar aplicação"` (se houver erro no bootstrap)

**Network Tab:**
- Verifique se os arquivos estão sendo carregados (status 200)
- Verifique se há requisições falhando (status 4xx ou 5xx)
- Verifique se o `index.html` está carregando

**Application/Storage Tab:**
- Limpe o `localStorage` completamente
- Clique com botão direito → Clear

### 2. Verificar URL

A URL deve ser uma destas:
- `http://localhost:4200/#/login` (com hash)
- `http://localhost:4200/login` (sem hash)

**Se estiver em `http://localhost:4200/`**, tente:
- `http://localhost:4200/#/login` manualmente

### 3. Verificar se o Backend está Rodando

O frontend **pode funcionar sem o backend** para mostrar a tela de login, mas pode dar erro ao tentar fazer login.

Verifique:
```bash
# Em outro terminal
cd back-Gprojetos
npm run start:dev
```

O backend deve estar em: `http://localhost:3000`

### 4. Limpar Tudo e Reiniciar

**No terminal do frontend:**
```bash
# Parar o servidor (Ctrl+C)

# Limpar cache
Remove-Item -Recurse -Force .angular -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force node_modules/.cache -ErrorAction SilentlyContinue

# Reiniciar
npm run dev
```

**No navegador:**
1. Abra DevTools (F12)
2. Vá em Application/Storage
3. Clique com botão direito em `localStorage` → Clear
4. Recarregue a página (Ctrl+Shift+R ou Cmd+Shift+R)

### 5. Verificar HTML do Login

O componente de login deve ter:
- Formulário com campos email e password
- Botão de submit
- Estilos do Tailwind CSS

Se nada aparecer, pode ser:
- Erro no carregamento do componente
- Erro no carregamento do HTML
- Erro no Tailwind CSS

### 6. Verificar Erros de Compilação

No terminal onde `npm run dev` está rodando, verifique:
- Se há erros de compilação TypeScript
- Se há warnings
- Se o servidor está realmente rodando

## 🔧 Soluções Rápidas

### Solução 1: Forçar Rota de Login

No console do navegador, execute:
```javascript
window.location.hash = '#/login';
location.reload();
```

### Solução 2: Limpar Tudo

No console do navegador:
```javascript
localStorage.clear();
sessionStorage.clear();
location.reload();
```

### Solução 3: Verificar se o Componente Carrega

Adicione temporariamente no `index.tsx`:
```typescript
console.log('Bootstrap iniciado');
```

E no `login.component.ts`:
```typescript
ngOnInit() {
  console.log('LoginComponent carregado');
  console.log('Template:', this.loginForm);
}
```

### Solução 4: Verificar Tailwind CSS

O Tailwind está sendo carregado via CDN no `index.html`. Verifique se:
- A conexão com a internet está funcionando
- O CDN não está bloqueado

## 📋 Checklist de Verificação

- [ ] Console do navegador não mostra erros críticos
- [ ] Mensagem "LoginComponent carregado" aparece no console
- [ ] Backend está rodando (opcional para ver a tela)
- [ ] URL está correta (`/#/login`)
- [ ] LocalStorage está limpo
- [ ] Tailwind CSS está carregando (verifique Network tab)
- [ ] Não há erros de compilação no terminal
- [ ] O servidor de desenvolvimento está rodando

## 🚨 Se Ainda Estiver Preto

1. **Verifique o HTML renderizado**:
   - Clique com botão direito → Inspecionar
   - Veja se o `<app-root>` tem conteúdo
   - Veja se há elementos dentro

2. **Verifique CSS**:
   - Veja se há estilos sendo aplicados
   - Verifique se o Tailwind está funcionando

3. **Teste com HTML simples**:
   - Temporariamente, substitua o template do login por HTML simples para ver se renderiza

4. **Verifique logs do servidor**:
   - Veja se há erros no terminal onde o `npm run dev` está rodando

---

**💡 Dica Principal**: A maioria dos problemas de "tela preta" são causados por:
- Erros no console (sempre verifique primeiro!)
- Problemas de roteamento
- Componentes não carregando
- CSS não aplicando (background preto pode ser o padrão)

**Sempre comece verificando o console do navegador (F12)!**






