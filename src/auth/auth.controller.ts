import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() body: { usuario: string; senha: string }) {
    const user = await this.authService.validarUsuario(
      body.usuario,
      body.senha,
    );
    return this.authService.login(user);
  }
}
