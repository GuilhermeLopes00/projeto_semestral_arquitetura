# ADR-002: Repositório atrás de interface e injeção de dependência

## Contexto

O enunciado da Organização A exige repositório atrás de interface (DIP) e injeção de dependência.

## Decisão

- Cada entidade tem uma interface (`IUsuarioRepository`, `IJogoRepository`, `ICompraRepository`) e uma implementação com o TypeORM (`TypeOrmUsuarioRepository`, ...).
- Os services recebem as interfaces pelo construtor, com `@inject(TYPES.X)` do InversifyJS. Nenhum service usa `new` para criar repositório.
- Quem liga cada interface à sua implementação é o `container.ts`.

## Consequências

- Os services não conhecem o TypeORM. Trocar o ORM é escrever novas classes e mudar três linhas do `container.ts`.
- Cada entidade tem dois arquivos de repositório: a interface e a implementação.
- Esquecer de registrar uma classe no container só aparece ao executar, não ao compilar.
