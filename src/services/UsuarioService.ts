import { inject, injectable } from 'inversify';
import { TYPES } from '../container/types';
import { ValidacaoError } from '../domain/errors';
import { Usuario } from '../domain/Usuario';
import { IUsuarioRepository } from '../repositories/IUsuarioRepository';

@injectable()
export class UsuarioService {
  constructor(@inject(TYPES.UsuarioRepository) private usuarios: IUsuarioRepository) {}

  async cadastrar(nome: string, email: string): Promise<Usuario> {
    if (!nome || !email) {
      throw new ValidacaoError('Nome e e-mail são obrigatórios');
    }
    if (await this.usuarios.buscarPorEmail(email)) {
      throw new ValidacaoError('E-mail já cadastrado');
    }
    return this.usuarios.criar(nome, email);
  }
}
