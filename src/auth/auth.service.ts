import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsuarioEntity } from 'src/usuario/entities/usuario.entity';
import { UsuarioService } from 'src/usuario/usuario.service';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private readonly usuarioService: UsuarioService,
  ) {}

  async validarUsuario(email: string, pass: string): Promise<UsuarioEntity> {
    const usuario = await this.usuarioService.findOneByEmail(email);

    const senhaValida = await bcrypt.compare(pass, usuario.senha);
    if (!senhaValida) {
      throw new UnauthorizedException('Login inválido');
    }

    return usuario;
  }

  login(user: UsuarioEntity) {
    const payload = { username: user.email, sub: user.id };
    return {
      acess_token: this.jwtService.sign(payload),
    };
  }
}
