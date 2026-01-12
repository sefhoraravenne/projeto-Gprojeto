import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsNotEmpty, IsString, MinLength, IsOptional, IsUrl } from 'class-validator';
import { Role } from '@prisma/client';

export class CreateUserDto {
  @ApiProperty({ example: 'Ana Pereira', description: 'Nome completo do usuário' })
  @IsString()
  @IsNotEmpty({ message: 'Nome completo é obrigatório' })
  @MinLength(3, { message: 'Nome deve ter no mínimo 3 caracteres' })
  nomeCompleto: string;

  @ApiProperty({ example: 'ana.pereira@email.com', description: 'Email do usuário' })
  @IsEmail({}, { message: 'Email inválido' })
  @IsNotEmpty({ message: 'Email é obrigatório' })
  email: string;

  @ApiProperty({ example: '123456', description: 'Senha do usuário', minLength: 6 })
  @IsString()
  @IsNotEmpty({ message: 'Senha é obrigatória' })
  @MinLength(6, { message: 'Senha deve ter no mínimo 6 caracteres' })
  password: string;

  @ApiProperty({ example: 'GESTOR', enum: ['GESTOR', 'COMERCIAL', 'ADMIN'], description: 'Cargo do usuário' })
  @IsEnum(Role, { message: 'Role inválida' })
  @IsNotEmpty({ message: 'Role é obrigatória' })
  role: Role;

  @ApiProperty({ example: 'https://picsum.photos/id/241/100/100', required: false })
  @IsOptional()
  @IsUrl({}, { message: 'URL do avatar inválida' })
  avatarUrl?: string;
}






