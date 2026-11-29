# ADR-001: Camadas fechadas

## Contexto

O sistema é pequeno (3 entidades, 5 rotas) e feito por uma dupla em um semestre. O enunciado da Organização A exige camadas fechadas.

## Decisão

O código fica em camadas por papel técnico: `controllers` → `services` → `repositories` → banco. A requisição desce uma camada por vez:

- `controllers/` só chama `services/`. Não importa repositório nem TypeORM.
- `services/` só conhece as interfaces de `repositories/` (`IJogoRepository`, ...). Não importa Express nem TypeORM.
- `repositories/` é o único lugar que usa o TypeORM (`database/`).
- `domain/` tem os tipos e erros usados por todas as camadas, sem framework.

## Consequências

- Trocar o Express ou o TypeORM mexe numa camada só.
- A regra é simples de conferir com `grep` nos imports (ver README).
- O catálogo sem filtro atravessa as camadas sem regra nenhuma (sumidouro). É 1 de 5 rotas.
- Um campo novo no jogo mexe em todas as camadas: entidade, domínio, service e controller.
