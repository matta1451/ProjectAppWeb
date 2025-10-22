export class EmpleadoDto {
    idEmpleado?: string;
    idCargo: string = '';
    nombres: string = '';
    apellidos: string = '';
    fecNac: Date = new Date();
    afp: string = '';
    sueldo: number = 0;
}