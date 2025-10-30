import Cl_mCliente from "./Cl_mCliente.js";
export default class Cl_mCorto extends Cl_mCliente {
    private _extension: string = '';
    // Constructor
    constructor ({
        cedula,
        tipoServicio,
        extension
    }: {
        cedula: string;
        tipoServicio: number
        extension: string;
    }) {
        super(cedula, tipoServicio);
        this.extension = extension;
    }
    set extension(extension: string) {
        this._extension = extension;}
    get extension(): string {
        return this._extension; 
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
    precioExtension(): number {
        if (this.extension === 'si')
            return 500.0;
        else 
            return 0;
        }

    descuento(): number {
        if (this.tipoServicio === 3 && this.extension === 'si') {
            return (this.precioBase() + this.precioExtension()) * 0.2;
        } else if (this.tipoServicio === 3) {
            return this.precioBase() * 0.2;
        } else {
            return 0;
        }
    } 
    
    MontoTotal(): number {
        if (this.extension === 'si') {        
            return this.precioBase() + 500 - this.descuento();
        } else {
            return this.precioBase();
        }
    }
    toJSON() {
        return {
      ...super.toJSON(),
      extension: this.extension,
      precioExtension: this.precioExtension(),
    };
    }
}
