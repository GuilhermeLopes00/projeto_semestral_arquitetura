import { Request, Response } from 'express';
import { inject, injectable } from 'inversify';
import { NaoEncontradoError, ValidacaoError } from '../domain/errors';
import { CompraService } from '../services/CompraService';

@injectable()
export class CompraController {
  constructor(@inject(CompraService) private compraService: CompraService) {}

  comprar = async (req: Request, res: Response) => {
    try {
      const compra = await this.compraService.comprar(req.body.usuarioId, req.body.jogoId);
      return res.status(201).json(compra);
    } catch (error: any) {
      if (error instanceof ValidacaoError) {
        return res.status(400).json({ error: error.message });
      }
      if (error instanceof NaoEncontradoError) {
        return res.status(404).json({ error: error.message });
      }
      console.error(error);
      return res.status(500).json({ error: 'Erro interno' });
    }
  };

  listarComprados = async (req: Request, res: Response) => {
    try {
      const jogos = await this.compraService.listarComprados(Number(req.params.id));
      return res.json(jogos);
    } catch (error: any) {
      if (error instanceof NaoEncontradoError) {
        return res.status(404).json({ error: error.message });
      }
      console.error(error);
      return res.status(500).json({ error: 'Erro interno' });
    }
  };
}
