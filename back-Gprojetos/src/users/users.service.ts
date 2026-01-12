import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto): Promise<UserResponseDto> {
    // Verificar se email já existe
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email já cadastrado');
    }

    // Hash da senha
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(createUserDto.password, saltRounds);

    const user = await this.prisma.user.create({
      data: {
        nomeCompleto: createUserDto.nomeCompleto,
        email: createUserDto.email,
        passwordHash,
        role: createUserDto.role,
        avatarUrl: createUserDto.avatarUrl || 'https://picsum.photos/id/241/100/100',
      },
    });

    return this.toResponseDto(user);
  }

  async findAll(role?: string): Promise<UserResponseDto[]> {
    const where = role ? { role: role as any } : {};
    const users = await this.prisma.user.findMany({
      where,
      orderBy: { nomeCompleto: 'asc' },
    });

    return users.map((user) => this.toResponseDto(user));
  }

  async findOne(id: string): Promise<UserResponseDto> {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    return this.toResponseDto(user);
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<UserResponseDto> {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    // Verificar se email já existe (se estiver sendo alterado)
    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const existingUser = await this.prisma.user.findUnique({
        where: { email: updateUserDto.email },
      });

      if (existingUser) {
        throw new ConflictException('Email já cadastrado');
      }
    }

    // Hash da senha se fornecida
    const updateData: any = {};
    
    if (updateUserDto.nomeCompleto !== undefined) {
      updateData.nomeCompleto = updateUserDto.nomeCompleto;
    }
    if (updateUserDto.email !== undefined) {
      updateData.email = updateUserDto.email;
    }
    if (updateUserDto.role !== undefined) {
      updateData.role = updateUserDto.role;
    }
    if (updateUserDto.ativo !== undefined) {
      updateData.ativo = updateUserDto.ativo;
    }
    if (updateUserDto.avatarUrl !== undefined && updateUserDto.avatarUrl !== null && updateUserDto.avatarUrl !== '') {
      updateData.avatarUrl = updateUserDto.avatarUrl;
    }
    if (updateUserDto.password) {
      const saltRounds = 10;
      updateData.passwordHash = await bcrypt.hash(updateUserDto.password, saltRounds);
    }

    console.log('🔄 [UsersService] Dados de atualização:', JSON.stringify(updateData, null, 2));

    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: updateData,
    });

    return this.toResponseDto(updatedUser);
  }

  async remove(id: string): Promise<void> {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    await this.prisma.user.delete({
      where: { id },
    });
  }

  async deactivate(id: string): Promise<UserResponseDto> {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: { ativo: false },
    });

    return this.toResponseDto(updatedUser);
  }

  private toResponseDto(user: any): UserResponseDto {
    return {
      id: user.id,
      name: user.nomeCompleto,
      email: user.email,
      role: user.role,
      avatar: user.avatarUrl || 'https://picsum.photos/id/241/100/100',
    };
  }
}



