import { ApiProperty } from '@nestjs/swagger';

export class ClientResponseDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  id: string;

  @ApiProperty({ example: 'Tech Solutions' })
  name: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440001' })
  commercialManagerId: string;

  @ApiProperty({ example: '2023-01-15T12:00:00.000Z' })
  entryDate: string;

  @ApiProperty({ example: true })
  active: boolean;
}






