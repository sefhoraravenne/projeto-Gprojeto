# Backend - Gerenciador de Projetos

Backend completo desenvolvido com **NestJS** + **Prisma ORM** + **PostgreSQL** para o sistema de gerenciamento de projetos.

## 📋 Pré-requisitos

- **Node.js** v22 ou superior
- **PostgreSQL** instalado e rodando
- **npm** ou **yarn**

## 🚀 Instalação e Configuração

### 1. Instalar dependências

```bash
cd back-Gprojetos
npm install
```

### 2. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto `back-Gprojetos` com o seguinte conteúdo:

```env
DATABASE_URL="postgresql://postgres:1104@localhost:5432/gerenciar-projetos?schema=public"
JWT_SECRET="troque_para_uma_chave_super_secreta_aqui_use_uma_chave_longa_e_aleatoria"
JWT_EXPIRES_IN="1h"
PORT=3000
NODE_ENV=development
FRONTEND_URL="http://localhost:4200"
```

**Importante:** 
- Ajuste `DATABASE_URL` com suas credenciais do PostgreSQL
- Altere `JWT_SECRET` para uma chave segura e aleatória
- Ajuste `FRONTEND_URL` se o frontend estiver em outra porta

### 3. Criar o banco de dados

No PostgreSQL, crie o banco de dados:

```sql
CREATE DATABASE "gerenciar-projetos";
```

Ou via pgAdmin4:
1. Abra o pgAdmin4
2. Clique com botão direito em "Databases"
3. Selecione "Create" > "Database"
4. Nome: `gerenciar-projetos`
5. Clique em "Save"

### 4. Gerar Prisma Client

```bash
npm run prisma:generate
```

### 5. Executar migrations

```bash
npm run prisma:migrate
```

Este comando irá:
- Criar todas as tabelas no banco de dados
- Aplicar o schema do Prisma

### 6. Popular banco com dados iniciais (seed)

```bash
npm run prisma:seed
```

Este comando criará:
- 4 usuários (2 Gestores e 2 Comerciais)
- 4 clientes
- 3 projetos

**Credenciais de acesso criadas pelo seed:**
- **Gestor:** `gestor@email.com` / `123`
- **Comercial:** `comercial@email.com` / `123`

### 7. Iniciar o servidor

```bash
npm run start:dev
```

O servidor estará rodando em: **http://localhost:3000**

## 📚 Documentação da API

Após iniciar o servidor, acesse a documentação Swagger em:

**http://localhost:3000/api**

A documentação inclui:
- Todos os endpoints disponíveis
- Exemplos de requisições e respostas
- Autenticação Bearer Token
- Validações e regras de negócio

## 🔐 Autenticação

A API utiliza **JWT (JSON Web Tokens)** para autenticação.

### Como fazer login:

```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "gestor@email.com",
  "password": "123"
}
```

**Resposta:**
```json
{
  "status": "success",
  "message": "Login realizado com sucesso",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "...",
      "name": "Ana Pereira",
      "email": "gestor@email.com",
      "role": "GESTOR",
      "avatar": "https://..."
    }
  }
}
```

### Usar o token:

Inclua o token no header de todas as requisições protegidas:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 🎯 Endpoints Principais

### Autenticação
- `POST /api/auth/login` - Fazer login

### Usuários (Colaboradores)
- `GET /api/users` - Listar usuários (apenas Gestor/Admin)
- `GET /api/users/me` - Obter usuário logado
- `GET /api/users/:id` - Obter usuário por ID
- `POST /api/users` - Criar usuário (apenas Gestor/Admin)
- `PATCH /api/users/:id` - Atualizar usuário (apenas Gestor/Admin)
- `PATCH /api/users/:id/deactivate` - Desativar usuário (apenas Gestor/Admin)
- `DELETE /api/users/:id` - Excluir usuário (apenas Admin)

### Clientes
- `GET /api/clients` - Listar clientes (filtro: `?filter=active|inactive|all`)
- `GET /api/clients/:id` - Obter cliente por ID
- `POST /api/clients` - Criar cliente
- `PATCH /api/clients/:id` - Atualizar cliente
- `PATCH /api/clients/:id/activate` - Ativar cliente (apenas Gestor/Admin)
- `PATCH /api/clients/:id/deactivate` - Desativar cliente (apenas Gestor/Admin)

### Projetos
- `GET /api/projects` - Listar projetos (filtros: `?clientId=...&managerId=...&commercialId=...`)
- `GET /api/projects/:id` - Obter projeto por ID
- `GET /api/projects/:id/related` - Listar projetos relacionados ao cliente
- `POST /api/projects` - Criar projeto (apenas Gestor/Admin)
- `PATCH /api/projects/:id` - Atualizar projeto (apenas Gestor/Admin)
- `DELETE /api/projects/:id` - Excluir projeto (apenas Gestor/Admin)

## 🔒 Controle de Acesso (RBAC)

A API implementa **Role-Based Access Control** com as seguintes roles:

- **GESTOR**: Pode gerenciar projetos, clientes e colaboradores
- **COMERCIAL**: Pode visualizar e gerenciar clientes e projetos
- **ADMIN**: Acesso total (incluindo exclusão de usuários)

### Regras de acesso:

- **Login**: Apenas usuários com role `GESTOR` ou `COMERCIAL` podem fazer login
- **Usuários**: Apenas `GESTOR` e `ADMIN` podem criar/editar/desativar usuários
- **Clientes**: `GESTOR`, `COMERCIAL` e `ADMIN` podem criar/editar
- **Projetos**: Apenas `GESTOR` e `ADMIN` podem criar/editar/excluir

## 📅 Tratamento de Datas

### Formato de entrada:
- O frontend envia datas no formato ISO 8601: `2024-02-01T12:00:00.000Z`
- O backend aceita também datas em formato `YYYY-MM-DD`

### Armazenamento:
- Todas as datas são convertidas para **UTC meio-dia** (12:00:00) antes de salvar
- Isso evita problemas de deslocamento de dia devido a timezones

### Validações:
- `dataFim` deve ser posterior a `dataInicio`
- `dataEntrada` de clientes não pode ser futura

## 🛠️ Scripts Disponíveis

```bash
# Desenvolvimento
npm run start:dev          # Inicia servidor em modo watch
npm run start:debug         # Inicia servidor em modo debug
npm run start:prod         # Inicia servidor em produção

# Prisma
npm run prisma:generate     # Gera Prisma Client
npm run prisma:migrate      # Executa migrations
npm run prisma:seed         # Popula banco com dados iniciais
npm run prisma:studio       # Abre Prisma Studio (interface visual)

# Testes
npm run test                # Executa testes unitários
npm run test:watch          # Executa testes em modo watch
npm run test:e2e            # Executa testes end-to-end
```

## 📦 Estrutura do Projeto

```
back-Gprojetos/
├── prisma/
│   ├── schema.prisma      # Schema do banco de dados
│   └── seed.ts            # Script de seed
├── src/
│   ├── auth/              # Módulo de autenticação
│   │   ├── decorators/    # Decorators (Public, Roles, CurrentUser)
│   │   ├── guards/        # Guards (JWT, Roles)
│   │   ├── strategies/   # JWT Strategy
│   │   └── dto/           # DTOs de autenticação
│   ├── users/             # Módulo de usuários
│   ├── clients/           # Módulo de clientes
│   ├── projects/          # Módulo de projetos
│   ├── common/            # Utilitários comuns
│   ├── prisma/            # Prisma Service e Module
│   ├── app.module.ts      # Módulo principal
│   └── main.ts            # Arquivo de entrada
├── .env                   # Variáveis de ambiente (não versionado)
├── .env.example           # Exemplo de variáveis de ambiente
├── package.json
└── README.md
```

## 🔍 Validações Implementadas

### Usuários:
- Nome completo: mínimo 3 caracteres
- Email: formato válido e único
- Senha: mínimo 6 caracteres
- Role: deve ser GESTOR, COMERCIAL ou ADMIN

### Clientes:
- Nome: mínimo 3 caracteres
- Data de entrada: não pode ser futura
- Comercial: deve existir e ter role COMERCIAL

### Projetos:
- Título: mínimo 3 caracteres
- Detalhes: máximo 200 caracteres
- Data fim: deve ser posterior à data início
- Orçamento: deve ser maior que zero
- Cliente, Gestor e Comercial: devem existir e ter roles corretas

## 🐛 Troubleshooting

### Erro: "Cannot find module '@prisma/client'"
```bash
npm run prisma:generate
```

### Erro: "Database connection failed"
- Verifique se o PostgreSQL está rodando
- Confirme as credenciais no arquivo `.env`
- Verifique se o banco `gerenciar-projetos` foi criado

### Erro: "Table does not exist"
```bash
npm run prisma:migrate
```

### Erro: "JWT_SECRET is not defined"
- Certifique-se de que o arquivo `.env` existe e contém `JWT_SECRET`

## 📝 Notas Importantes

1. **Senhas**: Todas as senhas são hasheadas com bcrypt (10 salt rounds)
2. **UUIDs**: Todos os IDs são UUIDs (não números sequenciais)
3. **Soft Delete**: Usuários e clientes usam campo `ativo` para desativação lógica
4. **Timezone**: Aplicação usa timezone `America/Sao_Paulo` para validações
5. **Respostas**: Todas as respostas seguem o padrão `{ status, message, data }`

## 🔄 Integração com Frontend

O backend está preparado para integrar com o frontend Angular. Certifique-se de:

1. Configurar a URL base da API no frontend: `http://localhost:3000/api`
2. Incluir o token JWT no header `Authorization: Bearer <token>`
3. Tratar respostas no formato `{ status, message, data }`

## 📞 Suporte

Para dúvidas ou problemas, consulte:
- Documentação Swagger: http://localhost:3000/api
- Prisma Studio: `npm run prisma:studio`

---

**Desenvolvido com ❤️ usando NestJS + Prisma + PostgreSQL**

