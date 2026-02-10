import { Produto } from "./Produto";

export class Brinquedo extends Produto {

    private _tipo: number;


	constructor(id: number, nome: string, preco: number, animal: string, categoria: number, _tipo: number) {
		super(id, nome, preco, animal, categoria);
		this._tipo = _tipo;
	}

	public get tipo(): number {
		return this._tipo;
	}

	public set tipo(value: number) {
		this._tipo = value;
	}
	


    // Método visualizar sobrescrito (polimorfismo)
    public visualizar(): void {

        let tipo: string;

        switch (this._tipo) {
            case 1: 
                tipo = "Bolinha";
            break;

            case 2: 
                tipo = "Mordedores";
            break;

            case 3: 
                tipo = "Brinquedos Inteligentes";
            break;
            
            default:
                tipo = "Tipo desconhecido";
        }
        super.visualizar();
        console.log(`Brinquedo: ${tipo}`);
    }
}