import Cl_vCorto from "./Cl_vCorto.js";
import Cl_vLargo from "./Cl_vLargo.js";
import Cl_controlador from "./Cl_controlador.js";
import Cl_vGeneral from "./Cl_vGeneral.js";

interface iCliente {
    cedula: string;
    tipoServicio: number;
    extension?: string;
    permanente?: string;
    precioBase: number;
    precioPermanente: number;
    precioExtension: number;
    descuento: number;
    MontoTotal: number;

}
export default class Cl_vPeluqueria extends Cl_vGeneral{
    private _vCorto: Cl_vCorto;
    private _vLargo: Cl_vLargo;
    private dataCliente: HTMLElement;
    private iblMayorPago: HTMLElement;
    private btAgregarCorto: HTMLButtonElement;
    private btAgregarLargo: HTMLButtonElement;

    constructor() {
        super({ formName: "mainForm"});
        this._vCorto = new Cl_vCorto();
        this._vLargo = new Cl_vLargo();
        this.dataCliente = this.crearHTMLElement({ elementName: "dataCliente",});
        this.iblMayorPago = this.crearHTMLElement({
            elementName: "iblMayorPago",
        });

        this.btAgregarCorto = this.crearHTMLButtonElement({
            elementName: "agregarCorto",
            onclick: ()=> {
                this.show({ ver: false});
                this._vCorto.show();
            },
        });

        this.btAgregarLargo = this.crearHTMLButtonElement({
            elementName: "agregarLargo",
            onclick: ()=> {
                this.show({ ver: false});
                this._vLargo.show();
            },
        });
        this.dataCliente.innerHTML = "";
        this._vCorto.show({ ver: false});
        this._vLargo.show({ ver: false});
    }
    set controlador(controlador: Cl_controlador) {
        // evitar recursión llamando al setter del padre
        super.controlador = controlador;
        this.vCorto.controlador = controlador;
        this.vLargo.controlador= controlador;
    }
    get vCorto(): Cl_vCorto {
        return this._vCorto;
    }
    get vLargo(): Cl_vLargo {
        return this._vLargo;
    }
    reportarCliente({
        dataCliente,
        mayorPago,
    }: {
        dataCliente: iCliente;
        mayorPago: number;
    }): void {
        const MontoTotal = typeof dataCliente.MontoTotal === 'number' ? `$${dataCliente.MontoTotal.toFixed(2)}` : "--";
        const precioExtension = typeof dataCliente.precioExtension === 'number' ? `${dataCliente.precioExtension.toFixed(2)}` : "--";
        const precioPermanente = typeof dataCliente.precioPermanente === 'number' ? `${dataCliente.precioPermanente.toFixed(2)}` : "--";
        this.dataCliente.innerHTML +=
        `<tr> 
            <td class="colNumber">${dataCliente.cedula}</td>
            <td class="colNumber">${dataCliente.tipoServicio.toFixed(2)}</td>
            <td class="colNumber">${dataCliente.extension ? dataCliente.extension : "--"}</td>
            <td class="colNumber">${dataCliente.permanente ? dataCliente.permanente : "--"}</td>
            <td class="colNumber">$${dataCliente.precioBase.toFixed(2)}</td>
            <td class="colNumber">$${precioExtension}</td>
            <td class="colNumber">$${precioPermanente}</td>
            <td class="colNumber">$${dataCliente.descuento.toFixed(2)}</td>
            <td class="colNumber">${MontoTotal}</td>
        </tr>
        `;
        this.iblMayorPago.innerText = mayorPago.toFixed(2);
    }
    show({ ver = true}: { ver?: boolean} = { ver: true}) {
        super.show({ ver });
        if (ver) {
            this.vCorto.show({ver: false});
            this.vLargo.show({ ver: false});
        }
    }
}