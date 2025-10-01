import { UsuarioEntity } from 'src/usuario/entities/usuario.entity';
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEmail } from 'class-validator';

export class LoginUsuarioDto {
  @ApiProperty({
    example: 'ana@email.com',
    description: 'Email de login do usuário',
  })
  @IsNotEmpty({ message: 'O email é obrigatório' })
  @IsEmail({}, { message: 'Email inválido' })
  email: UsuarioEntity['email'];

  @ApiProperty({
    example: 'MinhaSenha123',
    description: 'Senha do usuário (mínimo 8 caracteres)',
  })
  @IsString()
  @IsNotEmpty({ message: 'A senha é obrigatória' })
  senha: UsuarioEntity['senha'];
}
