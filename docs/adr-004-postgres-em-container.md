# ADR-004: PostgreSQL em container próprio

## Contexto

O enunciado exige Docker e o PostgreSQL num container separado dos demais.

## Decisão

O `compose.yaml` tem dois serviços: `api` (construída pelo `Dockerfile`) e `banco` (`postgres:16`, tag fixa), com os dados no volume `dados`. A API espera o healthcheck do banco. Ao subir, o `npm start` roda o seed e a API; o TypeORM cria as tabelas a partir das entidades (`synchronize: true`).

## Consequências

- Qualquer máquina sobe o sistema com `docker compose up --build`.
- `docker compose down` mantém os dados; `down -v` recomeça do zero.
- Com `synchronize: true`, uma mudança na entidade altera a tabela sozinha, sem registro da mudança. Serve para o trabalho; num sistema em produção, o certo seria usar migrações.
- O banco não publica porta: só a API fala com ele, pela rede do Compose.
