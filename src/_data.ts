export interface iCorto {
    cedula: string;
    tipoServicio: number;
    extension: string;
}
export interface iLargo {
    cedula: string;
    tipoServicio: number;
    permanente: string;
}

export const Corto = [
    {cedula: '22', tipoServicio: 2, extension: 'no'},
    {cedula: '11', tipoServicio: 1, extension: 'si'},
    {cedula: '55', tipoServicio: 1, extension: 'no'},
    {cedula: '88', tipoServicio: 3, extension: 'si'},
]

export const Largo = [
    {cedula: '44', tipoServicio: 2, permanente: 'si'},
    {cedula: '33', tipoServicio: 3, permanente: 'no'},
    {cedula: '77', tipoServicio: 1, permanente: 'no'},
    {cedula: '66', tipoServicio: 3, permanente: 'si'},
]