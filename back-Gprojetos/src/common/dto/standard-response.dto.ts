import { ApiProperty } from '@nestjs/swagger';

export class StandardResponseDto<T = any> {
  @ApiProperty({ example: 'success', enum: ['success', 'error'] })
  status: 'success' | 'error';

  @ApiProperty({ example: 'Operação realizada com sucesso' })
  message: string;

  @ApiProperty({ required: false })
  data?: T;

  @ApiProperty({ required: false })
  errors?: Record<string, string>;
}






