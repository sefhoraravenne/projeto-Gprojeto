import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ProjectResponseDto } from './dto/project-response.dto';

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  async create(createProjectDto: CreateProjectDto): Promise<ProjectResponseDto> {
    // Validar cliente
    const client = await this.prisma.client.findUnique({
      where: { id: createProjectDto.clientId },
    });

    if (!client) {
      throw new NotFoundException('Cliente não encontrado');
    }

    // Validar gestor
    const gestor = await this.prisma.user.findUnique({
      where: { id: createProjectDto.managerId },
    });

    if (!gestor) {
      throw new NotFoundException('Gestor não encontrado');
    }

    if (gestor.role !== 'GESTOR') {
      throw new BadRequestException('Usuário selecionado não é um gestor');
    }

    // Validar comercial
    const comercial = await this.prisma.user.findUnique({
      where: { id: createProjectDto.commercialId },
    });

    if (!comercial) {
      throw new NotFoundException('Comercial não encontrado');
    }

    if (comercial.role !== 'COMERCIAL') {
      throw new BadRequestException('Usuário selecionado não é um comercial');
    }

    // Validar datas
    const startDate = new Date(createProjectDto.startDate);
    const endDate = new Date(createProjectDto.endDate);

    if (endDate <= startDate) {
      throw new BadRequestException('Data de fim deve ser posterior à data de início');
    }

    // Converter datas para UTC meio-dia
    const utcStartDate = new Date(Date.UTC(
      startDate.getFullYear(),
      startDate.getMonth(),
      startDate.getDate(),
      12, 0, 0, 0
    ));

    const utcEndDate = new Date(Date.UTC(
      endDate.getFullYear(),
      endDate.getMonth(),
      endDate.getDate(),
      12, 0, 0, 0
    ));

    const project = await this.prisma.project.create({
      data: {
        titulo: createProjectDto.name,
        detalhes: createProjectDto.details,
        clienteId: createProjectDto.clientId,
        gestorId: createProjectDto.managerId,
        comercialId: createProjectDto.commercialId,
        dataInicio: utcStartDate,
        dataFim: utcEndDate,
        orcamento: createProjectDto.budget,
      },
      include: {
        cliente: {
          select: {
            id: true,
            nome: true,
          },
        },
        gestor: {
          select: {
            id: true,
            nomeCompleto: true,
          },
        },
        comercial: {
          select: {
            id: true,
            nomeCompleto: true,
          },
        },
      },
    });

    return this.toResponseDtoWithRelations(project);
  }

  async findAll(filters?: { clientId?: string; managerId?: string; commercialId?: string }): Promise<ProjectResponseDto[]> {
    console.log('🔍 [ProjectsService] findAll - Filtros:', filters);
    const where: any = {};

    if (filters?.clientId) {
      where.clienteId = filters.clientId;
    }

    if (filters?.managerId) {
      where.gestorId = filters.managerId;
    }

    if (filters?.commercialId) {
      where.comercialId = filters.commercialId;
    }

    console.log('🔍 [ProjectsService] Where clause:', JSON.stringify(where, null, 2));

    const projects = await this.prisma.project.findMany({
      where,
      include: {
        cliente: {
          select: {
            id: true,
            nome: true,
          },
        },
        gestor: {
          select: {
            id: true,
            nomeCompleto: true,
          },
        },
        comercial: {
          select: {
            id: true,
            nomeCompleto: true,
          },
        },
      },
      orderBy: { criadoEm: 'desc' },
    });

    console.log('📊 [ProjectsService] Projetos encontrados no DB:', projects.length);
    if (projects.length > 0) {
      console.log('📋 [ProjectsService] Primeiro projeto do DB:', JSON.stringify(projects[0], null, 2));
    }

    const mappedProjects = projects.map((project) => {
      const mapped = this.toResponseDtoWithRelations(project);
      console.log('🔄 [ProjectsService] Projeto mapeado:', JSON.stringify(mapped, null, 2));
      return mapped;
    });

    console.log('✅ [ProjectsService] Total de projetos mapeados:', mappedProjects.length);
    return mappedProjects;
  }

  async findOne(id: string): Promise<ProjectResponseDto> {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: {
        cliente: {
          select: {
            id: true,
            nome: true,
          },
        },
        gestor: {
          select: {
            id: true,
            nomeCompleto: true,
          },
        },
        comercial: {
          select: {
            id: true,
            nomeCompleto: true,
          },
        },
      },
    });

    if (!project) {
      throw new NotFoundException('Projeto não encontrado');
    }

    return this.toResponseDtoWithRelations(project);
  }

  async findByClientId(clientId: string): Promise<ProjectResponseDto[]> {
    console.log('🔍 [ProjectsService] findByClientId - ClientId:', clientId);
    const projects = await this.prisma.project.findMany({
      where: { clienteId: clientId },
      include: {
        cliente: {
          select: {
            id: true,
            nome: true,
          },
        },
        gestor: {
          select: {
            id: true,
            nomeCompleto: true,
          },
        },
        comercial: {
          select: {
            id: true,
            nomeCompleto: true,
          },
        },
      },
      orderBy: { criadoEm: 'desc' },
    });

    console.log('📊 [ProjectsService] Projetos encontrados para cliente:', projects.length);
    if (projects.length > 0) {
      console.log('📋 [ProjectsService] Primeiro projeto do DB:', JSON.stringify(projects[0], null, 2));
    }

    const mappedProjects = projects.map((project) => {
      const mapped = this.toResponseDtoWithRelations(project);
      console.log('🔄 [ProjectsService] Projeto mapeado:', JSON.stringify(mapped, null, 2));
      return mapped;
    });

    console.log('✅ [ProjectsService] Total de projetos mapeados:', mappedProjects.length);
    return mappedProjects;
  }

  async update(id: string, updateProjectDto: UpdateProjectDto): Promise<ProjectResponseDto> {
    console.log('🔄 [ProjectsService] update - ID:', id);
    console.log('🔄 [ProjectsService] update - DTO:', JSON.stringify(updateProjectDto, null, 2));
    
    const project = await this.prisma.project.findUnique({
      where: { id },
    });

    if (!project) {
      console.error('❌ [ProjectsService] Projeto não encontrado:', id);
      throw new NotFoundException('Projeto não encontrado');
    }
    
    console.log('✅ [ProjectsService] Projeto encontrado:', project.id);

    // Validar cliente se fornecido
    if (updateProjectDto.clientId) {
      const client = await this.prisma.client.findUnique({
        where: { id: updateProjectDto.clientId },
      });

      if (!client) {
        throw new NotFoundException('Cliente não encontrado');
      }
    }

    // Validar gestor se fornecido
    if (updateProjectDto.managerId) {
      const gestor = await this.prisma.user.findUnique({
        where: { id: updateProjectDto.managerId },
      });

      if (!gestor) {
        throw new NotFoundException('Gestor não encontrado');
      }

      if (gestor.role !== 'GESTOR') {
        throw new BadRequestException('Usuário selecionado não é um gestor');
      }
    }

    // Validar comercial se fornecido
    if (updateProjectDto.commercialId) {
      const comercial = await this.prisma.user.findUnique({
        where: { id: updateProjectDto.commercialId },
      });

      if (!comercial) {
        throw new NotFoundException('Comercial não encontrado');
      }

      if (comercial.role !== 'COMERCIAL') {
        throw new BadRequestException('Usuário selecionado não é um comercial');
      }
    }

    // Validar datas se fornecidas
    const startDate = updateProjectDto.startDate ? new Date(updateProjectDto.startDate) : new Date(project.dataInicio);
    const endDate = updateProjectDto.endDate ? new Date(updateProjectDto.endDate) : new Date(project.dataFim);

    if (endDate <= startDate) {
      throw new BadRequestException('Data de fim deve ser posterior à data de início');
    }

    // Converter datas para UTC meio-dia
    const updateData: any = {};
    if (updateProjectDto.name !== undefined) updateData.titulo = updateProjectDto.name;
    if (updateProjectDto.details !== undefined) updateData.detalhes = updateProjectDto.details;
    if (updateProjectDto.clientId !== undefined) updateData.clienteId = updateProjectDto.clientId;
    if (updateProjectDto.managerId !== undefined) updateData.gestorId = updateProjectDto.managerId;
    if (updateProjectDto.commercialId !== undefined) updateData.comercialId = updateProjectDto.commercialId;
    if (updateProjectDto.startDate !== undefined) {
      updateData.dataInicio = new Date(Date.UTC(
        startDate.getFullYear(),
        startDate.getMonth(),
        startDate.getDate(),
        12, 0, 0, 0
      ));
    }
    if (updateProjectDto.endDate !== undefined) {
      updateData.dataFim = new Date(Date.UTC(
        endDate.getFullYear(),
        endDate.getMonth(),
        endDate.getDate(),
        12, 0, 0, 0
      ));
    }
    if (updateProjectDto.budget !== undefined) updateData.orcamento = updateProjectDto.budget;

    const updatedProject = await this.prisma.project.update({
      where: { id },
      data: updateData,
      include: {
        cliente: {
          select: {
            id: true,
            nome: true,
          },
        },
        gestor: {
          select: {
            id: true,
            nomeCompleto: true,
          },
        },
        comercial: {
          select: {
            id: true,
            nomeCompleto: true,
          },
        },
      },
    });

    return this.toResponseDtoWithRelations(updatedProject);
  }

  async remove(id: string): Promise<void> {
    const project = await this.prisma.project.findUnique({
      where: { id },
    });

    if (!project) {
      throw new NotFoundException('Projeto não encontrado');
    }

    await this.prisma.project.delete({
      where: { id },
    });
  }

  private toResponseDto(project: any): ProjectResponseDto {
    return {
      id: project.id,
      name: project.titulo,
      details: project.detalhes,
      clientId: project.clienteId,
      managerId: project.gestorId,
      commercialId: project.comercialId,
      startDate: project.dataInicio.toISOString(),
      endDate: project.dataFim.toISOString(),
      budget: Number(project.orcamento),
    };
  }

  private toResponseDtoWithRelations(project: any): ProjectResponseDto {
    const dto = {
      id: project.id,
      name: project.titulo,
      details: project.detalhes,
      clientId: project.clienteId,
      clientName: project.cliente?.nome || undefined,
      managerId: project.gestorId,
      managerName: project.gestor?.nomeCompleto || undefined,
      commercialId: project.comercialId,
      commercialName: project.comercial?.nomeCompleto || undefined,
      startDate: project.dataInicio.toISOString(),
      endDate: project.dataFim.toISOString(),
      budget: Number(project.orcamento),
    };
    console.log('🔄 [ProjectsService] toResponseDtoWithRelations - Input:', {
      id: project.id,
      titulo: project.titulo,
      cliente: project.cliente,
      gestor: project.gestor,
      comercial: project.comercial,
      orcamento: project.orcamento,
    });
    console.log('🔄 [ProjectsService] toResponseDtoWithRelations - Output:', JSON.stringify(dto, null, 2));
    return dto;
  }
}



