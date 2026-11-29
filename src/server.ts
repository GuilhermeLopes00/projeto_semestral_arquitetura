import 'reflect-metadata';
import 'dotenv/config';
import { banco } from './database/banco';
import app from './app';

const PORT = 3000;

banco.initialize().then(() => {
  app.listen(PORT, () => {
    console.log(`Server rodando em http://localhost:${PORT}`);
  });
});
