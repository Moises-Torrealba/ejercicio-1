import Cl_vGeneral from "./Cl_vGeneral.js";
export default class Cl_vCliente extends Cl_vGeneral {
    constructor() {
        super({ formName: "Clienteform" });
        this.iblTipo = this.crearHTMLElement({ elementName: "iblTipo" });
        this.incedula = this.crearHTMLInputElement({ elementName: "incedula" });
        this.intipoServicio = this.crearHTMLInputElement({ elementName: "intipoServicio" });
        this.btCancelar = this.crearHTMLButtonElement({
            elementName: "btCancelar",
            onclick: () => {
                var _a;
                this.show({ ver: false });
                (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.vista.show();
            },
        });
    }
    get cedula() {
        return this.incedula.value;
    }
    get tipoServicio() {
        return +this.intipoServicio.value;
    }
    show({ ver = true, nombreTipo = "", }) {
        super.show({ ver });
        this.iblTipo.innerHTML = nombreTipo;
        this.incedula.value = "";
        this.intipoServicio.value = "";
        this.incedula.focus();
    }
}
