import Cl_vCliente from "./Cl_vCliente.js";

interface iCorto {
    cedula: string;
    tipoServicio: number;
    extension: string;
}

export default class Cl_vCorto extends Cl_vCliente {
    private inextension: HTMLInputElement;
    private divextension: HTMLElement;
    private btAceptar: HTMLButtonElement;

    constructor () {
        super ();
        this.divextension = this.crearHTMLElement({elementName: "divextension"});
        this.inextension = this.crearHTMLInputElement({elementName: "inextension"});
        this.btAceptar = this.crearHTMLButtonElement({
            elementName: "btAceptarCorto",
            onclick: ()=> this.controlador?.procesarClienteCorto({
                cedula: this.cedula,
                tipoServicio: this.tipoServicio,
                extension: this.extension,
            }),
        });
    }
    get extension(): string {
        return this.inextension.value;
    }
    show({ver = true}: {ver?: boolean} = { ver: true}) {
        super.show({ver, nombreTipo: "Corto"});
        this.inextension.value = "";
        this.divextension.hidden = ver === false;
        this.btAceptar.hidden = ver === false;
    } 
}
export { iCorto };