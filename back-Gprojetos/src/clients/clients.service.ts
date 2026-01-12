import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { ClientResponseDto } from './dto/client-response.dto';

@Injectable()
export class ClientsService {
  constructor(private prisma: PrismaService) {}

  async create(createClientDto: CreateClientDto): Promise<ClientResponseDto> {
    // Validar que o comercial existe
    const comercial = await this.prisma.user.findUnique({
      where: { id: createClientDto.commercialManagerId },
    });

    if (!comercial) {
      throw new NotFoundException('Gerente comercial não encontrado');
    }

    if (comercial.role !== 'COMERCIAL') {
      throw new BadRequestException('Usuário selecionado não é um gerente comercial');
    }

    // Validar que data de entrada não é futura
    const entryDate = new Date(createClientDto.entryDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    entryDate.setHours(0, 0, 0, 0);

    if (entryDate > today) {
      throw new BadRequestException('Data de entrada não pode ser futura');
    }

    // Converter data para UTC meio-dia
    const utcDate = new Date(Date.UTC(
      entryDate.getFullYear(),
      entryDate.getMonth(),
      entryDate.getDate(),
      12, 0, 0, 0
    ));

    const client = await this.prisma.client.create({
      data: {
        nome: createClientDto.name,
        comercialId: createClientDto.commercialManagerId,
        dataEntrada: utcDate,
        ativo: createClientDto.active ?? true,
      },
    });

    return this.toResponseDto(client);
  }

  async findAll(filter: 'active' | 'inactive' | 'all' = 'all'): Promise<ClientResponseDto[]> {
    const where: any = {};
    
    if (filter === 'active') {
      where.ativo = true;
    } else if (filter === 'inactive') {
      where.ativo = false;
    }

    const clients = await this.prisma.client.findMany({
      where,
      orderBy: { nome: 'asc' },
    });

    return clients.map((client) => this.toResponseDto(client));
  }

  async findAllForCommercial(commercialId: string, filter: 'active' | 'inactive' | 'all' = 'all'): Promise<ClientResponseDto[]> {
    console.log('🔍 [ClientsService] findAllForCommercial - CommercialId:', commercialId, 'Filter:', filter);
    
    // Buscar clientes relacionados ao comercial de duas formas:
    // 1. Clientes onde o comercial é o gerente comercial direto (comercialId = commercialId)
    // 2. Clientes que têm projetos onde o comercial é o comercial do projeto
    
    const where: any = {
      OR: [
        // Relação direta: cliente tem este comercial como gerente comercial
        { comercialId: commercialId },
        // Relação indireta: cliente tem projetos onde este comercial é o comercial
        {
          projetos: {
            some: {
              comercialId: commercialId,
            },
          },
        },
      ],
    };
    
    // Aplicar filtro de status se necessário
    if (filter === 'active') {
      where.ativo = true;
    } else if (filter === 'inactive') {
      where.ativo = false;
    }

    const clients = await this.prisma.client.findMany({
      where,
      orderBy: { nome: 'asc' },
    });

    console.log('📊 [ClientsService] Clientes encontrados para comercial:', clients.length);
    if (clients.length > 0) {
      console.log('📋 [ClientsService] Primeiro cliente:', JSON.stringify(clients[0], null, 2));
    }

    return clients.map((client) => this.toResponseDto(client));
  }

  async findOne(id: string): Promise<ClientResponseDto> {
    const client = await this.prisma.client.findUnique({
      where: { id },
    });

    if (!client) {
      throw new NotFoundException('Cliente não encontrado');
    }

    return this.toResponseDto(client);
  }

  async update(id: string, updateClientDto: UpdateClientDto): Promise<ClientResponseDto> {
    const client = await this.prisma.client.findUnique({
      where: { id },
    });

    if (!client) {
      throw new NotFoundException('Cliente não encontrado');
    }

    // Validar comercial se fornecido
    if (updateClientDto.commercialManagerId) {
      const comercial = await this.prisma.user.findUnique({
        where: { id: updateClientDto.commercialManagerId },
      });

      if (!comercial) {
        throw new NotFoundException('Gerente comercial não encontrado');
      }

      if (comercial.role !== 'COMERCIAL') {
        throw new BadRequestException('Usuário selecionado não é um gerente comercial');
      }
    }

    // Validar data se fornecida
    if (updateClientDto.entryDate) {
      const entryDate = new Date(updateClientDto.entryDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      entryDate.setHours(0, 0, 0, 0);

      if (entryDate > today) {
        throw new BadRequestException('Data de entrada não pode ser futura');
      }

      // Converter para UTC meio-dia
      updateClientDto.entryDate = new Date(Date.UTC(
        entryDate.getFullYear(),
        entryDate.getMonth(),
        entryDate.getDate(),
        12, 0, 0, 0
      )).toISOString();
    }

    const updateData: any = {};
    if (updateClientDto.name !== undefined) updateData.nome = updateClientDto.name;
    if (updateClientDto.commercialManagerId !== undefined) updateData.comercialId = updateClientDto.commercialManagerId;
    if (updateClientDto.entryDate !== undefined) updateData.dataEntrada = new Date(updateClientDto.entryDate);
    if (updateClientDto.active !== undefined) updateData.ativo = updateClientDto.active;

    const updatedClient = await this.prisma.client.update({
      where: { id },
      data: updateData,
    });

    return this.toResponseDto(updatedClient);
  }

  async activate(id: string): Promise<ClientResponseDto> {
    const client = await this.prisma.client.findUnique({
      where: { id },
    });

    if (!client) {
      throw new NotFoundException('Cliente não encontrado');
    }

    const updatedClient = await this.prisma.client.update({
      where: { id },
      data: { ativo: true },
    });

    return this.toResponseDto(updatedClient);
  }

  async deactivate(id: string): Promise<ClientResponseDto> {
    const client = await this.prisma.client.findUnique({
      where: { id },
    });

    if (!client) {
      throw new NotFoundException('Cliente não encontrado');
    }

    const updatedClient = await this.prisma.client.update({
      where: { id },
      data: { ativo: false },
    });

    return this.toResponseDto(updatedClient);
  }

  private toResponseDto(client: any): ClientResponseDto {
    return {
      id: client.id,
      name: client.nome,
      commercialManagerId: client.comercialId,
      entryDate: client.dataEntrada.toISOString(),
      active: client.ativo,
    };
  }
}



