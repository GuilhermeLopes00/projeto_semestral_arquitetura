#!/usr/bin/env bash
# Roteiro da demonstração. Rode num banco novo (o seed cria Giovana, Guilherme, Maikon e 3 jogos):
#   docker compose down -v && docker compose up --build -d
#   ./demo.sh
API=http://localhost:3000

chamar() {
  echo
  echo "\$ $1 $2 $3"
  if [ -n "$3" ]; then
    curl -s -w '  [HTTP %{http_code}]\n' -X "$1" "$API$2" -H 'Content-Type: application/json' -d "$3"
  else
    curl -s -w '  [HTTP %{http_code}]\n' -X "$1" "$API$2"
  fi
}

# Catálogo e busca por categoria (categoria inválida: 400)
chamar GET /jogos
chamar GET "/jogos?categoria=aventura"
chamar GET "/jogos?categoria=culinaria"

# Cadastrar usuário (e-mail repetido: 400)
chamar POST /usuarios '{"nome":"Carla","email":"carla@ufr.br"}'
chamar POST /usuarios '{"nome":"Carla","email":"carla@ufr.br"}'

# Publicar jogo (categoria inválida: 400)
chamar POST /jogos '{"titulo":"Torre de Blocos","preco":19.9,"categorias":["puzzle"],"publicadorId":4}'
chamar POST /jogos '{"titulo":"Chef Mania","preco":9.9,"categorias":["culinaria"],"publicadorId":4}'

# Comprar (de novo: 400; jogo que não existe: 404)
chamar POST /compras '{"usuarioId":2,"jogoId":1}'
chamar POST /compras '{"usuarioId":2,"jogoId":1}'
chamar POST /compras '{"usuarioId":2,"jogoId":99}'

# Jogos comprados por Guilherme
chamar GET /usuarios/2/jogos
