import { Produto } from "./Produto";

export class Medicamento extends Produto {

    private _tipo: string;

    constructor(
        id: number,
        nome: string,
        preco: number,
        animal: string,
        categoria: number,
        tipo: string
    ) {
        super(id, nome, preco, animal, categoria);
        this._tipo = tipo;
    }

	public get tipo(): string {
		return this._tipo;
	}

	public set tipo(value: string) {
		this._tipo = value;
	}


    public visualizar(): void {
        super.visualizar();
        console.log(`Precisa de Receita: ${this._tipo}`);
    }
}