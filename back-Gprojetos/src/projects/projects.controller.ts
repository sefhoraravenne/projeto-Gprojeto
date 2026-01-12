import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ProjectResponseDto } from './dto/project-response.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Role } from '@prisma/client';
import { StandardResponseDto } from '../common/dto/standard-response.dto';

@ApiTags('Projetos')
@ApiBearerAuth('bearerAuth')
@Controller('projects')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post()
  @Roles(Role.GESTOR, Role.ADMIN)
  @ApiOperation({ summary: 'Criar novo projeto' })
  @ApiResponse({ status: 201, description: 'Projeto criado com sucesso', type: ProjectResponseDto })
  async create(@Body() createProjectDto: CreateProjectDto): Promise<StandardResponseDto<ProjectResponseDto>> {
    const project = await this.projectsService.create(createProjectDto);
    return {
      status: 'success',
      message: 'Projeto criado com sucesso',
      data: project,
    };
  }

  @Get()
  @Roles(Role.GESTOR, Role.COMERCIAL, Role.ADMIN)
  @ApiOperation({ summary: 'Listar projetos' })
  @ApiQuery({ name: 'clientId', required: false, description: 'Filtrar por cliente' })
  @ApiQuery({ name: 'managerId', required: false, description: 'Filtrar por gestor' })
  @ApiQuery({ name: 'commercialId', required: false, description: 'Filtrar por comercial' })
  @ApiResponse({ status: 200, description: 'Lista de projetos', type: [ProjectResponseDto] })
  async findAll(
    @CurrentUser() user: any,
    @Query('clientId') clientId?: string,
    @Query('managerId') managerId?: string,
    @Query('commercialId') commercialId?: string,
  ): Promise<StandardResponseDto<ProjectResponseDto[]>> {
    console.log('📥 [ProjectsController] GET /projects - Usuário:', user?.userId, 'Role:', user?.roles?.[0]);
    console.log('📥 [ProjectsController] GET /projects - Filtros recebidos:', { clientId, managerId, commercialId });
    
    // Se for GESTOR, filtrar automaticamente pelos projetos onde ele é o gestor
    let finalManagerId = managerId;
    if (user?.roles?.includes('GESTOR') && !managerId) {
      finalManagerId = user.userId;
      console.log('👔 [ProjectsController] GESTOR logado - filtrando por managerId:', finalManagerId);
    }
    
    // Se for COMERCIAL, filtrar automaticamente pelos projetos onde ele é o comercial
    let finalCommercialId = commercialId;
    if (user?.roles?.includes('COMERCIAL') && !commercialId) {
      finalCommercialId = user.userId;
      console.log('💼 [ProjectsController] COMERCIAL logado - filtrando por commercialId:', finalCommercialId);
    }
    
    console.log('📥 [ProjectsController] Filtros finais aplicados:', { clientId, managerId: finalManagerId, commercialId: finalCommercialId });
    const projects = await this.projectsService.findAll({ clientId, managerId: finalManagerId, commercialId: finalCommercialId });
    console.log('✅ [ProjectsController] Projetos encontrados:', projects.length);
    if (projects.length > 0) {
      console.log('📊 [ProjectsController] Primeiro projeto:', JSON.stringify(projects[0], null, 2));
    }
    const response = {
      status: 'success' as const,
      message: 'Projetos listados com sucesso',
      data: projects,
    };
    console.log('📤 [ProjectsController] Resposta enviada com', projects.length, 'projetos');
    return response;
  }

  @Get(':id')
  @Roles(Role.GESTOR, Role.COMERCIAL, Role.ADMIN)
  @ApiOperation({ summary: 'Obter projeto por ID' })
  @ApiResponse({ status: 200, description: 'Projeto encontrado', type: ProjectResponseDto })
  @ApiResponse({ status: 404, description: 'Projeto não encontrado' })
  async findOne(@Param('id') id: string): Promise<StandardResponseDto<ProjectResponseDto>> {
    const project = await this.projectsService.findOne(id);
    return {
      status: 'success',
      message: 'Projeto encontrado',
      data: project,
    };
  }

  @Get(':id/related')
  @Roles(Role.GESTOR, Role.COMERCIAL, Role.ADMIN)
  @ApiOperation({ summary: 'Listar projetos relacionados ao cliente' })
  @ApiResponse({ status: 200, description: 'Projetos relacionados', type: [ProjectResponseDto] })
  async findRelated(@Param('id') clientId: string): Promise<StandardResponseDto<ProjectResponseDto[]>> {
    console.log('📥 [ProjectsController] GET /projects/:id/related - ClientId:', clientId);
    const projects = await this.projectsService.findByClientId(clientId);
    console.log('✅ [ProjectsController] Projetos relacionados encontrados:', projects.length);
    console.log('📊 [ProjectsController] Projetos relacionados:', JSON.stringify(projects, null, 2));
    const response = {
      status: 'success' as const,
      message: 'Projetos relacionados listados com sucesso',
      data: projects,
    };
    console.log('📤 [ProjectsController] Resposta enviada:', JSON.stringify(response, null, 2));
    return response;
  }

  @Patch(':id')
  @Roles(Role.GESTOR, Role.ADMIN)
  @ApiOperation({ summary: 'Atualizar projeto' })
  @ApiResponse({ status: 200, description: 'Projeto atualizado com sucesso', type: ProjectResponseDto })
  @ApiResponse({ status: 404, description: 'Projeto não encontrado' })
  async update(
    @Param('id') id: string,
    @Body() updateProjectDto: UpdateProjectDto,
  ): Promise<StandardResponseDto<ProjectResponseDto>> {
    console.log('📥 [ProjectsController] PATCH /projects/:id - ID:', id);
    console.log('📥 [ProjectsController] Dados recebidos:', JSON.stringify(updateProjectDto, null, 2));
    const project = await this.projectsService.update(id, updateProjectDto);
    console.log('✅ [ProjectsController] Projeto atualizado com sucesso');
    return {
      status: 'success',
      message: 'Projeto atualizado com sucesso',
      data: project,
    };
  }

  @Delete(':id')
  @Roles(Role.GESTOR, Role.ADMIN)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Excluir projeto' })
  @ApiResponse({ status: 200, description: 'Projeto excluído com sucesso' })
  @ApiResponse({ status: 404, description: 'Projeto não encontrado' })
  async remove(@Param('id') id: string): Promise<StandardResponseDto> {
    await this.projectsService.remove(id);
    return {
      status: 'success',
      message: 'Projeto excluído com sucesso',
    };
  }
}



