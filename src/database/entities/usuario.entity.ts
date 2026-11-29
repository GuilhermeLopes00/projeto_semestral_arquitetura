import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Usuario } from '../../domain/Usuario';

@Entity('usuarios')
export class UsuarioEntity implements Usuario {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column('varchar')
  nome!: string;

  @Column('varchar')
  email!: string;
}
