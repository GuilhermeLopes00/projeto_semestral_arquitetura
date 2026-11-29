import { Request, Response } from 'express';
import { inject, injectable } from 'inversify';
import { ValidacaoError } from '../domain/errors';
import { UsuarioService } from '../services/UsuarioService';

@injectable()
export class UsuarioController {
  constructor(@inject(UsuarioService) private usuarioService: UsuarioService) {}

  cadastrar = async (req: Request, res: Response) => {
    try {
      const usuario = await this.usuarioService.cadastrar(req.body.nome, req.body.email);
      return res.status(201).json(usuario);
    } catch (error: any) {
      if (error instanceof ValidacaoError) {
        return res.status(400).json({ error: error.message });
      }
      console.error(error);
      return res.status(500).json({ error: 'Erro interno' });
    }
  };
}
