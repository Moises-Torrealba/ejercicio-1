import Cl_mCliente from "./Cl_mCliente.js";
export default class Cl_mCorto extends Cl_mCliente {
    // Constructor
    constructor({ cedula, tipoServicio, extension }) {
        super(cedula, tipoServicio);
        this._extension = '';
        this.extension = extension;
    }
    set extension(extension) {
        this._extension = extension;
    }
    get extension() {
        return this._extension;
    }
    precioBase() {
        if (this._tipoServicio === 1)
            return 35.0;
        else if (this._tipoServicio === 2)
            return 50.0;
        else if (this._tipoServicio === 3)
            return 75.0;
        else
            return 0;
    }
    precioExtension() {
        if (this.extension === 'si')
            return 500.0;
        else
            return 0;
    }
    descuento() {
        if (this.tipoServicio === 3 && this.extension === 'si') {
            return (this.precioBase() + this.precioExtension()) * 0.2;
        }
        else if (this.tipoServicio === 3) {
            return this.precioBase() * 0.2;
        }
        else {
            return 0;
        }
    }
    MontoTotal() {
        if (this.extension === 'si') {
            return this.precioBase() + 500 - this.descuento();
        }
        else {
            return this.precioBase();
        }
    }
    toJSON() {
        return Object.assign(Object.assign({}, super.toJSON()), { extension: this.extension, precioExtension: this.precioExtension() });
    }
}
