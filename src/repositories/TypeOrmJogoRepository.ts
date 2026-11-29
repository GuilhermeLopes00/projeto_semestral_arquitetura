import { injectable } from 'inversify';
import { ArrayContains, In } from 'typeorm';
import { banco } from '../database/banco';
import { JogoEntity } from '../database/entities/jogo.entity';
import { Jogo, NovoJogo } from '../domain/Jogo';
import { IJogoRepository } from './IJogoRepository';

@injectable()
export class TypeOrmJogoRepository implements IJogoRepository {
  criar(dados: NovoJogo): Promise<Jogo> {
    return banco.getRepository(JogoEntity).save(dados);
  }

  listar(): Promise<Jogo[]> {
    return banco.getRepository(JogoEntity).find();
  }

  listarPorCategoria(categoria: string): Promise<Jogo[]> {
    return banco.getRepository(JogoEntity).findBy({ categorias: ArrayContains([categoria]) });
  }

  buscarPorId(id: number): Promise<Jogo | null> {
    return banco.getRepository(JogoEntity).findOneBy({ id });
  }

  buscarPorIds(ids: number[]): Promise<Jogo[]> {
    return banco.getRepository(JogoEntity).findBy({ id: In(ids) });
  }
}
