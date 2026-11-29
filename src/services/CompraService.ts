import { inject, injectable } from 'inversify';
import { TYPES } from '../container/types';
import { Compra } from '../domain/Compra';
import { NaoEncontradoError, ValidacaoError } from '../domain/errors';
import { Jogo } from '../domain/Jogo';
import { ICompraRepository } from '../repositories/ICompraRepository';
import { IJogoRepository } from '../repositories/IJogoRepository';
import { IUsuarioRepository } from '../repositories/IUsuarioRepository';

@injectable()
export class CompraService {
  constructor(
    @inject(TYPES.CompraRepository) private compras: ICompraRepository,
    @inject(TYPES.JogoRepository) private jogos: IJogoRepository,
    @inject(TYPES.UsuarioRepository) private usuarios: IUsuarioRepository,
  ) {}

  async comprar(usuarioId: number, jogoId: number): Promise<Compra> {
    if (!usuarioId || !(await this.usuarios.buscarPorId(usuarioId))) {
      throw new NaoEncontradoError('Usuário não encontrado');
    }
    if (!jogoId || !(await this.jogos.buscarPorId(jogoId))) {
      throw new NaoEncontradoError('Jogo não encontrado');
    }
    if (await this.compras.existe(usuarioId, jogoId)) {
      throw new ValidacaoError('Jogo já comprado');
    }
    return this.compras.criar(usuarioId, jogoId);
  }

  async listarComprados(usuarioId: number): Promise<Jogo[]> {
    if (!usuarioId || !(await this.usuarios.buscarPorId(usuarioId))) {
      throw new NaoEncontradoError('Usuário não encontrado');
    }
    const compras = await this.compras.listarPorUsuario(usuarioId);
    return this.jogos.buscarPorIds(compras.map((compra) => compra.jogoId));
  }
}
