import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, MinLength, IsUUID, IsDateString, IsBoolean } from 'class-validator';

export class UpdateClientDto {
  @ApiProperty({ example: 'Tech Solutions', required: false })
  @IsOptional()
  @IsString()
  @MinLength(3, { message: 'Nome deve ter no mínimo 3 caracteres' })
  name?: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440001', required: false })
  @IsOptional()
  @IsUUID('4', { message: 'ID do comercial inválido' })
  commercialManagerId?: string;

  @ApiProperty({ example: '2023-01-15T12:00:00.000Z', required: false })
  @IsOptional()
  @IsDateString({}, { message: 'Data de entrada inválida' })
  entryDate?: string;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  @IsBoolean()
  active?: boolean;
}






