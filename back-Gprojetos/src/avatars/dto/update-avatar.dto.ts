import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsUUID } from 'class-validator';

export class UpdateAvatarDto {
  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'ID do usuário (opcional, se não fornecido usa o usuário logado)',
    required: false,
  })
  @IsOptional()
  @IsUUID('4', { message: 'ID do usuário inválido' })
  userId?: string;
}
