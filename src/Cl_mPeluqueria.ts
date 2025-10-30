import Cl_mCliente from "./Cl_mCliente.js";

export default class Cl_mPeluqueria {
    private auxMayor: number = 0;
    private Mayor: number = 0;

    procesarCliente(cliente: Cl_mCliente) {
        if (cliente.MontoTotal() > this.Mayor) {
            this.Mayor = cliente.MontoTotal();
            this.auxMayor = this.Mayor;
        }
    }
    MayorPago(): number {
        return this.Mayor;
    }
}