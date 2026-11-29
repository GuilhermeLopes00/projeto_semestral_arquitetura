import { Usuario } from '../domain/Usuario';

export interface IUsuarioRepository {
  criar(nome: string, email: string): Promise<Usuario>;
  buscarPorId(id: number): Promise<Usuario | null>;
  buscarPorEmail(email: string): Promise<Usuario | null>;
}
