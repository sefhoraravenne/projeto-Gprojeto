import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { ClientResponseDto } from './dto/client-response.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { StandardResponseDto } from '../common/dto/standard-response.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Clientes')
@ApiBearerAuth('bearerAuth')
@Controller('clients')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Post()
  @Roles(Role.GESTOR, Role.COMERCIAL, Role.ADMIN)
  @ApiOperation({ summary: 'Criar novo cliente' })
  @ApiResponse({ status: 201, description: 'Cliente criado com sucesso', type: ClientResponseDto })
  async create(@Body() createClientDto: CreateClientDto): Promise<StandardResponseDto<ClientResponseDto>> {
    const client = await this.clientsService.create(createClientDto);
    return {
      status: 'success',
      message: 'Cliente criado com sucesso',
      data: client,
    };
  }

  @Get()
  @Roles(Role.GESTOR, Role.COMERCIAL, Role.ADMIN)
  @ApiOperation({ summary: 'Listar clientes' })
  @ApiQuery({ name: 'filter', required: false, enum: ['active', 'inactive', 'all'], description: 'Filtro de status' })
  @ApiResponse({ status: 200, description: 'Lista de clientes', type: [ClientResponseDto] })
  async findAll(
    @CurrentUser() user: any,
    @Query('filter') filter?: 'active' | 'inactive' | 'all',
  ): Promise<StandardResponseDto<ClientResponseDto[]>> {
    console.log('📥 [ClientsController] GET /clients - Filtro:', filter);
    console.log('👤 [ClientsController] Usuário logado:', user.email, 'Role:', user.roles);
    
    // Se for COMERCIAL, filtrar clientes relacionados (direta ou indiretamente)
    if (user.roles.includes(Role.COMERCIAL)) {
      const clients = await this.clientsService.findAllForCommercial(user.userId, filter || 'all');
      console.log('✅ [ClientsController] Clientes encontrados para comercial:', clients.length);
      return {
        status: 'success',
        message: 'Clientes listados com sucesso',
        data: clients,
      };
    }
    
    // Para GESTOR e ADMIN, retornar todos os clientes
    const clients = await this.clientsService.findAll(filter || 'all');
    console.log('✅ [ClientsController] Clientes encontrados:', clients.length);
    return {
      status: 'success',
      message: 'Clientes listados com sucesso',
      data: clients,
    };
  }

  @Get(':id')
  @Roles(Role.GESTOR, Role.COMERCIAL, Role.ADMIN)
  @ApiOperation({ summary: 'Obter cliente por ID' })
  @ApiResponse({ status: 200, description: 'Cliente encontrado', type: ClientResponseDto })
  @ApiResponse({ status: 404, description: 'Cliente não encontrado' })
  async findOne(@Param('id') id: string): Promise<StandardResponseDto<ClientResponseDto>> {
    const client = await this.clientsService.findOne(id);
    return {
      status: 'success',
      message: 'Cliente encontrado',
      data: client,
    };
  }

  @Patch(':id')
  @Roles(Role.GESTOR, Role.COMERCIAL, Role.ADMIN)
  @ApiOperation({ summary: 'Atualizar cliente' })
  @ApiResponse({ status: 200, description: 'Cliente atualizado com sucesso', type: ClientResponseDto })
  @ApiResponse({ status: 404, description: 'Cliente não encontrado' })
  async update(
    @Param('id') id: string,
    @Body() updateClientDto: UpdateClientDto,
  ): Promise<StandardResponseDto<ClientResponseDto>> {
    const client = await this.clientsService.update(id, updateClientDto);
    return {
      status: 'success',
      message: 'Cliente atualizado com sucesso',
      data: client,
    };
  }

  @Patch(':id/activate')
  @Roles(Role.GESTOR, Role.ADMIN)
  @ApiOperation({ summary: 'Ativar cliente' })
  @ApiResponse({ status: 200, description: 'Cliente ativado com sucesso', type: ClientResponseDto })
  async activate(@Param('id') id: string): Promise<StandardResponseDto<ClientResponseDto>> {
    const client = await this.clientsService.activate(id);
    return {
      status: 'success',
      message: 'Cliente ativado com sucesso',
      data: client,
    };
  }

  @Patch(':id/deactivate')
  @Roles(Role.GESTOR, Role.ADMIN)
  @ApiOperation({ summary: 'Desativar cliente' })
  @ApiResponse({ status: 200, description: 'Cliente desativado com sucesso', type: ClientResponseDto })
  async deactivate(@Param('id') id: string): Promise<StandardResponseDto<ClientResponseDto>> {
    const client = await this.clientsService.deactivate(id);
    return {
      status: 'success',
      message: 'Cliente desativado com sucesso',
      data: client,
    };
  }
}



