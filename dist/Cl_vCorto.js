import Cl_vCliente from "./Cl_vCliente.js";
export default class Cl_vCorto extends Cl_vCliente {
    constructor() {
        super();
        this.divextension = this.crearHTMLElement({ elementName: "divextension" });
        this.inextension = this.crearHTMLInputElement({ elementName: "inextension" });
        this.btAceptar = this.crearHTMLButtonElement({
            elementName: "btAceptarCorto",
            onclick: () => {
                var _a;
                return (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.procesarClienteCorto({
                    cedula: this.cedula,
                    tipoServicio: this.tipoServicio,
                    extension: this.extension,
                });
            },
        });
    }
    get extension() {
        return this.inextension.value;
    }
    show({ ver = true } = { ver: true }) {
        super.show({ ver, nombreTipo: "Corto" });
        this.inextension.value = "";
        this.divextension.hidden = ver === false;
        this.btAceptar.hidden = ver === false;
    }
}
