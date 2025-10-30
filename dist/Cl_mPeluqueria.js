export default class Cl_mPeluqueria {
    constructor() {
        this.auxMayor = 0;
        this.Mayor = 0;
    }
    procesarCliente(cliente) {
        if (cliente.MontoTotal() > this.Mayor) {
            this.Mayor = cliente.MontoTotal();
            this.auxMayor = this.Mayor;
        }
    }
    MayorPago() {
        return this.Mayor;
    }
}
