import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsEmail,
  MinLength,
  IsEnum,
} from 'class-validator';
import { UsuarioEntity } from '../entities/usuario.entity';
import { ERoles } from '../roles/role-enum';

export class CreateUsuarioDto {
  @ApiProperty({
    example: 'Ana Clara Guarizi de Souza',
    description: 'Nome completo do usuário',
  })
  @IsString({ message: 'O nome deve ser uma string' })
  @IsNotEmpty({ message: 'O nome é obrigatório' })
  @MaxLength(100, { message: 'O nome deve ter no máximo 70 caracteres' })
  nome: UsuarioEntity['nome'];

  @ApiProperty({
    example: 'ana@email.com',
    description: 'E-mail válido do usuário',
  })
  @IsNotEmpty({ message: 'O e-mail é obrigatório' })
  @IsEmail({}, { message: 'Formato de e-mail inválido' })
  email: UsuarioEntity['email'];

  @ApiProperty({
    example: 'Administrador',
    description:
      'Papel do usuário. Exemplos válidos: Administrador, Médico, Paciente, Atendente',
  })
  @IsEnum(ERoles, {
    message:
      'O campo role deve ser um dos seguintes valores: Administrador, Paciente, Médico, Atendente',
  })
  @IsNotEmpty({ message: 'O campo é obrigatório' })
  role: UsuarioEntity['role'];

  @ApiProperty({
    example: 'MinhaSenha123',
    description: 'Senha do usuário (mínimo 8 caracteres)',
  })
  @IsString()
  @IsNotEmpty({ message: 'A senha é obrigatória' })
  @MinLength(8, { message: 'A senha deve ter pelo menos 8 caracteres' })
  @MaxLength(128, { message: 'A senha deve ter no máximo 128 caracteres' })
  senha: UsuarioEntity['senha'];
}
