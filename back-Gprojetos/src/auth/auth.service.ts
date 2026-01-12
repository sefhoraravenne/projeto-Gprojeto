import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { AuthResponseDto } from './dto/auth-response.dto';
import { UserResponseDto } from '../users/dto/user-response.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async login(loginDto: LoginDto): Promise<AuthResponseDto> {
    console.log('🔐 [AuthService] Tentativa de login:', { email: loginDto.email });
    
    const user = await this.prisma.user.findUnique({
      where: { email: loginDto.email },
    });

    console.log('👤 [AuthService] Usuário encontrado:', user ? 'Sim' : 'Não');

    if (!user) {
      console.log('❌ [AuthService] Usuário não encontrado');
      throw new UnauthorizedException('Email ou senha inválidos');
    }

    if (!user.ativo) {
      console.log('❌ [AuthService] Usuário inativo');
      throw new UnauthorizedException('Usuário inativo');
    }

    // Verificar se o usuário tem role permitida (Gestor ou Comercial)
    if (user.role !== 'GESTOR' && user.role !== 'COMERCIAL') {
      console.log('❌ [AuthService] Role não permitida:', user.role);
      throw new UnauthorizedException('Acesso negado: apenas Gestores e Comerciais podem fazer login');
    }

    console.log('🔑 [AuthService] Verificando senha...');
    console.log('🔑 [AuthService] Senha recebida (primeiros 3 chars):', loginDto.password.substring(0, 3) + '***');
    console.log('🔑 [AuthService] Hash no banco (primeiros 20 chars):', user.passwordHash.substring(0, 20) + '...');
    const isPasswordValid = await bcrypt.compare(loginDto.password, user.passwordHash);
    console.log('🔑 [AuthService] Senha válida:', isPasswordValid);
    
    if (!isPasswordValid) {
      // Tentar verificar se a senha antiga ainda funciona (para debug)
      const oldPasswordValid = await bcrypt.compare('123', user.passwordHash);
      console.log('🔍 [AuthService] DEBUG: Senha antiga (123) válida?', oldPasswordValid);
    }

    if (!isPasswordValid) {
      console.log('❌ [AuthService] Senha inválida');
      throw new UnauthorizedException('Email ou senha inválidos');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      roles: [user.role],
    };

    console.log('🎫 [AuthService] Gerando token JWT...');
    const accessToken = this.jwtService.sign(payload);
    console.log('✅ [AuthService] Token gerado com sucesso');

    const userResponse: UserResponseDto = {
      id: user.id,
      name: user.nomeCompleto,
      email: user.email,
      role: user.role,
      avatar: user.avatarUrl || 'https://picsum.photos/id/241/100/100',
    };

    console.log('✅ [AuthService] Login realizado com sucesso para:', user.email);
    return {
      accessToken,
      user: userResponse,
    };
  }

  async validateUser(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user || !user.ativo) {
      return null;
    }

    return {
      userId: user.id,
      email: user.email,
      roles: [user.role],
    };
  }
}

