import Cl_mPeluqueria from "./Cl_mPeluqueria.js";
import Cl_controlador from './Cl_controlador.js';
import Cl_vPeluqueria from './Cl_vPeluqueria.js';
import Cl_mCorto from "./Cl_mCorto.js";
import Cl_mLargo from "./Cl_mLargo.js";
import { Corto, Largo } from "./_data.js"

export default class Cl_index {
    private controlador: Cl_controlador;

    constructor () {
        let vista = new Cl_vPeluqueria();
        let modelo = new Cl_mPeluqueria();
        this.controlador = new Cl_controlador(vista, modelo);
        vista.controlador = this.controlador;
        this.iniciarData();
    }
    iniciarData() {
        this.controlador.procesarClienteCorto(new Cl_mCorto(Corto[0]));
        this.controlador.procesarClienteCorto(new Cl_mCorto(Corto[1]));
        this.controlador.procesarClienteCorto(new Cl_mCorto(Corto[2]));
        this.controlador.procesarClienteCorto(new Cl_mCorto(Corto[3]));
        this.controlador.procesarClienteLargo(new Cl_mLargo(Largo[0]));
        this.controlador.procesarClienteLargo(new Cl_mLargo(Largo[1]));
        this.controlador.procesarClienteLargo(new Cl_mLargo(Largo[2]));
        this.controlador.procesarClienteLargo(new Cl_mLargo(Largo[3]));
    }
}