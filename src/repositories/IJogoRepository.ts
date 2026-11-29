import { Jogo, NovoJogo } from '../domain/Jogo';

export interface IJogoRepository {
  criar(dados: NovoJogo): Promise<Jogo>;
  listar(): Promise<Jogo[]>;
  listarPorCategoria(categoria: string): Promise<Jogo[]>;
  buscarPorId(id: number): Promise<Jogo | null>;
  buscarPorIds(ids: number[]): Promise<Jogo[]>;
}
