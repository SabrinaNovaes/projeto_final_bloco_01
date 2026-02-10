import { Produto } from "./Produto";

export class Racao extends Produto {

    private _pesokg: number;
    private _marca: string;


    constructor(id: number, nome: string, preco: number, animal: string, categoria: number, pesokg: number, marca: string) {
        super(id, nome, preco, animal, categoria);
        this._pesokg = pesokg;
        this._marca = marca;
    }

    public get pesokg(): number {
        return this._pesokg;
    }

    public get marca(): string {
        return this._marca;
    }

    public set pesokg(value: number) {
        this._pesokg = value;
    }

    public set marca(value: string) {
        this._marca = value;
    }

    // Método visualizar sobrescrito (polimorfismo)
    public visualizar(): void {
        super.visualizar();
        console.log(`Peso: ${this._pesokg}kg`);
        console.log(`Marca da Ração: ${this._marca}`);
    }
}