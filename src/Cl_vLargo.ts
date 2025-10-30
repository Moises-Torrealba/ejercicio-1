import Cl_vCliente from "./Cl_vCliente.js";

interface iLargo {
    cedula: string;
    tipoServicio: number;
    permanente: string;
}
export default class Cl_vLargo extends Cl_vCliente {
    private inpermanente: HTMLInputElement;
    private divpermanente: HTMLElement;
    private btAceptar: HTMLButtonElement;

    constructor () {
        super();
        this.divpermanente = this.crearHTMLElement({elementName: "divpermanente"});
        this.inpermanente = this.crearHTMLInputElement({elementName: "inpermanente"});
        this.btAceptar = this.crearHTMLButtonElement({
            elementName: "btAceptarLargo", 
            onclick: ()=> this.controlador?.procesarClienteLargo({
                cedula: this.cedula,
                tipoServicio: this.tipoServicio,
                permanente: this.permanente})
            });
    }
    get permanente(): string {
        return this.inpermanente.value;
    }
    show({ver = true}: {ver?: boolean} = { ver: true}) {
        super.show({ver, nombreTipo: "Largo"});
        this.inpermanente.value = "";
        this.divpermanente.hidden = ver === false;
        this.btAceptar.hidden = ver === false;
    }
}
export { iLargo };