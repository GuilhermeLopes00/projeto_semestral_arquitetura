import { inject, injectable } from 'inversify';
import { TYPES } from '../container/types';
import { CATEGORIAS } from '../domain/Categoria';
import { NaoEncontradoError, ValidacaoError } from '../domain/errors';
import { Jogo, NovoJogo } from '../domain/Jogo';
import { IJogoRepository } from '../repositories/IJogoRepository';
import { IUsuarioRepository } from '../repositories/IUsuarioRepository';

@injectable()
export class JogoService {
  constructor(
    @inject(TYPES.JogoRepository) private jogos: IJogoRepository,
    @inject(TYPES.UsuarioRepository) private usuarios: IUsuarioRepository,
  ) {}

  async publicar(dados: NovoJogo): Promise<Jogo> {
    if (!dados.titulo || !(dados.preco >= 0)) {
      throw new ValidacaoError('Título e preço são obrigatórios');
    }
    if (!dados.categorias || dados.categorias.length === 0) {
      throw new ValidacaoError('Informe pelo menos uma categoria');
    }
    for (const categoria of dados.categorias) {
      if (!CATEGORIAS.includes(categoria)) {
        throw new ValidacaoError(`Categoria inválida: ${categoria}`);
      }
    }
    if (!dados.publicadorId || !(await this.usuarios.buscarPorId(dados.publicadorId))) {
      throw new NaoEncontradoError('Publicador não encontrado');
    }
    return this.jogos.criar(dados);
  }

  async listarCatalogo(categoria?: string): Promise<Jogo[]> {
    if (!categoria) {
      return this.jogos.listar();
    }
    if (!CATEGORIAS.includes(categoria)) {
      throw new ValidacaoError(`Categoria inválida: ${categoria}`);
    }
    return this.jogos.listarPorCategoria(categoria);
  }
}
