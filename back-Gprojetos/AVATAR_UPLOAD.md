# 📸 Sistema de Upload de Avatares

## 📋 Estrutura

### Tabela Avatar
A tabela `avatars` foi criada no Prisma schema com os seguintes campos:
- `id`: UUID (chave primária)
- `userId`: UUID (chave estrangeira para users, único)
- `filename`: Nome do arquivo salvo
- `path`: Caminho completo do arquivo
- `mimetype`: Tipo MIME do arquivo
- `size`: Tamanho do arquivo em bytes
- `criadoEm`: Data de criação
- `atualizadoEm`: Data de atualização

### Pasta de Uploads
- **Localização**: `back-Gprojetos/uploads/avatars/`
- **URL de acesso**: `http://localhost:3000/uploads/avatars/{filename}`
- Os arquivos são servidos como arquivos estáticos pelo NestJS

## 🔧 Endpoints Disponíveis

### 1. Upload de Avatar (Usuário Logado)
```
POST /api/upload/avatar
Content-Type: multipart/form-data
Authorization: Bearer {token}

Body:
  file: [arquivo de imagem]
```

**Permissões**: GESTOR, COMERCIAL, ADMIN

**Resposta**:
```json
{
  "status": "success",
  "message": "Avatar enviado com sucesso",
  "data": {
    "avatarUrl": "http://localhost:3000/uploads/avatars/user-id-1234567890.jpg"
  }
}
```

### 2. Atualizar Avatar de Outro Usuário (Gestor/Admin)
```
PATCH /api/upload/avatar/:userId
Content-Type: multipart/form-data
Authorization: Bearer {token}

Body:
  file: [arquivo de imagem]
```

**Permissões**: GESTOR, ADMIN

### 3. Upload via Endpoint de Users
```
PATCH /api/users/:id/avatar
Content-Type: multipart/form-data
Authorization: Bearer {token}

Body:
  file: [arquivo de imagem]
```

**Permissões**: GESTOR, ADMIN

### 4. Deletar Avatar
```
DELETE /api/upload/avatar
Authorization: Bearer {token}
```

**Permissões**: GESTOR, COMERCIAL, ADMIN

## ✅ Validações

### Tipos de Arquivo Permitidos
- `image/jpeg`
- `image/jpg`
- `image/png`
- `image/gif`
- `image/webp`

### Tamanho Máximo
- **5MB** por arquivo

### Comportamento
- Se o usuário já tiver um avatar, o arquivo antigo é **deletado automaticamente**
- O nome do arquivo é gerado como: `{userId}-{timestamp}.{extensão}`
- O `avatarUrl` no User é atualizado automaticamente

## 📁 Estrutura de Arquivos

```
back-Gprojetos/
├── uploads/
│   ├── .gitkeep
│   └── avatars/
│       ├── .gitkeep
│       └── [arquivos de avatar]
├── src/
│   └── upload/
│       ├── upload.service.ts
│       ├── upload.controller.ts
│       └── upload.module.ts
```

## 🔄 Fluxo de Upload

1. **Cliente envia arquivo** via `multipart/form-data`
2. **Backend valida** tipo e tamanho do arquivo
3. **Arquivo é salvo** em `uploads/avatars/` com nome único
4. **Registro é criado/atualizado** na tabela `avatars`
5. **avatarUrl no User** é atualizado
6. **URL completa** é retornada ao cliente

## 🖼️ Como Usar no Frontend

### Exemplo com FormData

```typescript
async uploadAvatar(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch('http://localhost:3000/api/upload/avatar', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${this.getToken()}`
    },
    body: formData
  });

  const data = await response.json();
  return data.data.avatarUrl;
}
```

### Exemplo com Angular HttpClient

```typescript
import { HttpClient } from '@angular/common/http';

uploadAvatar(file: File): Observable<any> {
  const formData = new FormData();
  formData.append('file', file);

  return this.http.post('http://localhost:3000/api/upload/avatar', formData, {
    headers: {
      'Authorization': `Bearer ${this.getToken()}`
    }
  });
}
```

## 🔒 Segurança

- ✅ Validação de tipo de arquivo
- ✅ Limite de tamanho (5MB)
- ✅ Autenticação JWT obrigatória
- ✅ RBAC (apenas usuários autenticados)
- ✅ Nomes de arquivo únicos (prevenção de sobrescrita)
- ✅ Limpeza automática de arquivos antigos

## 🐛 Troubleshooting

### Erro: "Tipo de arquivo não permitido"
- Verifique se o arquivo é uma imagem (JPEG, PNG, GIF, WEBP)
- Verifique o Content-Type do arquivo

### Erro: "Arquivo muito grande"
- Reduza o tamanho da imagem (máximo 5MB)
- Comprima a imagem antes de enviar

### Erro: "Cannot find module 'multer'"
```bash
npm install multer @types/multer
```

### Arquivo não aparece após upload
- Verifique se a pasta `uploads/avatars` existe
- Verifique permissões de escrita na pasta
- Verifique se o servidor está servindo arquivos estáticos

## 📝 Notas Importantes

1. **Pasta uploads não é versionada**: A pasta `uploads` está no `.gitignore`, mas a estrutura de pastas é mantida via `.gitkeep`
2. **URL absoluta**: O `avatarUrl` é salvo como URL absoluta (ex: `http://localhost:3000/uploads/avatars/...`)
3. **Deleção em cascata**: Se um usuário for deletado, o avatar relacionado também será deletado (onDelete: Cascade)
4. **Backup**: Considere fazer backup periódico da pasta `uploads/avatars`

---

**Desenvolvido com ❤️ usando NestJS + Multer + Prisma**






