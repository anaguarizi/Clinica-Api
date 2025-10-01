import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConsultaEntity } from 'src/consulta/entities/consulta.entity';
import { UsuarioEntity } from 'src/usuario/entities/usuario.entity';

export function dbConfig(configService: ConfigService): TypeOrmModuleOptions {
  return {
    type: 'mysql',
    host: configService.get<string>('DB_HOST'),
    port: configService.get<number>('DB_PORT'),
    username: configService.get<string>('DB_USERNAME'),
    password: configService.get<string>('DB_PASSWORD'),
    database: configService.get<string>('DB_NAME'),
    entities: [UsuarioEntity, ConsultaEntity],
    synchronize: true,
  };
}
