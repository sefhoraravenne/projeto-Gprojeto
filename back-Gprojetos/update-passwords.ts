import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function updatePasswords() {
  console.log('🔐 Iniciando atualização de senhas...');

  const saltRounds = 10;
  const newPasswordHash = await bcrypt.hash('123456', saltRounds);

  console.log('📝 Atualizando senhas para: 123456');

  // Atualizar todos os usuários
  const users = await prisma.user.findMany({
    where: {
      email: {
        in: [
          'gestor@email.com',
          'comercial@email.com',
          'mariana.costa@email.com',
          'joao.silva@email.com',
        ],
      },
    },
  });

  console.log(`👥 Encontrados ${users.length} usuários para atualizar`);

  for (const user of users) {
    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: newPasswordHash },
    });
    console.log(`✅ Senha atualizada para: ${user.email}`);
  }

  console.log('\n✨ Todas as senhas foram atualizadas com sucesso!');
  console.log('📋 Credenciais:');
  console.log('  Email: gestor@email.com');
  console.log('  Senha: 123456');
  console.log('\n  Email: comercial@email.com');
  console.log('  Senha: 123456');
}

updatePasswords()
  .catch((e) => {
    console.error('❌ Erro ao atualizar senhas:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });






