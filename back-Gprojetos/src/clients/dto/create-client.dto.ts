import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength, IsUUID, IsDateString, IsBoolean, IsOptional, ValidateIf } from 'class-validator';

export class CreateClientDto {
  @ApiProperty({ example: 'Tech Solutions', description: 'Nome do cliente' })
  @IsString()
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  @MinLength(3, { message: 'Nome deve ter no mínimo 3 caracteres' })
  name: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440001', description: 'ID do gerente comercial' })
  @IsUUID('4', { message: 'ID do comercial inválido' })
  @IsNotEmpty({ message: 'Gerente comercial é obrigatório' })
  commercialManagerId: string;

  @ApiProperty({ example: '2023-01-15T12:00:00.000Z', description: 'Data de entrada do cliente (ISO 8601)' })
  @IsDateString({}, { message: 'Data de entrada inválida' })
  @IsNotEmpty({ message: 'Data de entrada é obrigatória' })
  entryDate: string;

  @ApiProperty({ example: true, required: false, default: true })
  @IsOptional()
  @IsBoolean()
  active?: boolean;
}






