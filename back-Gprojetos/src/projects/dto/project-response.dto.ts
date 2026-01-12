import { ApiProperty } from '@nestjs/swagger';

export class ProjectResponseDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  id: string;

  @ApiProperty({ example: 'Sistema de E-commerce' })
  name: string;

  @ApiProperty({ example: 'Desenvolvimento completo de uma plataforma de vendas online B2C.' })
  details: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440001' })
  clientId: string;

  @ApiProperty({ example: 'Cliente ABC Ltda', required: false })
  clientName?: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440002' })
  managerId: string;

  @ApiProperty({ example: 'João Silva', required: false })
  managerName?: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440003' })
  commercialId: string;

  @ApiProperty({ example: 'Maria Santos', required: false })
  commercialName?: string;

  @ApiProperty({ example: '2024-02-01T12:00:00.000Z' })
  startDate: string;

  @ApiProperty({ example: '2024-08-01T12:00:00.000Z' })
  endDate: string;

  @ApiProperty({ example: 150000.0 })
  budget: number;
}



