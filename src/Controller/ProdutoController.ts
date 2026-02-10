import { Produto } from "../Model/Produto";
import { ProdutoRepository } from "../Repository/IProdutoRepository";
import { colors } from "../Util/Colors";
import { Input } from "../Util/Input";

export class ProdutoController implements ProdutoRepository {

    private listaProdutos = new Array<Produto>();

    public id: number = 0;

    buscarProdutoId(id: number): void {
        const buscarProdutoId = this.buscarProduto(id);

        if (buscarProdutoId !== null) buscarProdutoId.visualizar();
        else
            console.log(
                colors.fg.red,
                `\nProduto id ${id} não encontrado!`,
                colors.reset,
            );
    }

    buscarPordutoNome(nome: string): void {
        const nomeFormatado = this.formatarNome(nome);
        const buscarProdutoNome = this.buscarNome(nomeFormatado);

        if (buscarProdutoNome !== null) buscarProdutoNome.visualizar();
        else
            console.log(
                colors.fg.red,
                `\nProduto ${nomeFormatado} não encontrado!`,
                colors.reset,
            );
    }

    listarProdutos(): void {
        for (let produto of this.listaProdutos) {
            produto.visualizar();
        }
    }

    cadastrarProduto(produto: Produto): void {
        produto.nome = this.formatarNome(produto.nome);

        this.listaProdutos.push(produto);
        console.log(colors.fg.green, `\nProduto ${produto.nome} cadastrado com sucesso!`, colors.reset,);
    }

    atualizarProduto(id: number | string, produto: Produto): void {
        let produtoEncontrado: Produto | null;

        if (typeof id === "number") {
            produtoEncontrado = this.buscarProduto(id);
        } else {
            const nomeFormatado = this.formatarNome(id);
            produtoEncontrado = this.buscarNome(nomeFormatado);
        }

        if (produtoEncontrado !== null) {
            produto.id = produtoEncontrado.id; // mantém o id
            produto.nome = this.formatarNome(produto.nome);

            this.listaProdutos[this.listaProdutos.indexOf(produtoEncontrado)] = produto;

            console.log(colors.fg.green, `\nProduto ${produto.nome} atualizado com sucesso!`, colors.reset);
            return;
        }

        console.log(colors.fg.red, `\nProduto não encontrado!`, colors.reset);
    }

    deletarProduto(id: number): void {
        const buscarConta = this.buscarProduto(id);

        if (!buscarConta) {
            console.log(colors.fg.red, `\nProduto ${id} não foi encontrada!`, colors.reset);
            return;
        }

        console.log(colors.fg.yellowstrong, `Você está prestes a apagar o produto ${id}`, colors.reset);
        const confirmar = Input.keyInSelect(['1- Sim', '2- Nao'], 'Deseja Realmente apagar o Produto? ', { cancel: false });

        if ((confirmar === 0) && (buscarConta !== null)) {
            this.listaProdutos.splice(this.listaProdutos.indexOf(buscarConta), 1);
            console.log(colors.fg.green, `\nProduto ${id} foi Deletada com Sucesso!`, colors.reset);
        }

        if (confirmar === -1)
            console.log(colors.fg.magenta, '\nOperação cancelada pelo usuário!');
        return;
    }

    // Métodos Auxiliares

    // Buscar no Array listarProdutos
    public buscarProduto(id: number): Produto | null {
        for (let produto of this.listaProdutos) {
            if (produto.id === id) {
                return produto;
            }
        }
        return null;
    }

    public buscarNome(nome: string): Produto | null {
        for (let produto of this.listaProdutos) {
            if (produto.nome === nome) {
                return produto;
            }
        }
        return null;
    }

    // Formatar o nome do Produto
    public formatarNome(nome: string): string {
        if (!nome) return "";
        return nome.toLowerCase().split(" ").map((minusculo) => minusculo.charAt(0).toUpperCase() + minusculo.slice(1),).join(" ");
    }

    // Incrementa o id
    public gerarId(): number {
        return ++this.id;
    }

}