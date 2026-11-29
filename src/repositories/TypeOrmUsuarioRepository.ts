import { injectable } from 'inversify';
import { banco } from '../database/banco';
import { UsuarioEntity } from '../database/entities/usuario.entity';
import { Usuario } from '../domain/Usuario';
import { IUsuarioRepository } from './IUsuarioRepository';

@injectable()
export class TypeOrmUsuarioRepository implements IUsuarioRepository {
  criar(nome: string, email: string): Promise<Usuario> {
    return banco.getRepository(UsuarioEntity).save({ nome, email });
  }

  buscarPorId(id: number): Promise<Usuario | null> {
    return banco.getRepository(UsuarioEntity).findOneBy({ id });
  }

  buscarPorEmail(email: string): Promise<Usuario | null> {
    return banco.getRepository(UsuarioEntity).findOneBy({ email });
  }
}
