import { ApiProperty } from '@nestjs/swagger';

export class AvatarResponseDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  id: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440001' })
  userId: string;

  @ApiProperty({ example: 'user-id-1234567890.jpg' })
  filename: string;

  @ApiProperty({ example: 'C:\\path\\to\\uploads\\avatars\\user-id-1234567890.jpg' })
  path: string;

  @ApiProperty({ example: 'image/jpeg' })
  mimetype: string;

  @ApiProperty({ example: 102400 })
  size: number;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  criadoEm: Date;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  atualizadoEm: Date;

  @ApiProperty({ example: 'http://localhost:3000/uploads/avatars/user-id-1234567890.jpg' })
  avatarUrl: string;
}






