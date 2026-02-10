import { Brinquedo } from "./src/Model/Brinquedo";
import { Medicamento } from "./src/Model/Medicamento";
import { Racao } from "./src/Model/Racao";
import { colors } from "./src/Util/Colors";
import { Input } from "./src/Util/Input";


const produtoM = new Medicamento(
    1,
    'Vitamina',
    12.99,
    'gato',
    1,
    false
);

const produtoB = new Brinquedo (
    1, 
    'bolinha',
    5.00,
    'Cão',
    3,
    1,
)

const produtoR = new Racao (
    1, 
    'racao',
    99.00,
    'cao',
    2,
    15,
    'Golgen'
)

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
        console.log('  | 5 - Deletar   Produtos      |                           |  ');
        console.log('  | 0 - Sair                    |                           |  ');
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

                keyPress();
                break;

            case 2:
                console.log(colors.fg.magenta, '\nListar Produtos\n', colors.reset);

                produtoR.visualizar();
                produtoM.visualizar();
                produtoB.visualizar();

                keyPress();
                break;

            case 3:
                console.log(colors.fg.magenta, '\nBuscar Produtos\n', colors.reset);
                keyPress();
                break;

            case 4:
                console.log(colors.fg.magenta, '\nAtualizar Produtos\n', colors.reset);

                keyPress();
                break;

            case 5:
                console.log(colors.fg.magenta, '\nDeletar Produtos\n', colors.reset);

                keyPress();
                break;

            default:
                console.log(colors.fg.red, '\nOpção inválida!\n', colors.reset);
        }1
    }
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

main();