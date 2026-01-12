import {
  Controller,
  Post,
  Patch,
  Delete,
  Param,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { AvatarsService } from './avatars.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Role } from '@prisma/client';
import { StandardResponseDto } from '../common/dto/standard-response.dto';
import { CreateAvatarDto } from './dto/create-avatar.dto';
import { UpdateAvatarDto } from './dto/update-avatar.dto';
import { AvatarResponseDto } from './dto/avatar-response.dto';
import { memoryStorage } from 'multer';

@ApiTags('Avatares')
@ApiBearerAuth('bearerAuth')
@Controller('avatars')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AvatarsController {
  constructor(private readonly avatarsService: AvatarsService) {}

  @Post()
  @Roles(Role.GESTOR, Role.COMERCIAL, Role.ADMIN)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
      limits: {
        fileSize: 5 * 1024 * 1024, // 5MB
      },
      fileFilter: (req, file, cb) => {
        const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
        if (allowedMimeTypes.includes(file.mimetype)) {
          cb(null, true);
        } else {
          cb(new Error('Tipo de arquivo não permitido. Use apenas imagens (JPEG, PNG, GIF, WEBP)'), false);
        }
      },
    }),
  )
  @ApiOperation({ summary: 'Criar avatar para usuário logado' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
          description: 'Arquivo de imagem do avatar',
        },
      },
      required: ['file'],
    },
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Avatar criado com sucesso',
    type: AvatarResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Arquivo inválido' })
  async createAvatar(
    @CurrentUser() user: any,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<StandardResponseDto<{ avatarUrl: string }>> {
    const avatarUrl = await this.avatarsService.uploadAvatar(user.userId, file);
    return {
      status: 'success',
      message: 'Avatar criado com sucesso',
      data: { avatarUrl },
    };
  }

  @Patch(':userId')
  @Roles(Role.GESTOR, Role.ADMIN)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
      limits: {
        fileSize: 5 * 1024 * 1024, // 5MB
      },
      fileFilter: (req, file, cb) => {
        const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
        if (allowedMimeTypes.includes(file.mimetype)) {
          cb(null, true);
        } else {
          cb(new Error('Tipo de arquivo não permitido. Use apenas imagens (JPEG, PNG, GIF, WEBP)'), false);
        }
      },
    }),
  )
  @ApiOperation({ summary: 'Atualizar avatar de usuário (apenas Gestor/Admin)' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
          description: 'Novo arquivo de imagem do avatar',
        },
      },
      required: ['file'],
    },
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Avatar atualizado com sucesso',
    type: AvatarResponseDto,
  })
  async updateAvatar(
    @Param('userId') userId: string,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<StandardResponseDto<{ avatarUrl: string }>> {
    const avatarUrl = await this.avatarsService.uploadAvatar(userId, file);
    return {
      status: 'success',
      message: 'Avatar atualizado com sucesso',
      data: { avatarUrl },
    };
  }

  @Delete()
  @Roles(Role.GESTOR, Role.COMERCIAL, Role.ADMIN)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Deletar avatar do usuário logado' })
  @ApiResponse({ status: 200, description: 'Avatar deletado com sucesso' })
  async deleteAvatar(@CurrentUser() user: any): Promise<StandardResponseDto> {
    await this.avatarsService.deleteAvatar(user.userId);
    return {
      status: 'success',
      message: 'Avatar deletado com sucesso',
    };
  }
}

