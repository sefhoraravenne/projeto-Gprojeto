# ⚠️ IMPORTANTE: Executar Seed Novamente

## Problema Identificado

O banco de dados ainda contém senhas antigas (hash de "123"), mas o código agora espera senhas com 6 caracteres ("123456").

O seed foi corrigido para **atualizar as senhas** quando os usuários já existem.

## Solução

Execute o seed novamente para atualizar todas as senhas no banco de dados:

```bash
cd back-Gprojetos
npm run prisma:seed
```

## O que foi corrigido

1. **Seed atualizado**: Agora o `upsert` atualiza a `passwordHash` quando o usuário já existe
2. **Logs adicionados**: Mais informações de debug no processo de autenticação

## Após executar o seed

As credenciais serão:
- **Email**: `gestor@email.com`
- **Senha**: `123456`

- **Email**: `comercial@email.com`
- **Senha**: `123456`

## Verificação

Após executar o seed, tente fazer login novamente. Os logs no backend mostrarão:
- `🔑 [AuthService] Senha válida: true` (ao invés de `false`)






