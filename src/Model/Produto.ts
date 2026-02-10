import { colors } from "../Util/Colors";
import { formatarMoeda } from "../Util/Currency";

export abstract class Produto { 

    private _id: number;
    private _nome: string;
    private _preco: number;
    private _animal: string;
    private _categoria: number;

	constructor(id: number, nome: string, preco: number, animal: string, categoria: number) {
		this._id = id;
		this._nome = nome;
		this._preco = preco;
		this._animal = animal;
		this._categoria = categoria;
	}

	public get id(): number {
		return this._id;
	}

	public get nome(): string {
		return this._nome;
	}

	public get preco(): number {
		return this._preco;
	}

	public get animal(): string {
		return this._animal;
	}

	public get categoria(): number {
		return this._categoria;
	}

	public set id(value: number) {
		this._id = value;
	}

	public set nome(value: string) {
		this._nome = value;
	}

	public set preco(value: number) {
		this._preco = value;
	}

	public set animal(value: string) {
		this._animal = value;
	}

	public set categoria(value: number) {
		this._categoria = value;
	}

    public visualizar(): void {

        let categoria: string;

        switch(this._categoria) {
            case 1: 
                categoria = "Medicamento";
            break;

            case 2: 
                categoria = "Ração";
            break;

            case 3:
                categoria = "Brinquedo";
            break; 
			
            default: 
                categoria = "Tipo inválido";
        }

		console.log(colors.fg.magentastrong,
            '\n********************************************************');
        console.log('|                  Dados dos Produtos                  |');
        console.log('********************************************************', colors.reset);
		console.log(`Identificação: ${this.id}`)
        console.log(`Produto: ${this.nome}`);
        console.log(`Animal: ${this.animal}`);
        console.log(`Preço: ${formatarMoeda(this.preco)}`);
        console.log(`Tipo de Produto: ${categoria}`);
    }
}
