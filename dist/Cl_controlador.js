import Cl_mCorto from "./Cl_mCorto.js";
import Cl_mLargo from "./Cl_mLargo.js";
export default class Cl_controlador {
    constructor(vista, modelo) {
        this.vista = vista;
        this.modelo = modelo;
    }
    procesarClienteCorto(dataCliente) {
        let mCorto = new Cl_mCorto({
            cedula: dataCliente.cedula,
            tipoServicio: dataCliente.tipoServicio,
            extension: dataCliente.extension,
        });
        this.modelo.procesarCliente(mCorto);
        this.reportarCliente({ mCliente: mCorto });
    }
    procesarClienteLargo(dataCliente) {
        let mLargo = new Cl_mLargo({
            cedula: dataCliente.cedula,
            tipoServicio: dataCliente.tipoServicio,
            permanente: dataCliente.permanente,
        });
        this.modelo.procesarCliente(mLargo);
        this.reportarCliente({ mCliente: mLargo });
    }
    reportarCliente({ mCliente }) {
        this.vista.reportarCliente({
            dataCliente: mCliente.toJSON(),
            mayorPago: this.modelo.MayorPago(),
        });
        this.vista.show();
    }
}
