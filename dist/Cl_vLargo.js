import Cl_vCliente from "./Cl_vCliente.js";
export default class Cl_vLargo extends Cl_vCliente {
    constructor() {
        super();
        this.divpermanente = this.crearHTMLElement({ elementName: "divpermanente" });
        this.inpermanente = this.crearHTMLInputElement({ elementName: "inpermanente" });
        this.btAceptar = this.crearHTMLButtonElement({
            elementName: "btAceptarLargo",
            onclick: () => {
                var _a;
                return (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.procesarClienteLargo({
                    cedula: this.cedula,
                    tipoServicio: this.tipoServicio,
                    permanente: this.permanente
                });
            }
        });
    }
    get permanente() {
        return this.inpermanente.value;
    }
    show({ ver = true } = { ver: true }) {
        super.show({ ver, nombreTipo: "Largo" });
        this.inpermanente.value = "";
        this.divpermanente.hidden = ver === false;
        this.btAceptar.hidden = ver === false;
    }
}
