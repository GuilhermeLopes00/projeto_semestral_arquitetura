import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Jogo } from '../../domain/Jogo';

@Entity('jogos')
export class JogoEntity implements Jogo {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column('varchar')
  titulo!: string;

  @Column('float')
  preco!: number;

  @Column('text', { array: true })
  categorias!: string[];

  @Column('int')
  publicadorId!: number;
}
