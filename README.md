# 🚀 Sistema de Gerenciamento de Projetos

Sistema completo de gerenciamento de projetos, clientes e colaboradores desenvolvido com **Angular 21** (frontend) e **NestJS** (backend).

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Pré-requisitos](#-pré-requisitos)
- [Configuração do Backend](#-configuração-do-backend)
- [Configuração do Frontend](#-configuração-do-frontend)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Credenciais de Acesso](#-credenciais-de-acesso)
- [Documentação da API](#-documentação-da-api)
- [Controle de Acesso](#-controle-de-acesso)
- [Troubleshooting](#-troubleshooting)

---

## 📖 Sobre o Projeto

Sistema web para gerenciamento de projetos que permite:
- Gerenciar clientes, projetos e colaboradores
- Controle de acesso baseado em papéis (RBAC)
- Autenticação JWT
- Upload de avatares
- Dashboard com métricas
- Filtros avançados por cliente, gestor e comercial

### Papéis de Usuário

- **GESTOR**: Gerencia projetos, clientes e colaboradores
- **COMERCIAL**: Visualiza e gerencia clientes e projetos relacionados
- **ADMIN**: Acesso total ao sistema

---

## 🛠️ Tecnologias Utilizadas

### Backend
- **NestJS** `^10.3.0` - Framework Node.js progressivo
- **Prisma ORM** `5.19.1` - ORM moderno para Node.js e TypeScript
- **PostgreSQL** - Banco de dados relacional
- **TypeScript** `^5.3.3` - Superset JavaScript com tipagem estática
- **Passport JWT** `^4.0.1` - Autenticação JWT
- **Bcrypt** `^5.1.1` - Hash de senhas
- **Class Validator** `^0.14.0` - Validação de DTOs
- **Swagger/OpenAPI** `^7.1.17` - Documentação automática da API
- **Helmet** `^7.1.0` - Segurança HTTP
- **Multer** `^1.4.5-lts.1` - Upload de arquivos

### Frontend
- **Angular** `^21.0.0` - Framework web moderno
- **TypeScript** `~5.9.0` - Linguagem de programação
- **RxJS** `^7.8.2` - Programação reativa
- **Tailwind CSS** `latest` - Framework CSS utilitário
- **SweetAlert2** `^11.26.4` - Modais e notificações elegantes
- **Vite** `^6.2.0` - Build tool rápido

### Banco de Dados
- **PostgreSQL** - Sistema de gerenciamento de banco de dados relacional

---

## ✨ Funcionalidades Principais

### Gestão de Clientes
- ✅ Criar, editar e visualizar clientes
- ✅ Ativar/desativar clientes
- ✅ Filtrar clientes por status (ativos/inativos)
- ✅ Visualizar detalhes e projetos associados
- ✅ Relação com gerente comercial

### Gestão de Projetos
- ✅ Criar, editar e excluir projetos
- ✅ Vincular projeto a cliente, gestor e comercial
- ✅ Definir orçamento, datas e detalhes
- ✅ Filtrar projetos por cliente, gestor ou comercial
- ✅ Visualizar projetos relacionados ao cliente
- ✅ Formatação de moeda (BRL) e datas (pt-BR)

### Gestão de Colaboradores
- ✅ Criar, editar e desativar colaboradores
- ✅ Definir papéis (GESTOR, COMERCIAL, ADMIN)
- ✅ Upload de avatar personalizado
- ✅ Validação de dados completa

### Autenticação e Segurança
- ✅ Login com JWT
- ✅ Controle de acesso baseado em papéis (RBAC)
- ✅ Guards de autenticação e autorização
- ✅ Proteção contra CORS
- ✅ Hash de senhas com bcrypt
- ✅ Helmet para segurança HTTP

### Interface de Usuário
- ✅ Design moderno e responsivo
- ✅ Gradientes e animações suaves
- ✅ Notificações elegantes
- ✅ Modais reutilizáveis
- ✅ Navegação intuitiva
- ✅ Detecção de mudanças otimizada (OnPush)

---

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** v22 ou superior ([Download](https://nodejs.org/))
- **npm** v10 ou superior (geralmente vem com Node.js)
- **PostgreSQL** v14 ou superior ([Download](https://www.postgresql.org/download/))
- **Git** ([Download](https://git-scm.com/))

Para verificar as versões instaladas:

```bash
node --version
npm --version
psql --version
git --version
```

---

## 🔧 Configuração do Backend

### 1. Navegar para a pasta do backend

```bash
cd back-Gprojetos
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Instalar Prisma (versão específica 5.19.1)

⚠️ **IMPORTANTE**: O projeto requer a versão exata **5.19.1** do Prisma.

```bash
# Instalar Prisma CLI (dependência de desenvolvimento)
npm install prisma@5.19.1 --save-dev

# Instalar Prisma Client (dependência de produção)
npm install @prisma/client@5.19.1
```

### 4. Configurar variáveis de ambiente

Crie um arquivo `.env` na pasta `back-Gprojetos` com o seguinte conteúdo:

```env
# Banco de Dados
DATABASE_URL="postgresql://postgres:SUA_SENHA@localhost:5432/gerenciar-projetos?schema=public"

# JWT
JWT_SECRET="troque_para_uma_chave_super_secreta_aqui_use_uma_chave_longa_e_aleatoria_com_no_minimo_32_caracteres"
JWT_EXPIRES_IN="1h"

# Servidor
PORT=3000
NODE_ENV=development

# Frontend
FRONTEND_URL="http://localhost:4200"
```

**⚠️ ATENÇÃO:**
- Altere `SUA_SENHA` para a senha do seu PostgreSQL
- Altere `JWT_SECRET` para uma chave aleatória e segura (mínimo 32 caracteres)
- Se necessário, ajuste a porta do PostgreSQL (padrão: 5432)

### 5. Criar o banco de dados

Existem duas formas de criar o banco:

#### Opção A: Via terminal PostgreSQL (psql)

```bash
# Conectar ao PostgreSQL
psql -U postgres

# Criar o banco
CREATE DATABASE "gerenciar-projetos";

# Sair do psql
\q
```

#### Opção B: Via pgAdmin4

1. Abra o pgAdmin4
2. Conecte-se ao servidor PostgreSQL
3. Clique com botão direito em **"Databases"**
4. Selecione **"Create"** → **"Database"**
5. Nome: `gerenciar-projetos`
6. Clique em **"Save"**

### 6. Gerar Prisma Client

```bash
npm run prisma:generate
```

### 7. Executar migrations (criar tabelas)

```bash
npm run prisma:migrate
```

Este comando irá:
- Criar todas as tabelas no banco de dados
- Aplicar o schema do Prisma
- Gerar o histórico de migrations

### 8. Popular banco com dados iniciais (seed)

```bash
npm run prisma:seed
```

Este comando criará:
- **4 usuários** (2 Gestores e 2 Comerciais)
- **4 clientes**
- **3 projetos**

### 9. Iniciar o servidor backend

```bash
npm run start:dev
```

✅ **Servidor rodando em:** `http://localhost:3000/api`  
✅ **Swagger/Documentação:** `http://localhost:3000/api`

### Scripts úteis do backend

```bash
# Desenvolvimento
npm run start:dev          # Iniciar em modo watch (auto-reload)
npm run start:debug        # Iniciar em modo debug
npm run build              # Build do projeto
npm run start:prod         # Iniciar em produção

# Prisma
npm run prisma:generate    # Gerar Prisma Client
npm run prisma:migrate     # Executar migrations
npm run prisma:seed        # Popular banco com dados
npm run prisma:studio      # Abrir Prisma Studio (interface visual)
npm run prisma:push        # Push schema para o banco (sem migrations)

# Utilitários
npm run update:passwords   # Atualizar senhas de usuários
```

---

## 🎨 Configuração do Frontend

### 1. Navegar para a pasta do frontend

```bash
cd frontend
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar URL da API (opcional)

Se o backend estiver rodando em uma porta diferente de 3000, edite o arquivo:

**`frontend/src/core/services/api.service.ts`**

```typescript
private baseUrl = 'http://localhost:3000/api'; // Ajuste a porta se necessário
```

### 4. Iniciar o servidor frontend

```bash
npm run dev
```

✅ **Aplicação rodando em:** `http://localhost:4200`

### Scripts úteis do frontend

```bash
npm run dev       # Iniciar servidor de desenvolvimento
npm run build     # Build para produção
npm run preview   # Preview da build de produção
```

---

## 📁 Estrutura do Projeto

```
projeto-Gprojeto/
├── back-Gprojetos/                 # Backend NestJS
│   ├── prisma/
│   │   ├── schema.prisma           # Schema do banco de dados
│   │   ├── seed.ts                 # Script de seed
│   │   └── migrations/             # Histórico de migrations
│   ├── src/
│   │   ├── auth/                   # Módulo de autenticação
│   │   │   ├── decorators/         # Decorators customizados
│   │   │   ├── guards/             # Guards (JWT, Roles)
│   │   │   ├── strategies/         # JWT Strategy
│   │   │   └── dto/                # DTOs de autenticação
│   │   ├── users/                  # Módulo de usuários/colaboradores
│   │   ├── clients/                # Módulo de clientes
│   │   ├── projects/               # Módulo de projetos
│   │   ├── avatars/                # Módulo de upload de avatares
│   │   ├── prisma/                 # Prisma Service e Module
│   │   ├── common/                 # Utilitários comuns
│   │   ├── app.module.ts           # Módulo principal
│   │   └── main.ts                 # Entry point
│   ├── uploads/                    # Arquivos de upload (avatares)
│   ├── .env                        # Variáveis de ambiente
│   ├── package.json
│   └── README.md
│
├── frontend/                       # Frontend Angular
│   ├── src/
│   │   ├── app/                    # Configuração da aplicação
│   │   │   ├── app.component.ts    # Componente raiz
│   │   │   └── app.routes.ts       # Rotas principais
│   │   ├── auth/                   # Módulo de autenticação
│   │   │   ├── login/              # Componente de login
│   │   │   ├── auth.guard.ts       # Guard de autenticação
│   │   │   └── auth.service.ts     # Serviço de autenticação
│   │   ├── dashboard/              # Dashboard principal
│   │   │   ├── dashboard.component.* # Componente dashboard
│   │   │   └── dashboard.routes.ts   # Rotas do dashboard
│   │   ├── clients/                # Módulo de clientes
│   │   │   ├── client-list/        # Listagem de clientes
│   │   │   ├── client-form/        # Formulário de cliente
│   │   │   ├── client-details/     # Detalhes do cliente
│   │   │   └── inactive-clients/   # Clientes inativos
│   │   ├── projects/               # Módulo de projetos
│   │   │   ├── project-list/       # Listagem de projetos
│   │   │   └── project-form/       # Formulário de projeto
│   │   ├── collaborators/          # Módulo de colaboradores
│   │   │   ├── collaborator-list/  # Listagem de colaboradores
│   │   │   └── collaborator-form/  # Formulário de colaborador
│   │   ├── core/                   # Core do frontend
│   │   │   ├── models/             # Modelos de dados
│   │   │   └── services/           # Serviços (API, notificações, etc.)
│   │   ├── shared/                 # Componentes compartilhados
│   │   │   ├── components/         # Componentes reutilizáveis
│   │   │   │   ├── modal/          # Componente de modal
│   │   │   │   └── navbar/         # Barra de navegação
│   │   │   └── pipes/              # Pipes customizados
│   │   │       ├── br-currency.pipe.ts  # Formatação de moeda
│   │   │       └── br-date.pipe.ts      # Formatação de data
│   │   └── assets/                 # Recursos estáticos
│   ├── angular.json                # Configuração do Angular
│   ├── package.json
│   └── README.md
│
└── README.md                       # Este arquivo
```

---

## 🔑 Credenciais de Acesso

Após executar o seed (`npm run prisma:seed`), os seguintes usuários estarão disponíveis:

### Usuários Gestor

| Nome | Email | Senha | Papel |
|------|-------|-------|-------|
| Ana Pereira | `gestor@email.com` | `123` | GESTOR |
| Mariana Costa | `mariana.costa@email.com` | `123` | GESTOR |

### Usuários Comercial

| Nome | Email | Senha | Papel |
|------|-------|-------|-------|
| João Silva | `comercial@email.com` | `123` | COMERCIAL |
| Carlos Souza | `carlos.souza@email.com` | `123` | COMERCIAL |

⚠️ **IMPORTANTE**: Altere as senhas padrão em ambiente de produção!

---

## 📚 Documentação da API

### Swagger/OpenAPI

Após iniciar o backend, acesse a documentação interativa:

**URL:** `http://localhost:3000/api`

A documentação Swagger inclui:
- ✅ Todos os endpoints disponíveis
- ✅ Exemplos de requisições e respostas
- ✅ Autenticação Bearer Token
- ✅ Validações e regras de negócio
- ✅ Testes interativos

### Autenticação

A API utiliza **JWT (JSON Web Tokens)** para autenticação.

#### 1. Fazer Login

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
      "id": "180355b3-1104-45df-8b77-59fae150948d",
      "name": "Ana Pereira",
      "email": "gestor@email.com",
      "role": "GESTOR",
      "avatar": "https://picsum.photos/id/241/100/100"
    }
  }
}
```

#### 2. Usar o Token

Inclua o token no header de todas as requisições protegidas:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Principais Endpoints

#### Autenticação
- `POST /api/auth/login` - Fazer login

#### Usuários/Colaboradores
- `GET /api/users` - Listar usuários (GESTOR/COMERCIAL/ADMIN)
- `GET /api/users/me` - Obter usuário logado
- `GET /api/users/:id` - Obter usuário por ID
- `POST /api/users` - Criar usuário (GESTOR/ADMIN)
- `PATCH /api/users/:id` - Atualizar usuário (GESTOR/ADMIN)
- `PATCH /api/users/:id/deactivate` - Desativar usuário (GESTOR/ADMIN)
- `DELETE /api/users/:id` - Excluir usuário (GESTOR/ADMIN)

#### Clientes
- `GET /api/clients` - Listar clientes (filtro: `?filter=active|inactive|all`)
- `GET /api/clients/:id` - Obter cliente por ID
- `POST /api/clients` - Criar cliente
- `PATCH /api/clients/:id` - Atualizar cliente
- `PATCH /api/clients/:id/activate` - Ativar cliente (GESTOR/ADMIN)
- `PATCH /api/clients/:id/deactivate` - Desativar cliente (GESTOR/ADMIN)

#### Projetos
- `GET /api/projects` - Listar projetos (filtros: `?clientId=...&managerId=...&commercialId=...`)
- `GET /api/projects/:id` - Obter projeto por ID
- `GET /api/projects/:id/related` - Listar projetos relacionados ao cliente
- `POST /api/projects` - Criar projeto (GESTOR/ADMIN)
- `PATCH /api/projects/:id` - Atualizar projeto (GESTOR/ADMIN)
- `DELETE /api/projects/:id` - Excluir projeto (GESTOR/ADMIN)

#### Avatares
- `POST /api/avatars` - Upload de avatar (multipart/form-data)
- `DELETE /api/avatars` - Deletar avatar do usuário logado

---

## 🔒 Controle de Acesso

### Papéis e Permissões

| Funcionalidade | GESTOR | COMERCIAL | ADMIN |
|----------------|--------|-----------|-------|
| **Login** | ✅ | ✅ | ✅ |
| **Visualizar usuários** | ✅ | ✅ | ✅ |
| **Criar usuários** | ✅ | ❌ | ✅ |
| **Editar usuários** | ✅ | ❌ | ✅ |
| **Desativar usuários** | ✅ | ❌ | ✅ |
| **Excluir usuários** | ❌ | ❌ | ✅ |
| **Visualizar clientes** | ✅ (todos) | ✅ (relacionados) | ✅ |
| **Criar clientes** | ✅ | ✅ | ✅ |
| **Editar clientes** | ✅ | ✅ | ✅ |
| **Ativar/Desativar clientes** | ✅ | ❌ | ✅ |
| **Visualizar projetos** | ✅ (todos) | ✅ (relacionados) | ✅ |
| **Criar projetos** | ✅ | ❌ | ✅ |
| **Editar projetos** | ✅ | ❌ | ✅ |
| **Excluir projetos** | ✅ | ❌ | ✅ |
| **Upload avatar** | ✅ | ✅ | ✅ |

### Filtros Automáticos

- **GESTOR**: Vê apenas projetos onde é o gestor
- **COMERCIAL**: Vê apenas clientes e projetos onde é o comercial
- **ADMIN**: Vê todos os registros

---

## 🐛 Troubleshooting

### Backend

#### Erro: "Cannot find module '@prisma/client'"

**Solução:**
```bash
cd back-Gprojetos
npm run prisma:generate
```

#### Erro: "Database connection failed"

**Possíveis causas:**
- PostgreSQL não está rodando
- Credenciais incorretas no `.env`
- Banco de dados não foi criado

**Soluções:**
1. Verifique se o PostgreSQL está rodando:
   ```bash
   # Windows
   sc query postgresql-x64-14

   # Linux/Mac
   sudo systemctl status postgresql
   ```

2. Confirme as credenciais no arquivo `.env`:
   ```env
   DATABASE_URL="postgresql://postgres:SUA_SENHA@localhost:5432/gerenciar-projetos?schema=public"
   ```

3. Crie o banco se necessário:
   ```sql
   CREATE DATABASE "gerenciar-projetos";
   ```

#### Erro: "Table does not exist"

**Solução:**
```bash
cd back-Gprojetos
npm run prisma:migrate
```

#### Erro: "JWT_SECRET is not defined"

**Solução:**
- Certifique-se de que o arquivo `.env` existe na pasta `back-Gprojetos`
- Verifique se a variável `JWT_SECRET` está definida no `.env`

#### Erro: "Port 3000 is already in use"

**Solução:**
1. Encerre o processo que está usando a porta 3000
2. Ou altere a porta no `.env`:
   ```env
   PORT=3001
   ```

#### Erro de versão do Prisma

**Solução:**
```bash
cd back-Gprojetos
npm uninstall prisma @prisma/client
npm install prisma@5.19.1 --save-dev
npm install @prisma/client@5.19.1
npm run prisma:generate
```

### Frontend

#### Erro: "Cannot connect to the backend"

**Verificações:**
1. Backend está rodando? (`http://localhost:3000/api`)
2. URL correta no `api.service.ts`?
3. CORS configurado corretamente no backend?

#### Erro: "Token expired" ou "Unauthorized"

**Solução:**
- Faça logout e login novamente
- O token JWT expira em 1 hora (padrão)

#### Erro: "Cannot GET /"

**Solução:**
```bash
cd frontend
npm install
npm run dev
```

#### Página em branco após login

**Verificações:**
1. Abra o console do navegador (F12)
2. Verifique se há erros JavaScript
3. Verifique se o token está sendo salvo no localStorage
4. Teste fazer logout e login novamente

---

## 📝 Validações Implementadas

### Usuários/Colaboradores
- Nome completo: mínimo 3 caracteres
- Email: formato válido e único
- Senha: mínimo 6 caracteres
- Papel: deve ser GESTOR, COMERCIAL ou ADMIN

### Clientes
- Nome: mínimo 3 caracteres
- Data de entrada: não pode ser futura
- Gerente comercial: deve existir e ter papel COMERCIAL

### Projetos
- Título: mínimo 3 caracteres
- Detalhes: máximo 200 caracteres
- Data fim: deve ser posterior à data início
- Orçamento: deve ser maior que zero
- Cliente, Gestor e Comercial: devem existir e ter papéis corretos

---

## 🚀 Deploy

### Backend

1. Configure as variáveis de ambiente de produção
2. Execute o build:
   ```bash
   npm run build
   ```
3. Execute as migrations:
   ```bash
   npm run prisma:migrate
   ```
4. Inicie o servidor:
   ```bash
   npm run start:prod
   ```

### Frontend

1. Execute o build:
   ```bash
   npm run build
   ```
2. Os arquivos estarão na pasta `dist/`
3. Faça deploy dos arquivos estáticos em um servidor web (Nginx, Apache, etc.)

---

## 📞 Suporte e Contribuição

### Recursos Úteis
- **Documentação NestJS**: https://docs.nestjs.com/
- **Documentação Angular**: https://angular.dev/
- **Documentação Prisma**: https://www.prisma.io/docs/
- **Documentação PostgreSQL**: https://www.postgresql.org/docs/

### Ferramentas de Desenvolvimento
- **Prisma Studio**: Interface visual para gerenciar o banco de dados
  ```bash
  npm run prisma:studio
  ```
- **Swagger UI**: Documentação interativa da API
  - `http://localhost:3000/api`

---

## 📄 Licença

Este projeto é de uso privado e não possui licença pública.

---

## 👥 Autores

Desenvolvido com ❤️ usando **NestJS** + **Angular** + **Prisma** + **PostgreSQL**

---

## 🎯 Próximos Passos

Após a configuração completa:

1. ✅ Acesse `http://localhost:4200`
2. ✅ Faça login com `gestor@email.com` / `123`
3. ✅ Explore o dashboard
4. ✅ Crie novos clientes
5. ✅ Crie novos projetos
6. ✅ Teste os filtros
7. ✅ Faça upload de avatar
8. ✅ Explore a documentação da API em `http://localhost:3000/api`

**Bom desenvolvimento! 🚀**

