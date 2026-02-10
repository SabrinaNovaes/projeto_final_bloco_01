import { Produto } from "./Produto";
import { colors } from "../Util/Colors";
import { formatarMoeda } from "../Util/Currency";
import { ItemCarrinho } from "./ItemCarrinho";

export class Carrinho {

    private itens: ItemCarrinho[] = [];

    public adicionar(produto: Produto): void {
        const item = this.itens.find(
            acumulador => acumulador.produto.id === produto.id
        );

        if (item) {
            item.quantidade++;
        } else {
            this.itens.push(new ItemCarrinho(produto));
        }

        console.log(
            colors.fg.green,
            `Produto ${produto.nome} adicionado ao carrinho!`,
            colors.reset
        );
    }

    public remover(id: number): void {
        const index = this.itens.findIndex(
            item => item.produto.id === id
        );

        if (index === -1) {
            console.log(
                colors.fg.red,
                `\nProduto ${id} não está no carrinho!`,
                colors.reset
            );
            return;
        }

        const removido = this.itens.splice(index, 1)[0];
        console.log(
            colors.fg.yellow,
            `\n${removido.produto.nome} removido do carrinho!`,
            colors.reset
        );
    }

    public listar(): void {
        if (this.itens.length === 0) {
            console.log(colors.fg.red, "\nCarrinho vazio!", colors.reset);
            return;
        }

        console.log(
            colors.fg.magentastrong,
            "\nItens no Carrinho",
            colors.reset
        );

        let total = 0;

        this.itens.forEach(item => {
            const subtotal = item.produto.preco * item.quantidade;
            total += subtotal;
            
            console.log(`Id: ${item.produto.id}`);
            console.log(`Produto: ${item.produto.nome}`);
            console.log(`Quantidade: ${item.quantidade}`);           
            console.log(`Subtotal: ${formatarMoeda(subtotal)}`);
        });

        console.log(`\nTotal: ${formatarMoeda(total)}`);
    }

    public total(): number {
        return this.itens.reduce(
            (soma, item) => soma + (item.produto.preco * item.quantidade),
            0
        );
    }

    public finalizar(): void {
        this.listar();
        this.itens = [];
        console.log(
            colors.fg.green,
            "\nCompra finalizada com sucesso!",
            colors.reset
        );
    }
}
