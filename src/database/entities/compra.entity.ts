import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Compra } from '../../domain/Compra';

@Entity('compras')
export class CompraEntity implements Compra {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column('int')
  usuarioId!: number;

  @Column('int')
  jogoId!: number;
}
