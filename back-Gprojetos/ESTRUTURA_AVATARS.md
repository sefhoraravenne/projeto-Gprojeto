# 📁 Estrutura do Módulo de Avatares

## ✅ Estrutura Criada

```
back-Gprojetos/src/avatars/
├── dto/
│   ├── create-avatar.dto.ts      # DTO para criação de avatar
│   ├── update-avatar.dto.ts      # DTO para atualização de avatar
│   └── avatar-response.dto.ts    # DTO de resposta
├── avatars.controller.ts         # Controller com endpoints
├── avatars.service.ts            # Service com lógica de negócio
└── avatars.module.ts             # Módulo NestJS
```

## 📋 DTOs Criados

### 1. CreateAvatarDto
```typescript
{
  userId: string;  // UUID do usuário (obrigatório)
}
```

**Uso**: Para criar um novo avatar para um usuário específico.

### 2. UpdateAvatarDto
```typescript
{
  userId?: string;  // UUID do usuário (opcional)
}
```

**Uso**: Para atualizar um avatar existente. Se `userId` não for fornecido, usa o usuário logado.

### 3. AvatarResponseDto
```typescript
{
  id: string;
  userId: string;
  filename: string;
  path: string;
  mimetype: string;
  size: number;
  criadoEm: Date;
  atualizadoEm: Date;
  avatarUrl: string;
}
```

**Uso**: Resposta padrão ao criar/atualizar avatar.

## 🔗 Endpoints Disponíveis

### POST /api/avatars
**Criar avatar para usuário logado**
- Permissões: GESTOR, COMERCIAL, ADMIN
- Body: `multipart/form-data` com campo `file`

### PATCH /api/avatars/:userId
**Atualizar avatar de outro usuário**
- Permissões: GESTOR, ADMIN
- Body: `multipart/form-data` com campo `file`

### DELETE /api/avatars
**Deletar avatar do usuário logado**
- Permissões: GESTOR, COMERCIAL, ADMIN

## 📝 Exemplo de Uso

### Criar Avatar (Frontend)
```typescript
const formData = new FormData();
formData.append('file', fileInput.files[0]);

const response = await fetch('http://localhost:3000/api/avatars', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`
  },
  body: formData
});
```

### Atualizar Avatar (Frontend)
```typescript
const formData = new FormData();
formData.append('file', fileInput.files[0]);

const response = await fetch(`http://localhost:3000/api/avatars/${userId}`, {
  method: 'PATCH',
  headers: {
    'Authorization': `Bearer ${token}`
  },
  body: formData
});
```

## ✅ Validações

- ✅ Tipos permitidos: JPEG, JPG, PNG, GIF, WEBP
- ✅ Tamanho máximo: 5MB
- ✅ Autenticação JWT obrigatória
- ✅ RBAC implementado
- ✅ Limpeza automática de arquivos antigos

## 🔄 Integração

O módulo está integrado em:
- ✅ `AppModule` - Importado globalmente
- ✅ `UsersModule` - Importado para uso no controller de usuários
- ✅ `UsersController` - Usa `AvatarsService` para upload via endpoint `/users/:id/avatar`

---

**✅ Estrutura completa e pronta para uso!**






