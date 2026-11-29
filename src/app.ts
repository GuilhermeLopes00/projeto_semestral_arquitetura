import express from 'express';
import { container } from './container/container';
import { UsuarioController } from './controllers/UsuarioController';
import { JogoController } from './controllers/JogoController';
import { CompraController } from './controllers/CompraController';

const usuarioController = container.get(UsuarioController);
const jogoController = container.get(JogoController);
const compraController = container.get(CompraController);

const app = express();
app.use(express.json());

app.post('/usuarios', usuarioController.cadastrar);
app.post('/jogos', jogoController.publicar);
app.get('/jogos', jogoController.listarCatalogo);
app.post('/compras', compraController.comprar);
app.get('/usuarios/:id/jogos', compraController.listarComprados);

export default app;
