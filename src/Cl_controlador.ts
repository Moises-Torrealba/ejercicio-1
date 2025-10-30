import Cl_mCliente from "./Cl_mCliente.js";
import Cl_mCorto from "./Cl_mCorto.js";
import Cl_mLargo from "./Cl_mLargo.js";
import Cl_mPeluqueria from "./Cl_mPeluqueria.js";
import Cl_vPeluqueria from "./Cl_vPeluqueria.js";
import { iCorto } from "./Cl_vCorto.js";
import { iLargo } from "./Cl_vLargo.js";

export default class Cl_controlador {
    public vista: Cl_vPeluqueria;
    public modelo: Cl_mPeluqueria;

    constructor (vista: Cl_vPeluqueria, modelo: Cl_mPeluqueria) {
        this.vista = vista;
        this.modelo = modelo;
    }
    procesarClienteCorto(dataCliente: iCorto) {
        let mCorto = new Cl_mCorto({
            cedula: dataCliente.cedula,
            tipoServicio: dataCliente.tipoServicio,
            extension: dataCliente.extension,});
        this.modelo.procesarCliente(mCorto);
        this.reportarCliente({mCliente: mCorto});
    }
    procesarClienteLargo(dataCliente: iLargo) {
        let mLargo = new Cl_mLargo({
            cedula: dataCliente.cedula,
            tipoServicio: dataCliente.tipoServicio,
            permanente: dataCliente.permanente,});
        this.modelo.procesarCliente(mLargo);
        this.reportarCliente({mCliente: mLargo});
    }
    reportarCliente({ mCliente }: { mCliente: Cl_mCliente }) {
        this.vista.reportarCliente({
            dataCliente: mCliente.toJSON(),
            mayorPago: this.modelo.MayorPago(),
        });
        this.vista.show();
    }

}