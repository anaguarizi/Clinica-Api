import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class ConsultaEntity {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ type: 'datetime', nullable: false })
  data: Date;

  @Column({ nullable: true })
  observacoes: string;

  @Column({ nullable: true })
  finalizada: boolean;

  @Column({ nullable: false })
  idPaciente: number;

  @Column({ nullable: false })
  idMedico: number;

  @Column({ nullable: true })
  idAtendente: number;

  @Column({ nullable: true })
  idAdmin: number;
}
