# 📋 Guia de Implementação - Backend Gerenciador de Projetos

Este documento contém o passo a passo completo para implementar o backend do zero.

## ✅ O que foi criado

### Backend (NestJS + Prisma + PostgreSQL)
- ✅ Estrutura completa do NestJS
- ✅ Schema Prisma com todas as entidades (User, Client, Project)
- ✅ Módulo de autenticação JWT com RBAC
- ✅ Módulo de Usuários (CRUD completo)
- ✅ Módulo de Clientes (CRUD completo)
- ✅ Módulo de Projetos (CRUD completo)
- ✅ Seed com dados iniciais
- ✅ Swagger/OpenAPI configurado
- ✅ Validações e regras de negócio implementadas

### Frontend (Angular)
- ✅ Serviço HTTP base (ApiService)
- ✅ Services atualizados para consumir API real
- ✅ AuthService atualizado para JWT
- ✅ Models atualizados (UUIDs em vez de números)
- ✅ Roles atualizadas (GESTOR/COMERCIAL)
- ✅ Logo trocado (LogoTeste-1.png)

## 🚀 Passo a Passo de Implementação

### 1. Configurar Banco de Dados PostgreSQL

```sql
-- No PostgreSQL (via pgAdmin4 ou psql)
CREATE DATABASE "gerenciar-projetos";
```

### 2. Instalar Dependências do Backend

```bash
cd back-Gprojetos
npm install
```

### 3. Configurar Variáveis de Ambiente

Crie o arquivo `.env` na pasta `back-Gprojetos`:

```env
DATABASE_URL="postgresql://postgres:1104@localhost:5432/gerenciar-projetos?schema=public"
JWT_SECRET="troque_para_uma_chave_super_secreta_aqui_use_uma_chave_longa_e_aleatoria"
JWT_EXPIRES_IN="1h"
PORT=3000
NODE_ENV=development
FRONTEND_URL="http://localhost:4200"
```

**⚠️ IMPORTANTE:**
- Ajuste `DATABASE_URL` com suas credenciais do PostgreSQL
- Altere `JWT_SECRET` para uma chave segura (mínimo 32 caracteres)

### 4. Gerar Prisma Client

```bash
npm run prisma:generate
```

### 5. Executar Migrations

```bash
npm run prisma:migrate
```

Este comando irá:
- Criar todas as tabelas no banco de dados
- Aplicar o schema do Prisma

### 6. Popular Banco com Dados Iniciais (Seed)

```bash
npm run prisma:seed
```

**Credenciais criadas pelo seed:**
- **Gestor:** `gestor@email.com` / `123`
- **Comercial:** `comercial@email.com` / `123`

### 7. Iniciar o Servidor Backend

```bash
npm run start:dev
```

O servidor estará rodando em: **http://localhost:3000**

### 8. Verificar Documentação Swagger

Acesse: **http://localhost:3000/api**

### 9. Testar Login

```bash
# Via curl ou Postman
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "gestor@email.com",
  "password": "123"
}
```

### 10. Iniciar Frontend

```bash
cd ../frontend
npm install  # Se ainda não instalou
npm run dev
```

O frontend estará rodando em: **http://localhost:4200**

## 📝 Estrutura de Arquivos Criados

```
back-Gprojetos/
├── prisma/
│   ├── schema.prisma          # Schema do banco
│   └── seed.ts                # Dados iniciais
├── src/
│   ├── auth/                  # Autenticação JWT
│   │   ├── decorators/        # Public, Roles, CurrentUser
│   │   ├── guards/            # JWT e Roles Guards
│   │   ├── strategies/        # JWT Strategy
│   │   ├── dto/               # DTOs de auth
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.module.ts
│   ├── users/                 # Módulo de usuários
│   │   ├── dto/
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   └── users.module.ts
│   ├── clients/               # Módulo de clientes
│   │   ├── dto/
│   │   ├── clients.controller.ts
│   │   ├── clients.service.ts
│   │   └── clients.module.ts
│   ├── projects/              # Módulo de projetos
│   │   ├── dto/
│   │   ├── projects.controller.ts
│   │   ├── projects.service.ts
│   │   └── projects.module.ts
│   ├── common/                # Utilitários
│   │   ├── dto/
│   │   └── filters/
│   ├── prisma/                # Prisma Service
│   ├── app.module.ts
│   └── main.ts
├── .env                       # Variáveis de ambiente (criar)
├── .env.example               # Exemplo
├── package.json
├── tsconfig.json
├── nest-cli.json
└── README.md
```

## 🔐 Autenticação

### Como funciona:
1. Usuário faz login em `/api/auth/login`
2. Backend retorna `accessToken` (JWT)
3. Frontend armazena token no `localStorage`
4. Todas as requisições incluem: `Authorization: Bearer <token>`

### Roles e Permissões:
- **GESTOR**: Pode gerenciar projetos, clientes e colaboradores
- **COMERCIAL**: Pode visualizar e gerenciar clientes e projetos
- **ADMIN**: Acesso total

## 📡 Endpoints Principais

### Autenticação
- `POST /api/auth/login` - Login (público)

### Usuários
- `GET /api/users` - Listar (GESTOR/ADMIN)
- `GET /api/users/me` - Usuário logado
- `POST /api/users` - Criar (GESTOR/ADMIN)
- `PATCH /api/users/:id` - Atualizar (GESTOR/ADMIN)
- `DELETE /api/users/:id` - Excluir (ADMIN)

### Clientes
- `GET /api/clients?filter=active|inactive|all` - Listar
- `POST /api/clients` - Criar
- `PATCH /api/clients/:id` - Atualizar
- `PATCH /api/clients/:id/activate` - Ativar
- `PATCH /api/clients/:id/deactivate` - Desativar

### Projetos
- `GET /api/projects` - Listar
- `GET /api/projects/:id/related` - Projetos do cliente
- `POST /api/projects` - Criar (GESTOR/ADMIN)
- `PATCH /api/projects/:id` - Atualizar (GESTOR/ADMIN)
- `DELETE /api/projects/:id` - Excluir (GESTOR/ADMIN)

## 🐛 Troubleshooting

### Erro: "Cannot find module '@prisma/client'"
```bash
npm run prisma:generate
```

### Erro: "Database connection failed"
- Verifique se PostgreSQL está rodando
- Confirme credenciais no `.env`
- Verifique se o banco foi criado

### Erro: "Table does not exist"
```bash
npm run prisma:migrate
```

### Erro: "JWT_SECRET is not defined"
- Certifique-se de que o arquivo `.env` existe
- Verifique se `JWT_SECRET` está definido

### Frontend não conecta ao backend
- Verifique se o backend está rodando na porta 3000
- Confirme CORS no `main.ts`
- Verifique a URL base no `api.service.ts`

## 📚 Documentação Adicional

- **Swagger**: http://localhost:3000/api
- **Prisma Studio**: `npm run prisma:studio`
- **README completo**: Veja `README.md`

## ✅ Checklist Final

- [ ] PostgreSQL instalado e rodando
- [ ] Banco `gerenciar-projetos` criado
- [ ] Arquivo `.env` configurado
- [ ] Dependências instaladas (`npm install`)
- [ ] Prisma Client gerado (`npm run prisma:generate`)
- [ ] Migrations executadas (`npm run prisma:migrate`)
- [ ] Seed executado (`npm run prisma:seed`)
- [ ] Backend rodando (`npm run start:dev`)
- [ ] Frontend rodando (`npm run dev`)
- [ ] Login funcionando
- [ ] Swagger acessível

---

**Desenvolvido com ❤️ usando NestJS + Prisma + PostgreSQL**






