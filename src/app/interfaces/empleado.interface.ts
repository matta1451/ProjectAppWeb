import { CargoInterface } from "./cargo.interface";

export interface EmpleadoInterface {
    idEmpleado: string;
    cargo: CargoInterface;
    nombres: string;
    apellidos: string;
    fecNac: Date;
    fecIng: Date;
    afp: string;
    sueldo: number;
}