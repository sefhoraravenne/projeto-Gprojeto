import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { writeFile, unlink, mkdir } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';

@Injectable()
export class AvatarsService {
  private readonly uploadPath = join(process.cwd(), 'uploads', 'avatars');

  constructor(private prisma: PrismaService) {
    this.ensureUploadDirectoryExists();
  }

  private async ensureUploadDirectoryExists() {
    if (!existsSync(this.uploadPath)) {
      await mkdir(this.uploadPath, { recursive: true });
    }
  }

  async uploadAvatar(userId: string, file: Express.Multer.File): Promise<string> {
    if (!file) {
      throw new BadRequestException('Arquivo não fornecido');
    }

    // Validar tipo de arquivo
    const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedMimeTypes.includes(file.mimetype)) {
      throw new BadRequestException('Tipo de arquivo não permitido. Use apenas imagens (JPEG, PNG, GIF, WEBP)');
    }

    // Validar tamanho (máximo 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      throw new BadRequestException('Arquivo muito grande. Tamanho máximo: 5MB');
    }

    // Gerar nome único para o arquivo
    const fileExtension = file.originalname.split('.').pop();
    const fileName = `${userId}-${Date.now()}.${fileExtension}`;
    const filePath = join(this.uploadPath, fileName);

    try {
      // Salvar arquivo
      await writeFile(filePath, file.buffer);

      // Verificar se já existe avatar para este usuário
      const existingAvatar = await this.prisma.avatar.findUnique({
        where: { userId },
      });

      // Se existir, deletar arquivo antigo
      if (existingAvatar) {
        try {
          const oldFilePath = join(this.uploadPath, existingAvatar.filename);
          if (existsSync(oldFilePath)) {
            await unlink(oldFilePath);
          }
        } catch (error) {
          console.error('Erro ao deletar avatar antigo:', error);
        }

        // Atualizar registro
        await this.prisma.avatar.update({
          where: { userId },
          data: {
            filename: fileName,
            path: filePath,
            mimetype: file.mimetype,
            size: file.size,
          },
        });
      } else {
        // Criar novo registro
        await this.prisma.avatar.create({
          data: {
            userId,
            filename: fileName,
            path: filePath,
            mimetype: file.mimetype,
            size: file.size,
          },
        });
      }

      // Atualizar avatarUrl no User
      // URL que será servida pelo servidor estático
      const baseUrl = process.env.BACKEND_URL || 'http://localhost:3000';
      const avatarUrl = `${baseUrl}/uploads/avatars/${fileName}`;
      await this.prisma.user.update({
        where: { id: userId },
        data: { avatarUrl },
      });

      return avatarUrl;
    } catch (error) {
      // Se der erro, tentar deletar o arquivo criado
      try {
        if (existsSync(filePath)) {
          await unlink(filePath);
        }
      } catch (unlinkError) {
        console.error('Erro ao limpar arquivo após falha:', unlinkError);
      }
      throw new BadRequestException('Erro ao salvar avatar: ' + error.message);
    }
  }

  async deleteAvatar(userId: string): Promise<void> {
    const avatar = await this.prisma.avatar.findUnique({
      where: { userId },
    });

    if (avatar) {
      try {
        const filePath = join(this.uploadPath, avatar.filename);
        if (existsSync(filePath)) {
          await unlink(filePath);
        }
      } catch (error) {
        console.error('Erro ao deletar arquivo de avatar:', error);
      }

      await this.prisma.avatar.delete({
        where: { userId },
      });

      // Resetar avatarUrl no User
      await this.prisma.user.update({
        where: { id: userId },
        data: { avatarUrl: 'https://picsum.photos/id/241/100/100' },
      });
    }
  }

  getAvatarPath(filename: string): string {
    return join(this.uploadPath, filename);
  }
}

