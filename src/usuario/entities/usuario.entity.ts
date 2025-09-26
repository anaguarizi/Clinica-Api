import { Column, Entity } from 'typeorm';
import { ERoles } from '../roles/role-enum';
import { DefaultEntity } from 'src/utils/default.entity';

@Entity()
export class UsuarioEntity extends DefaultEntity {
  @Column({ nullable: false })
  nome: string;

  @Column({ nullable: false, unique: true })
  email: string;

  @Column({ nullable: false })
  senha: string;

  @Column({ nullable: false })
  role: ERoles;
}
