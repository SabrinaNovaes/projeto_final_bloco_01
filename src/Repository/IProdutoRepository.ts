import { Produto } from "../Model/Produto";

export interface ProdutoRepository {

    // Métodos do CRUD
    buscarProdutoId(id: number): void;
    buscarPordutoNome(nome: string): void;
    listarProdutos(): void;
    cadastrarProduto(produto: Produto): void;
    atualizarProduto(id: number | string, produto: Produto): void;
    deletarProduto(id: number): void;
}