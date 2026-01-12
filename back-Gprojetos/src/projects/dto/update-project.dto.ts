import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, MinLength, MaxLength, IsUUID, IsDateString, IsNumber, Min } from 'class-validator';

export class UpdateProjectDto {
  @ApiProperty({ example: 'Sistema de E-commerce', required: false })
  @IsOptional()
  @IsString()
  @MinLength(3, { message: 'Título deve ter no mínimo 3 caracteres' })
  name?: string;

  @ApiProperty({ example: 'Desenvolvimento completo de uma plataforma de vendas online B2C.', required: false, maxLength: 200 })
  @IsOptional()
  @IsString()
  @MaxLength(200, { message: 'Detalhes devem ter no máximo 200 caracteres' })
  details?: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440001', required: false })
  @IsOptional()
  @IsString({ message: 'ID do cliente deve ser uma string' })
  clientId?: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440002', required: false })
  @IsOptional()
  @IsString({ message: 'ID do gestor deve ser uma string' })
  managerId?: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440003', required: false })
  @IsOptional()
  @IsString({ message: 'ID do comercial deve ser uma string' })
  commercialId?: string;

  @ApiProperty({ example: '2024-02-01T12:00:00.000Z', required: false })
  @IsOptional()
  @IsDateString({}, { message: 'Data de início inválida' })
  startDate?: string;

  @ApiProperty({ example: '2024-08-01T12:00:00.000Z', required: false })
  @IsOptional()
  @IsDateString({}, { message: 'Data de fim inválida' })
  endDate?: string;

  @ApiProperty({ example: 150000.0, required: false })
  @IsOptional()
  @IsNumber({}, { message: 'Orçamento deve ser um número' })
  @Min(0.01, { message: 'Orçamento deve ser maior que zero' })
  budget?: number;
}



