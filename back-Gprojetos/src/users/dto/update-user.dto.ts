import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsOptional, IsString, MinLength, IsUrl, IsBoolean } from 'class-validator';
import { Role } from '@prisma/client';

export class UpdateUserDto {
  @ApiProperty({ example: 'Ana Pereira', required: false })
  @IsOptional()
  @IsString()
  @MinLength(3, { message: 'Nome deve ter no mínimo 3 caracteres' })
  nomeCompleto?: string;

  @ApiProperty({ example: 'ana.pereira@email.com', required: false })
  @IsOptional()
  @IsEmail({}, { message: 'Email inválido' })
  email?: string;

  @ApiProperty({ example: '123456', required: false, minLength: 6 })
  @IsOptional()
  @IsString()
  @MinLength(6, { message: 'Senha deve ter no mínimo 6 caracteres' })
  password?: string;

  @ApiProperty({ example: 'GESTOR', enum: ['GESTOR', 'COMERCIAL', 'ADMIN'], required: false })
  @IsOptional()
  @IsEnum(Role, { message: 'Role inválida' })
  role?: Role;

  @ApiProperty({ example: 'https://picsum.photos/id/241/100/100', required: false })
  @IsOptional()
  @IsString({ message: 'URL do avatar deve ser uma string' })
  avatarUrl?: string;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  @IsBoolean()
  ativo?: boolean;
}



