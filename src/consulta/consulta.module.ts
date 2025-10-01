import { Module } from '@nestjs/common';
import { ConsultaService } from './consulta.service';
import { ConsultaController } from './consulta.controller';
import { UsuarioEntity } from 'src/usuario/entities/usuario.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConsultaEntity } from './entities/consulta.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UsuarioEntity, ConsultaEntity])],
  controllers: [ConsultaController],
  providers: [ConsultaService],
})
export class ConsultaModule {}
