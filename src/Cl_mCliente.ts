export default class Cl_mCliente {
    public _cedula: string;
    public _tipoServicio: number; // 1: Corto, 2: Largo, 3: Ambos    _precioBase: number
   

    constructor(cedula: string, tipoServicio: number, ) {
        this._cedula = cedula;
        this._tipoServicio = tipoServicio;
        
    }
    get cedula(): string {
        return this._cedula;
    }
    set cedula(value: string) {
        this._cedula = value;
    }
    get tipoServicio(): number {
        return this._tipoServicio;
    }
    set tipoServicio(value: number) {
        this._tipoServicio = value;
    }
    
    

    precioBase(): number {
        return 0;
    }
    descuento(): number {
        return 0;
    }
    MontoTotal(): number {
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