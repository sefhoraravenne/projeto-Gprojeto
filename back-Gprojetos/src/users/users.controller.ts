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
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { StandardResponseDto } from '../common/dto/standard-response.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { AvatarsService } from '../avatars/avatars.service';
import { memoryStorage } from 'multer';

@ApiTags('Usuários')
@ApiBearerAuth('bearerAuth')
@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly avatarsService: AvatarsService,
  ) {}

  @Post()
  @Roles(Role.GESTOR, Role.ADMIN)
  @ApiOperation({ summary: 'Criar novo usuário' })
  @ApiResponse({ status: 201, description: 'Usuário criado com sucesso', type: UserResponseDto })
  @ApiResponse({ status: 409, description: 'Email já cadastrado' })
  async create(@Body() createUserDto: CreateUserDto): Promise<StandardResponseDto<UserResponseDto>> {
    const user = await this.usersService.create(createUserDto);
    return {
      status: 'success',
      message: 'Usuário criado com sucesso',
      data: user,
    };
  }

  @Get()
  @Roles(Role.GESTOR, Role.COMERCIAL, Role.ADMIN)
  @ApiOperation({ summary: 'Listar todos os usuários' })
  @ApiQuery({ name: 'role', required: false, enum: ['GESTOR', 'COMERCIAL', 'ADMIN'] })
  @ApiResponse({ status: 200, description: 'Lista de usuários', type: [UserResponseDto] })
  async findAll(@Query('role') role?: string): Promise<StandardResponseDto<UserResponseDto[]>> {
    const users = await this.usersService.findAll(role);
    return {
      status: 'success',
      message: 'Usuários listados com sucesso',
      data: users,
    };
  }

  @Get('me')
  @ApiOperation({ summary: 'Obter dados do usuário logado' })
  @ApiResponse({ status: 200, description: 'Dados do usuário', type: UserResponseDto })
  async getMe(@CurrentUser() user: any): Promise<StandardResponseDto<UserResponseDto>> {
    const userData = await this.usersService.findOne(user.userId);
    return {
      status: 'success',
      message: 'Dados do usuário obtidos com sucesso',
      data: userData,
    };
  }

  @Get(':id')
  @Roles(Role.GESTOR, Role.ADMIN)
  @ApiOperation({ summary: 'Obter usuário por ID' })
  @ApiResponse({ status: 200, description: 'Usuário encontrado', type: UserResponseDto })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  async findOne(@Param('id') id: string): Promise<StandardResponseDto<UserResponseDto>> {
    const user = await this.usersService.findOne(id);
    return {
      status: 'success',
      message: 'Usuário encontrado',
      data: user,
    };
  }

  @Patch(':id')
  @Roles(Role.GESTOR, Role.ADMIN)
  @ApiOperation({ summary: 'Atualizar usuário' })
  @ApiResponse({ status: 200, description: 'Usuário atualizado com sucesso', type: UserResponseDto })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<StandardResponseDto<UserResponseDto>> {
    console.log('📥 [UsersController] PATCH /users/:id - ID:', id);
    console.log('📥 [UsersController] Dados recebidos:', JSON.stringify(updateUserDto, null, 2));
    const user = await this.usersService.update(id, updateUserDto);
    console.log('✅ [UsersController] Usuário atualizado com sucesso');
    return {
      status: 'success',
      message: 'Usuário atualizado com sucesso',
      data: user,
    };
  }

  @Patch(':id/deactivate')
  @Roles(Role.GESTOR, Role.ADMIN)
  @ApiOperation({ summary: 'Desativar usuário' })
  @ApiResponse({ status: 200, description: 'Usuário desativado com sucesso', type: UserResponseDto })
  async deactivate(@Param('id') id: string): Promise<StandardResponseDto<UserResponseDto>> {
    const user = await this.usersService.deactivate(id);
    return {
      status: 'success',
      message: 'Usuário desativado com sucesso',
      data: user,
    };
  }

  @Patch(':id/avatar')
  @ApiOperation({ summary: 'Upload de avatar do usuário' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Avatar atualizado com sucesso', type: UserResponseDto })
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
      limits: {
        fileSize: 5 * 1024 * 1024, // 5MB
      },
      fileFilter: (req, file, cb) => {
        if (!file.mimetype.match(/\/(jpg|jpeg|png|gif|webp)$/)) {
          return cb(new Error('Apenas arquivos de imagem são permitidos!'), false);
        }
        cb(null, true);
      },
    }),
  )
  async uploadAvatar(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<StandardResponseDto<UserResponseDto>> {
    await this.avatarsService.uploadAvatar(id, file);
    const user = await this.usersService.findOne(id);
    return {
      status: 'success',
      message: 'Avatar atualizado com sucesso',
      data: user,
    };
  }

  @Delete(':id')
  @Roles(Role.GESTOR, Role.ADMIN)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Excluir usuário (Gestor/Admin)' })
  @ApiResponse({ status: 200, description: 'Usuário excluído com sucesso' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  async remove(@Param('id') id: string): Promise<StandardResponseDto> {
    await this.usersService.remove(id);
    return {
      status: 'success',
      message: 'Usuário excluído com sucesso',
    };
  }
}

