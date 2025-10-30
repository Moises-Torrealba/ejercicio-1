import Cl_vGeneral from "./Cl_vGeneral.js";

export default class Cl_vCliente extends Cl_vGeneral {
    private incedula: HTMLInputElement;
    private intipoServicio: HTMLInputElement;
    private iblTipo: HTMLElement;
    private btCancelar: HTMLButtonElement;

    constructor () {
        super ({formName: "Clienteform"});
        this.iblTipo = this.crearHTMLElement({elementName: "iblTipo"});
        this.incedula = this.crearHTMLInputElement({elementName: "incedula"});
        this.intipoServicio = this.crearHTMLInputElement({elementName: "intipoServicio"});
        this.btCancelar = this.crearHTMLButtonElement({
            elementName: "btCancelar",
            onclick: ()=> {
                this.show({ver: false});
                this.controlador?.vista.show();
            }, });
    }
    get cedula(): string {
        return this.incedula.value;
    }
    get tipoServicio(): number {
        return +this.intipoServicio.value;
    }
    show({
        ver= true,
        nombreTipo = "",
    }: {
        ver?: boolean;
        nombreTipo?: string;
    }): void {
        super.show({ver});
        this.iblTipo.innerHTML = nombreTipo;
        this.incedula.value = "";
        this.intipoServicio.value = "";
        this.incedula.focus();
}
}