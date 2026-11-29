# ADR-003: Categorias como lista fixa no jogo

## Contexto

Os jogos precisam de categorias e de busca por categoria. O enunciado da Organização A limita o sistema a 3 entidades (`Usuario`, `Jogo`, `Compra`). Uma entidade `Categoria` seria a quarta.

## Decisão

As categorias válidas ficam numa lista fixa em `domain/Categoria.ts`. Cada jogo guarda as suas numa coluna `text[]` do PostgreSQL. O `JogoService` confere se cada categoria está na lista, e o repositório filtra com `ArrayContains` (`@>` no PostgreSQL).

## Consequências

- O sistema continua com 3 entidades e sem tabela de junção.
- A busca por categoria é uma consulta só, sem JOIN.
- Uma categoria nova exige mudar uma linha do código e subir a API de novo.
