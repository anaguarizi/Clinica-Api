import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateConsultaDto } from './dto/create-consulta.dto';
import { UpdateConsultaDto } from './dto/update-consulta.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ConsultaEntity } from './entities/consulta.entity';
import { Repository } from 'typeorm';
import { UpdateResult } from 'typeorm/browser';

@Injectable()
export class ConsultaService {
  constructor(
    @InjectRepository(ConsultaEntity)
    private readonly _consultaRepository: Repository<ConsultaEntity>,
  ) {}

  async create(createConsultaDto: CreateConsultaDto): Promise<void> {
    const exists = await this._consultaRepository.findOneBy({
      idPaciente: createConsultaDto.idPaciente,
      idMedico: createConsultaDto.idMedico,
      data: createConsultaDto.data,
    });
    if (exists) {
      throw new HttpException(
        'Consulta já cadastrada no sistema',
        HttpStatus.BAD_REQUEST,
      );
    }
    const consulta = this._consultaRepository.create(createConsultaDto);
    await this._consultaRepository.save(consulta);
  }

  async findAll(): Promise<ConsultaEntity[]> {
    const consultas = await this._consultaRepository.find();
    if (!consultas) {
      throw new HttpException(
        'Não foram encontradas consultas',
        HttpStatus.NOT_FOUND,
      );
    }
    return consultas;
  }

  async findPacienteConsultas(idPaciente: number): Promise<ConsultaEntity[]> {
    return await this._consultaRepository.findBy({
      idPaciente: idPaciente,
    });
  }

  async findMedicoConsultas(idMedico: number): Promise<ConsultaEntity[]> {
    return await this._consultaRepository.findBy({
      idMedico: idMedico,
    });
  }

  async findOneById(id: number): Promise<ConsultaEntity> {
    const consulta = await this._consultaRepository.findOneBy({ id: id });
    if (!consulta) {
      throw new HttpException('Consulta não encontrada', HttpStatus.NOT_FOUND);
    }
    return consulta;
  }

  async update(
    id: number,
    updateConsultaDto: UpdateConsultaDto,
  ): Promise<UpdateResult> {
    await this.findOneById(id);
    return await this._consultaRepository.update(id, updateConsultaDto);
  }

  async remove(id: number): Promise<void> {
    await this.findOneById(id);
    await this._consultaRepository.delete(id);
  }
}
