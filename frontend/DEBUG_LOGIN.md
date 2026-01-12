# 🐛 Debug - Página de Login Não Aparece

## Problemas Identificados e Corrigidos

### ✅ Correções Aplicadas

1. **Logo atualizado**: `logo.svg` → `LogoTeste-1.png` no componente de login
2. **Roteamento ajustado**: Redirecionamento padrão agora vai para `/login` em vez de `/`

## 🔍 Verificações Necessárias

### 1. Verificar Console do Navegador

Abra o DevTools (F12) e verifique:
- **Console**: Procure por erros em vermelho
- **Network**: Verifique se os arquivos estão carregando
- **Application/Storage**: Verifique se há dados no localStorage

### 2. Verificar URL

A URL deve ser:
- `http://localhost:4200/#/login` (com hash location)
- Ou `http://localhost:4200/login` (sem hash, dependendo da configuração)

### 3. Limpar Cache e LocalStorage

No console do navegador, execute:
```javascript
localStorage.clear();
location.reload();
```

### 4. Verificar se o Backend está Rodando

O frontend precisa do backend para funcionar. Verifique:
- Backend rodando em `http://localhost:3000`
- CORS configurado corretamente

### 5. Verificar Erros de Compilação

No terminal onde o `npm run dev` está rodando, verifique se há erros de compilação.

## 🔧 Soluções Adicionais

### Se ainda estiver preto:

1. **Verificar se o componente está carregando**:
   - Adicione um `console.log` no `login.component.ts` no `constructor`
   - Se não aparecer no console, o componente não está sendo carregado

2. **Verificar roteamento**:
   - Tente acessar diretamente: `http://localhost:4200/#/login`
   - Ou: `http://localhost:4200/login`

3. **Verificar se há erros no index.html**:
   - Verifique se o `<app-root></app-root>` está presente
   - Verifique se os scripts estão carregando

4. **Verificar CSS**:
   - O Tailwind pode não estar carregando
   - Verifique se o CDN do Tailwind está funcionando

## 📝 Checklist

- [ ] Console do navegador não mostra erros
- [ ] Backend está rodando na porta 3000
- [ ] Frontend está rodando na porta 4200
- [ ] LocalStorage está limpo
- [ ] URL está correta (`/login` ou `/#/login`)
- [ ] Componente de login está sendo carregado
- [ ] Tailwind CSS está carregando

## 🚨 Se Nada Funcionar

1. **Parar o servidor** (Ctrl+C)
2. **Limpar node_modules e reinstalar**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```
3. **Limpar cache do Angular**:
   ```bash
   rm -rf .angular
   ```
4. **Reiniciar o servidor**:
   ```bash
   npm run dev
   ```

---

**💡 Dica**: A maioria dos problemas de "tela preta" são causados por erros no console. Sempre verifique o console primeiro!






