import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
} from 'class-validator';
import { DefaultEntity } from 'src/utils/default.entity';
import { ConsultaEntity } from '../entities/consulta.entity';

export class CreateConsultaDto extends DefaultEntity {
  @ApiProperty({
    example: '2025-09-26T15:30:00Z',
    description: 'Data e hora da consulta',
  })
  @IsDateString({}, { message: 'O campo deve ser uma string' })
  @IsNotEmpty({ message: 'O campo data é obrigatório' })
  data: ConsultaEntity['data'];

  @ApiProperty({
    example: 'O paciente tem enxaqueca forte após consumir certos medicamentos',
    description:
      'Observações e detalhes sobre os sintomas e/ou consulta de rotina',
  })
  @IsString({ message: 'As observações devem ser do tipo string' })
  @MaxLength(200, {
    message: 'As observações devem ter no máximo 200 caracteres',
  })
  observacoes: ConsultaEntity['observacoes'];

  @ApiProperty({
    example: false,
    description: 'Boolean para consulta realizada/finalizada ou não',
  })
  @IsBoolean({ message: 'O campo deve ser do tipo boolean' })
  finalizada: ConsultaEntity['finalizada'];

  @ApiProperty({
    example: 9,
    description: 'Identificador do paciente a ser consultado',
  })
  @IsNotEmpty({ message: 'O campo é obrigatório' })
  @IsNumber({}, { message: 'O identificador deve ser um número' })
  idPaciente: ConsultaEntity['idPaciente'];

  @ApiProperty({
    example: 9,
    description: 'Identificador do médico que realizará a consulta',
  })
  @IsNotEmpty({ message: 'O campo é obrigatório' })
  @IsNumber({}, { message: 'O identificador deve ser um número' })
  idMedico: ConsultaEntity['idMedico'];

  @ApiProperty({
    example: 9,
    description: 'Identificador do atendente que agendou a consulta',
  })
  @IsNumber({}, { message: 'O identificador deve ser um número' })
  idAtendente: ConsultaEntity['idAtendente'];

  @ApiProperty({
    example: 9,
    description: 'Identificador do administrador que agendou a consulta',
  })
  @IsNumber({}, { message: 'O identificador deve ser um número' })
  idAdmin: ConsultaEntity['idAdmin'];
}
