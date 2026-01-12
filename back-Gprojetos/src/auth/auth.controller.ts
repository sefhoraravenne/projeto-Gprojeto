import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { AuthResponseDto } from './dto/auth-response.dto';
import { Public } from './decorators/public.decorator';
import { StandardResponseDto } from '../common/dto/standard-response.dto';

@ApiTags('Autenticação')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Fazer login' })
  @ApiResponse({
    status: 200,
    description: 'Login realizado com sucesso',
    type: AuthResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Credenciais inválidas' })
  async login(@Body() loginDto: LoginDto): Promise<StandardResponseDto<AuthResponseDto>> {
    console.log('📥 [AuthController] Recebida requisição de login:', { email: loginDto.email });
    try {
      const result = await this.authService.login(loginDto);
      console.log('✅ [AuthController] Login bem-sucedido');
      return {
        status: 'success',
        message: 'Login realizado com sucesso',
        data: result,
      };
    } catch (error) {
      console.error('❌ [AuthController] Erro no login:', error.message);
      throw error;
    }
  }
}

