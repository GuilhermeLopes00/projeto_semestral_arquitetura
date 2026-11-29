import 'reflect-metadata';
import { banco } from './banco';
import { UsuarioEntity } from './entities/usuario.entity';
import { JogoEntity } from './entities/jogo.entity';

async function main() {
  await banco.initialize();

  const usuarios = banco.getRepository(UsuarioEntity);
  if ((await usuarios.count()) > 0) {
    console.log('O banco já tem dados');
  } else {
    const [giovana, guilherme, maikon] = await usuarios.save([
      { nome: 'Giovana', email: 'giovana@ufr.br' },
      { nome: 'Guilherme', email: 'guilherme@ufr.br' },
      { nome: 'Maikon', email: 'maikon@ufr.br' },
    ]);

    await banco.getRepository(JogoEntity).save([
      { titulo: 'Valorant', preco: 0, categorias: ['acao', 'estrategia'], publicadorId: giovana.id },
      { titulo: 'GTA 6', preco: 299.9, categorias: ['acao', 'aventura'], publicadorId: guilherme.id },
      { titulo: 'Stardew Valley', preco: 24.99, categorias: ['simulacao', 'rpg'], publicadorId: maikon.id },
    ]);

    console.log('Dados iniciais incluidos com sucesso!');
  }

  await banco.destroy();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
