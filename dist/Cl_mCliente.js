export default class Cl_mCliente {
    constructor(cedula, tipoServicio) {
        this._cedula = cedula;
        this._tipoServicio = tipoServicio;
    }
    get cedula() {
        return this._cedula;
    }
    set cedula(value) {
        this._cedula = value;
    }
    get tipoServicio() {
        return this._tipoServicio;
    }
    set tipoServicio(value) {
        this._tipoServicio = value;
    }
    precioBase() {
        return 0;
    }
    descuento() {
        return 0;
    }
    MontoTotal() {
        return 0;
    }
    toJSON() {
        return {
            cedula: this._cedula,
            tipoServicio: this._tipoServicio,
            precioBase: this.precioBase(),
            descuento: this.descuento(),
            MontoTotal: this.MontoTotal(),
            // incluir los campos que algunas vistas esperan aunque no apliquen
            precioPermanente: 0,
            precioExtension: 0,
        };
    }
}
