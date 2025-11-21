import { isAxiosError } from "axios";


export const formatDate = (isoDate: Date) => {

    const date = new Date(isoDate);

    const months = [
        "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];

    const day = date.getUTCDate();
    const month = months[date.getUTCMonth()];
    const year = date.getUTCFullYear();

    return `${day} de ${month} de ${year}`;

}


export const handleActionError = (error: unknown) => {
    if( isAxiosError(error) ) {
        throw new Error('Error en la petición');
    }

    throw new Error('Error inesperado, revise la consola');
}