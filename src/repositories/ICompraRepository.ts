import { Compra } from '../domain/Compra';

export interface ICompraRepository {
  criar(usuarioId: number, jogoId: number): Promise<Compra>;
  existe(usuarioId: number, jogoId: number): Promise<boolean>;
  listarPorUsuario(usuarioId: number): Promise<Compra[]>;
}
