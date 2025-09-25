// src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsuariosService } from '../usuarios/usuarios.service';
import { LoginDTO } from './dto/LoginDTO';

@Injectable()
export class AuthService {
  constructor(
    private readonly usuariosService: UsuariosService,
    private readonly jwtService: JwtService,
  ) {}

  async login(dto: LoginDTO) {
    const usuario = await this.usuariosService.findByEmail(dto.email);
    if (!usuario) throw new UnauthorizedException('Usuário não encontrado');

    const senhaOk = await bcrypt.compare(dto.senha, usuario.senha);
    if (!senhaOk) throw new UnauthorizedException('Senha inválida');

    const payload = { sub: usuario.id, email: usuario.email };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
