import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed...');

  // Limpar dados existentes (opcional - comentar em produção)
  // await prisma.project.deleteMany();
  // await prisma.client.deleteMany();
  // await prisma.user.deleteMany();

  // Criar usuários
  const saltRounds = 10;
  const passwordHash = await bcrypt.hash('123456', saltRounds);

  const gestor1 = await prisma.user.upsert({
    where: { email: 'gestor@email.com' },
    update: {
      passwordHash, // Atualizar senha se usuário já existir
      ativo: true,
    },
    create: {
      nomeCompleto: 'Ana Pereira',
      email: 'gestor@email.com',
      passwordHash,
      role: Role.GESTOR,
      avatarUrl: 'https://picsum.photos/id/237/100/100',
      ativo: true,
    },
  });

  const comercial1 = await prisma.user.upsert({
    where: { email: 'comercial@email.com' },
    update: {
      passwordHash, // Atualizar senha se usuário já existir
      ativo: true,
    },
    create: {
      nomeCompleto: 'Carlos Souza',
      email: 'comercial@email.com',
      passwordHash,
      role: Role.COMERCIAL,
      avatarUrl: 'https://picsum.photos/id/238/100/100',
      ativo: true,
    },
  });

  const gestor2 = await prisma.user.upsert({
    where: { email: 'mariana.costa@email.com' },
    update: {
      passwordHash, // Atualizar senha se usuário já existir
      ativo: true,
    },
    create: {
      nomeCompleto: 'Mariana Costa',
      email: 'mariana.costa@email.com',
      passwordHash,
      role: Role.GESTOR,
      avatarUrl: 'https://picsum.photos/id/239/100/100',
      ativo: true,
    },
  });

  const comercial2 = await prisma.user.upsert({
    where: { email: 'joao.silva@email.com' },
    update: {
      passwordHash, // Atualizar senha se usuário já existir
      ativo: true,
    },
    create: {
      nomeCompleto: 'João Silva',
      email: 'joao.silva@email.com',
      passwordHash,
      role: Role.COMERCIAL,
      avatarUrl: 'https://picsum.photos/id/240/100/100',
      ativo: true,
    },
  });

  console.log('✅ Usuários criados');

  // Criar clientes
  const client1 = await prisma.client.upsert({
    where: { id: 'client-1' },
    update: {},
    create: {
      id: 'client-1',
      nome: 'Tech Solutions',
      comercialId: comercial1.id,
      dataEntrada: new Date(Date.UTC(2023, 0, 15, 12, 0, 0, 0)), // 2023-01-15
      ativo: true,
    },
  });

  const client2 = await prisma.client.upsert({
    where: { id: 'client-2' },
    update: {},
    create: {
      id: 'client-2',
      nome: 'Inova Corp',
      comercialId: comercial2.id,
      dataEntrada: new Date(Date.UTC(2022, 10, 20, 12, 0, 0, 0)), // 2022-11-20
      ativo: true,
    },
  });

  const client3 = await prisma.client.upsert({
    where: { id: 'client-3' },
    update: {},
    create: {
      id: 'client-3',
      nome: 'Future Systems',
      comercialId: comercial1.id,
      dataEntrada: new Date(Date.UTC(2023, 4, 10, 12, 0, 0, 0)), // 2023-05-10
      ativo: false,
    },
  });

  const client4 = await prisma.client.upsert({
    where: { id: 'client-4' },
    update: {},
    create: {
      id: 'client-4',
      nome: 'Global Connect',
      comercialId: comercial2.id,
      dataEntrada: new Date(Date.UTC(2023, 7, 1, 12, 0, 0, 0)), // 2023-08-01
      ativo: true,
    },
  });

  console.log('✅ Clientes criados');

  // Criar projetos
  const project1 = await prisma.project.upsert({
    where: { id: 'project-1' },
    update: {},
    create: {
      id: 'project-1',
      titulo: 'Sistema de E-commerce',
      detalhes: 'Desenvolvimento completo de uma plataforma de vendas online B2C.',
      clienteId: client1.id,
      gestorId: gestor1.id,
      comercialId: comercial1.id,
      dataInicio: new Date(Date.UTC(2024, 1, 1, 12, 0, 0, 0)), // 2024-02-01
      dataFim: new Date(Date.UTC(2024, 7, 1, 12, 0, 0, 0)), // 2024-08-01
      orcamento: 150000.0,
      ativo: true,
    },
  });

  const project2 = await prisma.project.upsert({
    where: { id: 'project-2' },
    update: {},
    create: {
      id: 'project-2',
      titulo: 'Aplicativo Mobile de Saúde',
      detalhes: 'App para iOS e Android para monitoramento de saúde e bem-estar.',
      clienteId: client2.id,
      gestorId: gestor2.id,
      comercialId: comercial2.id,
      dataInicio: new Date(Date.UTC(2024, 2, 15, 12, 0, 0, 0)), // 2024-03-15
      dataFim: new Date(Date.UTC(2024, 9, 15, 12, 0, 0, 0)), // 2024-10-15
      orcamento: 250000.0,
      ativo: true,
    },
  });

  const project3 = await prisma.project.upsert({
    where: { id: 'project-3' },
    update: {},
    create: {
      id: 'project-3',
      titulo: 'Plataforma de IA',
      detalhes: 'Plataforma de análise de dados com Machine Learning para o setor financeiro.',
      clienteId: client4.id,
      gestorId: gestor1.id,
      comercialId: comercial2.id,
      dataInicio: new Date(Date.UTC(2024, 4, 20, 12, 0, 0, 0)), // 2024-05-20
      dataFim: new Date(Date.UTC(2024, 11, 20, 12, 0, 0, 0)), // 2024-12-20
      orcamento: 320000.0,
      ativo: true,
    },
  });

  console.log('✅ Projetos criados');

  console.log('\n📋 Credenciais de acesso:');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('Gestor:');
  console.log('  Email: gestor@email.com');
  console.log('  Senha: 123456');
  console.log('\nComercial:');
  console.log('  Email: comercial@email.com');
  console.log('  Senha: 123456');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  console.log('✨ Seed concluído com sucesso!');
}

main()
  .catch((e) => {
    console.error('❌ Erro ao executar seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

