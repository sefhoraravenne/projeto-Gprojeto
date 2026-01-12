import { ApiProperty } from '@nestjs/swagger';

export class UploadAvatarResponseDto {
  @ApiProperty({ example: 'http://localhost:3000/uploads/avatars/user-id-1234567890.jpg' })
  avatarUrl: string;
}






