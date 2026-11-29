export interface Jogo {
  id: number;
  titulo: string;
  preco: number;
  categorias: string[];
  publicadorId: number;
}

export interface NovoJogo {
  titulo: string;
  preco: number;
  categorias: string[];
  publicadorId: number;
}
