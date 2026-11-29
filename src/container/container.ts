import { Container } from 'inversify';
import { TYPES } from './types';
import { IUsuarioRepository } from '../repositories/IUsuarioRepository';
import { IJogoRepository } from '../repositories/IJogoRepository';
import { ICompraRepository } from '../repositories/ICompraRepository';
import { TypeOrmUsuarioRepository } from '../repositories/TypeOrmUsuarioRepository';
import { TypeOrmJogoRepository } from '../repositories/TypeOrmJogoRepository';
import { TypeOrmCompraRepository } from '../repositories/TypeOrmCompraRepository';
import { UsuarioService } from '../services/UsuarioService';
import { JogoService } from '../services/JogoService';
import { CompraService } from '../services/CompraService';
import { UsuarioController } from '../controllers/UsuarioController';
import { JogoController } from '../controllers/JogoController';
import { CompraController } from '../controllers/CompraController';

export const container = new Container();

container.bind<IUsuarioRepository>(TYPES.UsuarioRepository).to(TypeOrmUsuarioRepository);
container.bind<IJogoRepository>(TYPES.JogoRepository).to(TypeOrmJogoRepository);
container.bind<ICompraRepository>(TYPES.CompraRepository).to(TypeOrmCompraRepository);

container.bind(UsuarioService).toSelf();
container.bind(JogoService).toSelf();
container.bind(CompraService).toSelf();

container.bind(UsuarioController).toSelf();
container.bind(JogoController).toSelf();
container.bind(CompraController).toSelf();
