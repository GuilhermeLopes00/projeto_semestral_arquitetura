import { injectable } from 'inversify';
import { banco } from '../database/banco';
import { CompraEntity } from '../database/entities/compra.entity';
import { Compra } from '../domain/Compra';
import { ICompraRepository } from './ICompraRepository';

@injectable()
export class TypeOrmCompraRepository implements ICompraRepository {
  criar(usuarioId: number, jogoId: number): Promise<Compra> {
    return banco.getRepository(CompraEntity).save({ usuarioId, jogoId });
  }

  existe(usuarioId: number, jogoId: number): Promise<boolean> {
    return banco.getRepository(CompraEntity).existsBy({ usuarioId, jogoId });
  }

  listarPorUsuario(usuarioId: number): Promise<Compra[]> {
    return banco.getRepository(CompraEntity).findBy({ usuarioId });
  }
}
