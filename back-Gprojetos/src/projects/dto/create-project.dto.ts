import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength, MaxLength, IsUUID, IsDateString, IsNumber, Min, ValidateIf } from 'class-validator';

export class CreateProjectDto {
  @ApiProperty({ example: 'Sistema de E-commerce', description: 'Título do projeto' })
  @IsString()
  @IsNotEmpty({ message: 'Título é obrigatório' })
  @MinLength(3, { message: 'Título deve ter no mínimo 3 caracteres' })
  name: string;

  @ApiProperty({ example: 'Desenvolvimento completo de uma plataforma de vendas online B2C.', description: 'Detalhes do projeto', maxLength: 200 })
  @IsString()
  @IsNotEmpty({ message: 'Detalhes são obrigatórios' })
  @MaxLength(200, { message: 'Detalhes devem ter no máximo 200 caracteres' })
  details: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440001', description: 'ID do cliente' })
  @IsString({ message: 'ID do cliente deve ser uma string' })
  @IsNotEmpty({ message: 'Cliente é obrigatório' })
  clientId: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440002', description: 'ID do gestor' })
  @IsString({ message: 'ID do gestor deve ser uma string' })
  @IsNotEmpty({ message: 'Gestor é obrigatório' })
  managerId: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440003', description: 'ID do comercial' })
  @IsString({ message: 'ID do comercial deve ser uma string' })
  @IsNotEmpty({ message: 'Comercial é obrigatório' })
  commercialId: string;

  @ApiProperty({ example: '2024-02-01T12:00:00.000Z', description: 'Data de início (ISO 8601)' })
  @IsDateString({}, { message: 'Data de início inválida' })
  @IsNotEmpty({ message: 'Data de início é obrigatória' })
  startDate: string;

  @ApiProperty({ example: '2024-08-01T12:00:00.000Z', description: 'Data de fim (ISO 8601)' })
  @IsDateString({}, { message: 'Data de fim inválida' })
  @IsNotEmpty({ message: 'Data de fim é obrigatória' })
  endDate: string;

  @ApiProperty({ example: 150000.0, description: 'Orçamento do projeto' })
  @IsNumber({}, { message: 'Orçamento deve ser um número' })
  @IsNotEmpty({ message: 'Orçamento é obrigatório' })
  @Min(0.01, { message: 'Orçamento deve ser maior que zero' })
  budget: number;
}



