import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, UpdateResult } from 'typeorm';
import { UsuarioEntity } from './entities/usuario.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(UsuarioEntity)
    private readonly _usuarioRepository: Repository<UsuarioEntity>,
  ) {}

  async create(createUsuarioDto: CreateUsuarioDto): Promise<void> {
    await this.findOneByEmail(createUsuarioDto.email);
    createUsuarioDto.senha = await this.encryptPassword(createUsuarioDto.senha);
    const usuario = this._usuarioRepository.create(createUsuarioDto);
    await this._usuarioRepository.save(usuario);
  }

  async findAll(): Promise<UsuarioEntity[] | null> {
    const listaUsuarios = await this._usuarioRepository.find();
    if (!listaUsuarios) {
      throw new HttpException(
        'Não foram encontrados usuários cadastrados',
        HttpStatus.NOT_FOUND,
      );
    }
    return listaUsuarios;
  }

  async findOne(id: number): Promise<UsuarioEntity | null> {
    const usuario = await this._usuarioRepository.findOneBy({ id: id });
    if (!usuario) {
      throw new HttpException('Usuário não encontrado', HttpStatus.NOT_FOUND);
    }
    return usuario;
  }

  async findOneByEmail(email: string) {
    const usuario = await this._usuarioRepository.findOneBy({ email: email });
    if (!usuario) {
      throw new HttpException('Usuário não encontrado', HttpStatus.NOT_FOUND);
    }
    return usuario;
  }

  async update(
    id: number,
    updateUsuarioDto: UpdateUsuarioDto,
  ): Promise<UpdateResult> {
    await this.findOne(id);
    return await this._usuarioRepository.update(id, updateUsuarioDto);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this._usuarioRepository.delete(id);
  }

  async encryptPassword(senha: string): Promise<string> {
    return await bcrypt.hash(senha, 10);
  }
}
