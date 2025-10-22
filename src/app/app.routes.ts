import { Routes } from '@angular/router';
import { Empleado } from './empleado/empleado';

export const routes: Routes = [
    {
        path: '',
        component: Empleado,
        pathMatch: 'full'
    }
];
