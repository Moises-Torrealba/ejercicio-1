import Cl_mCliente from "./Cl_mCliente.js";

export default class Cl_mLargo extends Cl_mCliente {
    public _permanente : string = '';
    // Constructor
    constructor ({
        cedula,
        tipoServicio,
        permanente
    }: {
        cedula: string;
        tipoServicio: number;
        permanente: string;
    }) {
        super(cedula, tipoServicio);
        this.permanente = permanente;
    }
    set permanente(permanente: string) {
        this._permanente = permanente;}
    get permanente(): string {
        return this._permanente; 
    }
    precioBase(): number {
        if (this._tipoServicio === 1)
            return 35.0;
        else if (this._tipoServicio === 2)
            return 50.0;
        else if (this._tipoServicio === 3)
            return 75.0;
        else 
            return 0;
    }
    precioPermanente(): number {
        if (this.permanente === 'si')
            return 300.0;
        else 
            return 0;}

    descuento(): number {
        if (this.tipoServicio === 3 && this.permanente === 'si') {
            return (this.precioBase() + this.precioPermanente()) * 0.20;
        } else if (this.tipoServicio === 3) {
            return this.precioBase() * 0.15;
        } else {
            return 0;
        }
    }
    MontoTotal(): number {
        if (this.permanente === 'si') {        
            return this.precioBase() + 300 - this.descuento();
        } else {
            return this.precioBase();
        }
    }
    toJSON() {
        return {
      ...super.toJSON(),
      permanente: this.permanente,
      precioPermanente: this.precioPermanente(),
    };
    }
}