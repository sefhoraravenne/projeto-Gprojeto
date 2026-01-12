# 🔧 Correção de Dependências

## ✅ Correções Aplicadas

O `package.json` foi atualizado para resolver conflitos de dependências:

1. **@nestjs/swagger**: `^11.2.3` → `^7.1.17` (compatível com NestJS 10)
2. **@nestjs/cli**: `^11.0.14` → `^10.4.2` (compatível com NestJS 10)

## 📋 Passos para Resolver

### 1. Limpar instalação anterior

No diretório `back-Gprojetos`, execute:

```bash
# Deletar node_modules e package-lock.json
rmdir /s /q node_modules
del package-lock.json
```

Ou no PowerShell:
```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
```

### 2. Reinstalar dependências

```bash
npm install
```

Se ainda houver conflitos, use:
```bash
npm install --legacy-peer-deps
```

### 3. Verificar instalação

```bash
npm list @nestjs/swagger
npm list @nestjs/common
```

## ✅ Resultado Esperado

Após a instalação, você deve ter:
- `@nestjs/swagger@7.1.17` (ou versão compatível)
- `@nestjs/common@10.x.x`
- Todas as dependências compatíveis

## 🐛 Se ainda houver problemas

1. **Limpar cache do npm**:
   ```bash
   npm cache clean --force
   ```

2. **Reinstalar com --legacy-peer-deps**:
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Verificar versões instaladas**:
   ```bash
   npm list --depth=0
   ```

---

**✅ Após seguir estes passos, as dependências devem estar corretas!**






