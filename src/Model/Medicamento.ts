import { Produto } from "./Produto";

export class Medicamento extends Produto {

    private _precisaReceita: boolean;


	constructor(id: number, nome: string, preco: number, animal: string, categoria: number, _precisaReceita: boolean) {
		super(id, nome, preco, animal, categoria);
		this._precisaReceita = _precisaReceita;
	}

	public get precisaReceita(): boolean {
		return this._precisaReceita;
	}

	public set precisaReceita(value: boolean) {
		this._precisaReceita = value;
	}

    public visualizar(): void {
        super.visualizar();
        console.log(`Precisa de Receita: ${this._precisaReceita}`);
    }

}