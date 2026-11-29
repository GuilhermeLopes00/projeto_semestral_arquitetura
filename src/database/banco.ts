import 'dotenv/config';
import { DataSource } from 'typeorm';
import { UsuarioEntity } from './entities/usuario.entity';
import { JogoEntity } from './entities/jogo.entity';
import { CompraEntity } from './entities/compra.entity';

export const banco = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [UsuarioEntity, JogoEntity, CompraEntity],
  synchronize: true, // cria e atualiza as tabelas a partir das entidades
});
