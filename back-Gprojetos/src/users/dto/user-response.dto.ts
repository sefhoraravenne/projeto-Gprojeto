import { ApiProperty } from '@nestjs/swagger';
import { Role } from '@prisma/client';

export class UserResponseDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  id: string;

  @ApiProperty({ example: 'Ana Pereira' })
  name: string;

  @ApiProperty({ example: 'ana.pereira@email.com' })
  email: string;

  @ApiProperty({ example: 'GESTOR', enum: ['GESTOR', 'COMERCIAL', 'ADMIN'] })
  role: Role;

  @ApiProperty({ example: 'https://picsum.photos/id/241/100/100', required: false })
  avatar: string;
}






