import { Request, Response } from 'express';
import { inject, injectable } from 'inversify';
import { NaoEncontradoError, ValidacaoError } from '../domain/errors';
import { JogoService } from '../services/JogoService';

@injectable()
export class JogoController {
  constructor(@inject(JogoService) private jogoService: JogoService) {}

  publicar = async (req: Request, res: Response) => {
    try {
      const { titulo, preco, categorias, publicadorId } = req.body;
      const jogo = await this.jogoService.publicar({ titulo, preco, categorias, publicadorId });
      return res.status(201).json(jogo);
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

  // GET /jogos ou GET /jogos?categoria=rpg
  listarCatalogo = async (req: Request, res: Response) => {
    try {
      const jogos = await this.jogoService.listarCatalogo(req.query.categoria as string);
      return res.json(jogos);
    } catch (error: any) {
      if (error instanceof ValidacaoError) {
        return res.status(400).json({ error: error.message });
      }
      console.error(error);
      return res.status(500).json({ error: 'Erro interno' });
    }
  };
}
