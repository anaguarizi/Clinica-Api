import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginUsuarioDto } from './dto/login-usuario.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(
    @Body()
    body: LoginUsuarioDto,
  ) {
    const user = await this.authService.validarUsuario(body.email, body.senha);
    return this.authService.login(user);
  }
}
