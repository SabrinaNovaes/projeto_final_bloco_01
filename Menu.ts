import { ProdutoController } from "./src/Controller/ProdutoController";
import { Brinquedo } from "./src/Model/Brinquedo";
import { Carrinho } from "./src/Model/Carrinho";
import { Medicamento } from "./src/Model/Medicamento";
import { Racao } from "./src/Model/Racao";
import { colors } from "./src/Util/Colors";
import { Input } from "./src/Util/Input";
import { formatarMoeda } from "./src/Util/Currency";

const produtos = new ProdutoController();

const categoria = ["Medicamento", "Ração", "Brinquedo"];

const carrinho = new Carrinho();


criarProdutosTeste();

export function main() {

    let opcao: number;

    while (true) {
        console.log(colors.fg.magentastrong, ' ***********************************************************  ');
        console.log('  |                         PetShop Store                   |  ');
        console.log('  ***********************************************************  ');
        console.log('  |                   O que você deseja?                    |  ');
        console.log('  |---------------------------------------------------------|  ');
        console.log('  | 1 - Cadastrar Produtos      | 2 - Lista de Produtos     |  ');
        console.log('  | 3 - Buscar Produtos         | 4 - Atualizar Produtos    |  ');
        console.log('  | 5 - Deletar Produtos        | 6 - Adicionar ao Carrinho |  ');
        console.log('  | 7 - Visualizar Carrinho     | 8 - Remover do Carrinho   |  ');
        console.log('  | 9 - Finalizar Compra        | 0 - Sair                  |  ');
        console.log('  *********************************************************** ', colors.reset);

        console.log(colors.fg.whitestrong, '\nEntre com a opção desejada: ');
        opcao = Input.questionInt('');
        console.log(colors.reset);

        if (opcao === 0) {
            console.log(colors.fg.magentastrong, '  *********************************************************** ')
            console.log('           PetShop Store - Agradecemos a Preferência!          ');
            console.log('                          Volte Sempre                        ');
            console.log('  *********************************************************** ', colors.reset);

            sobre();
            process.exit();
        }

        switch (opcao) {
            case 1:
                console.log(colors.fg.magenta, '\nCadastrar Produtos\n', colors.reset);
                cadastrarProduto();
                keyPress();
                break;

            case 2:
                console.log(colors.fg.magenta, '\nListar Produtos\n', colors.reset);
                listarProdutos();
                keyPress();
                break;

            case 3:
                console.log(colors.fg.magenta, '\nBuscar Produtos\n', colors.reset);
                buscarProduto();
                keyPress();
                break;

            case 4:
                console.log(colors.fg.magenta, '\nAtualizar Produtos\n', colors.reset);
                atualizarProduto();
                keyPress();
                break;

            case 5:
                console.log(colors.fg.magenta, '\nDeletar Produtos\n', colors.reset);
                deletarProduto();
                keyPress();
                break;

            case 6: 
                console.log(colors.fg.magenta, '\nAdicionar Item no Carinho\n', colors.reset);
                adicionarAoCarrinho();
                keyPress();
                break;

            case 7: 
                console.log(colors.fg.magenta, '\nVisualizar Carrinho\n', colors.reset);
                visualizarCarrinho();
                keyPress();
                break;
            case 8: 
                console.log(colors.fg.magenta, '\nRemover Item do Carrinho\n', colors.reset);
                removerDoCarrinho();
                keyPress();
                break;
            case 9:
                console.log(colors.fg.magenta, '\nFinalizar Compra\n', colors.reset);
                finalizarCompra();
                keyPress();
                break;

            default:
                console.log(colors.fg.red, '\nOpção inválida!\n', colors.reset);
        }1
    }
}

// Case 1 : Cadastrar 
function cadastrarProduto(): void {
    console.log('Nome do produto: ');
    const nome = Input.question('');

    console.log('Preço do produto: ');
    const preco = Input.questionFloat('');

    console.log('Espécie de animal: ');
    const animal = Input.question('');

    console.log('Tipo de produto: ');
    const tipoCategoria = Input.keyInSelect(categoria, '', { cancel: false }) + 1;

    switch (tipoCategoria) {

        case 1: {
            console.log('Tipo do medicamento: ');
            const tipoMedicamento = Input.question('');

            produtos.cadastrarProduto(
                new Medicamento(
                    produtos.gerarId(),
                    nome,
                    preco,
                    animal,
                    tipoCategoria,
                    tipoMedicamento
                )
            );
            break;
        }

        case 2: {
            console.log('Peso da ração (kg): ');
            const pesoKg = Input.questionFloat('');

            console.log('Marca da ração: ');
            const marca = Input.question('');

            produtos.cadastrarProduto(
                new Racao(
                    produtos.gerarId(),
                    nome,
                    preco,
                    animal,
                    tipoCategoria,
                    pesoKg,
                    marca
                )
            );
            break;
        }

        case 3: {
            console.log('Tipo de brinquedo: ');
            console.log('1 - Bolinha');
            console.log('2 - Mordedor');
            console.log('3 - Brinquedo Inteligente');

            const tipoBrinquedo = Input.questionInt('');

            produtos.cadastrarProduto(
                new Brinquedo(
                    produtos.gerarId(),
                    nome,
                    preco,
                    animal,
                    tipoCategoria,
                    tipoBrinquedo
                )
            );
            break;
        }

        default:
            console.log(colors.fg.red, 'Digite uma opção válida!', colors.reset);
    }


}

// Case 2 : Listar Produtos
function listarProdutos(): void {
    produtos.listarProdutos();
}

// Case 3 : Buscar Produto
function buscarProduto(): void {
    console.log(colors.fg.magentastrong, "\nBuscar Produto", colors.reset);
    console.log("1 - Buscar por ID");
    console.log("2 - Buscar por Nome");

    const opcao = Input.keyInSelect(
        ['1 - ID', '2 - Nome'],
        'Como deseja buscar?',
        { cancel: false }
    );

    switch (opcao) {

        case 0: // Buscar por ID
            console.log('Digite o número do produto: ');
            const id = Input.questionInt('');
            produtos.buscarProdutoId(id);
            break;

        case 1: // Buscar por Nome
            console.log('Digite o nome do produto: ');
            const nome = Input.question('');
            produtos.buscarPordutoNome(nome);
            break;

        default:
            console.log(colors.fg.red, 'Opção inválida!', colors.reset);
    }
}

// Case 4 : Atualizar Produto
function atualizarProduto(): void {
    console.log(colors.fg.magentastrong, "\nAtualizar Produto", colors.reset);

    console.log('Digite o Id do produto: ');
    const id = Input.questionInt('');

    const produto = produtos.buscarProduto(id);

    if (!produto) {
        console.log(colors.fg.red, `Produto ${id} não encontrado!`, colors.reset);
        return;
    }

    let nome = produto.nome;
    let preco = produto.preco;
    let animal = produto.animal;

    console.log(`\nNome atual: ${nome}`);
    console.log('Novo nome (ENTER para manter): ');
    nome = Input.question('', { defaultInput: nome });

    console.log(`\nPreço atual: ${preco}`);
    console.log('Novo preço (ENTER para manter): ');
    preco = Input.questionFloat('', { defaultInput: preco });

    console.log(`\nAnimal atual: ${animal}`);
    console.log('Novo animal (ENTER para manter): ');
    animal = Input.question('', { defaultInput: animal });

    switch (produto.categoria) {

        case 1: { // Medicamento
            let tipo = (produto as Medicamento).tipo;

            console.log(`\nTipo do medicamento atual: ${tipo}`);
            console.log('Novo tipo (ENTER para manter): ');
            tipo = Input.question('', { defaultInput: tipo });

            produtos.atualizarProduto(
                id,
                new Medicamento(id, nome, preco, animal, 1, tipo)
            );
            break;
        }

        case 2: { // Ração
            let pesoKg = (produto as Racao).pesokg;
            let marca = (produto as Racao).marca;

            console.log(`\nPeso atual (kg): ${pesoKg}`);
            console.log('Novo peso (ENTER para manter): ');
            pesoKg = Input.questionFloat('', { defaultInput: pesoKg });

            console.log(`\nMarca atual: ${marca}`);
            console.log('Nova marca (ENTER para manter): ');
            marca = Input.question('', { defaultInput: marca });

            produtos.atualizarProduto(
                id,
                new Racao(id, nome, preco, animal, 2, pesoKg, marca)
            );
            break;
        }

        case 3: { // Brinquedo
            let tipo = (produto as Brinquedo).tipo;

            console.log(`\nTipo do brinquedo atual: ${tipo}`);
            console.log('Novo tipo (ENTER para manter): ');
            tipo = Input.questionInt('', { defaultInput: tipo });

            produtos.atualizarProduto(
                id,
                new Brinquedo(id, nome, preco, animal, 3, tipo)
            );
            break;
        }
    }
}


// Case 5 : Deletar Produto
function deletarProduto() {
    console.log(colors.fg.magentastrong, "\nDeletar Produto", colors.reset);

    console.log("Digite o Id do produto: ");
    const id = Input.questionInt("");

    produtos.deletarProduto(id);
}

// Extras

function adicionarAoCarrinho(): void {
    console.log('\nDigite o Id do produto: ');
    const id = Input.questionInt('');

    const produto = produtos.buscarProduto(id);

    if (!produto) {
        console.log(colors.fg.red, `Produto ${id} não encontrado!`, colors.reset);
        return;
    }

    carrinho.adicionar(produto);
}

function visualizarCarrinho(): void {
    carrinho.listar();
    console.log(
        colors.fg.green,
        `\nTotal: ${formatarMoeda(carrinho.total())}`,
        colors.reset
    );
}

function removerDoCarrinho(): void {
    console.log('\nDigite o Id do produto para remover: ');
    const id = Input.questionInt('');

    carrinho.remover(id);
}

function finalizarCompra(): void {
    carrinho.finalizar();
}




function keyPress(): void {
    console.log(colors.reset, "\nPressione enter para continuar...");
    Input.prompt();
}

// Informações do Criador do Projeto
function sobre(): void {
    console.log(colors.fg.magentastrong, '\n   ***************************************************');
    console.log('   |            Projeto Desenvolvido por:            |  ');
    console.log('   |  Sabrina Novaes - sabrinanovaes_96@hotmail.com  |  ');
    console.log('   |           github.com/SabrinaNovaes              |  ');
    console.log('   ***************************************************\n', colors.reset);
}

function criarProdutosTeste(): void {

    produtos.cadastrarProduto(new Medicamento(produtos.gerarId(), 'Nexgard', 29.90, 'Todos', 1, 'Antipulgas'));
    produtos.cadastrarProduto(new Medicamento(produtos.gerarId(), 'Chemitril', 59.90, 'Todos', 1, 'Antibiótico'));

    produtos.cadastrarProduto(new Racao(produtos.gerarId(), 'Ração cães Adultos', 99.90, 'cães', 2, 15, 'Golden'));
    produtos.cadastrarProduto(new Racao(produtos.gerarId(), 'Ração para gatos', 59.90, 'gatos', 2, 5, 'Wiskas'));

    produtos.cadastrarProduto(new Brinquedo(produtos.gerarId(), 'Bola de tenis', 15.00, 'cães', 3, 1));
    produtos.cadastrarProduto(new Brinquedo(produtos.gerarId(), 'Mordedor de silicone', 30.50, 'Cães', 3, 2));

}

main();