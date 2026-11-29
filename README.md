# Biblioteca de Jogos

Trabalho Semestral de Arquitetura de Software (Prof. Maikon Bueno, 2026/2) - **Organização A: monolito em camadas**.

Dupla: _Giovana Gomes da Silva_, _Guilherme Freitas da Costa Lopes_

Usuários publicam jogos com categorias, compram jogos, buscam o catálogo por categoria e listam os jogos que compraram.

## Como rodar

```bash
cp .env.example .env
docker compose up --build
```

A API sobe em `http://localhost:3000`. Ao subir, o seed cadastra 3 usuários (Giovana, Guilherme e Maikon) e 3 jogos (Valorant, GTA 6 e Stardew Valley). Teste com:

```bash
curl "http://localhost:3000/jogos?categoria=aventura"
```

O roteiro completo da demonstração está em [`demo.sh`](demo.sh).

## Rotas

| Método | Rota | O que faz | Regra de negócio |
|--------|------|-----------|------------------|
| POST | `/usuarios` | Cadastra um usuário | Nome e e-mail obrigatórios; e-mail único |
| POST | `/jogos` | Publica um jogo | Título e preço obrigatórios; pelo menos uma categoria, todas da lista; o publicador existe |
| GET | `/jogos` | Lista o catálogo | — |
| GET | `/jogos?categoria=rpg` | Lista o catálogo de uma categoria | A categoria existe |
| POST | `/compras` | Compra um jogo | Usuário e jogo existem; não compra o mesmo jogo duas vezes |
| GET | `/usuarios/:id/jogos` | Lista os jogos comprados | O usuário existe |

Categorias: `acao`, `aventura`, `rpg`, `estrategia`, `esporte`, `corrida`, `puzzle`, `terror`, `simulacao`.

Erros: `400` dado inválido ou regra de negócio, `404` não encontrado. O corpo é `{ "error": "mensagem" }`.

Exemplos:

```bash
curl -X POST http://localhost:3000/jogos \
-H "Content-Type: application/json" \
-d '{
  "titulo": "Torre de Blocos",
  "preco": 19.90,
  "categorias": ["puzzle"],
  "publicadorId": 1
}'

curl -X POST http://localhost:3000/compras \
-H "Content-Type: application/json" \
-d '{ "usuarioId": 2, "jogoId": 1 }'
```

## Arquitetura

```
src/
├── server.ts          inicia o banco e sobe a API
├── app.ts             rotas do Express
├── container/         InversifyJS: container.ts e types.ts
├── controllers/       camada de apresentação (HTTP)
├── services/          camada de negócio (regras)
├── repositories/      camada de persistência: interfaces I* e implementações TypeOrm*
├── database/          TypeORM: banco.ts, entidades (*.entity.ts) e seed
└── domain/            tipos, categorias e erros usados por todas as camadas
```

### Camadas fechadas

`controllers` → `services` → `repositories` → PostgreSQL. Nenhuma camada pula a de baixo. Conferência (nenhum comando deve mostrar resultado):

```bash
grep -rnE "repositories|database|typeorm" src/controllers
grep -rnE "express|typeorm|database|TypeOrm" src/services
grep -rnE "express|typeorm|inversify" src/domain
```

### Repositório atrás de interface (DIP)

Os services conhecem só as interfaces (`IUsuarioRepository`, `IJogoRepository`, `ICompraRepository`). As implementações `TypeOrm*` são as únicas que usam o banco.

### Injeção de dependência

Os services recebem os repositórios pelo construtor, com `@inject(TYPES.X)`. O `container.ts` liga cada interface à sua implementação.

### Decisões

Os ADRs estão em [`docs/`](docs/).
