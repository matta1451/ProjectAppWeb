import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { EmpleadoInterface } from '../interfaces/empleado.interface';
import { ResponseInterface } from '../interfaces/response.interface';
import { EmpleadoDto } from '../dto/empleado.dto';

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {
  private _urlBase: string = 'https://localhost:7213/gestion/empleado';

  constructor(private _httpClient: HttpClient){}

  public getEmpleados(): Observable<ResponseInterface<EmpleadoInterface[]>> {
    return this._httpClient.get(this._urlBase).pipe(map(resp => resp as ResponseInterface<EmpleadoInterface[]>));
  }

  public save(empleado: EmpleadoDto): Observable<ResponseInterface<EmpleadoInterface>> {
    return this._httpClient.post(this._urlBase, empleado).pipe(map(resp => resp as ResponseInterface<EmpleadoInterface>))
  }

  public update(empleado: EmpleadoDto): Observable<ResponseInterface<EmpleadoInterface>> {
    return this._httpClient.put(this._urlBase + '/' + empleado.idEmpleado, empleado).pipe(map(resp => resp as ResponseInterface<EmpleadoInterface>));
  }

  public remove(idEmpleado: string): Observable<ResponseInterface<EmpleadoInterface>> {
    return this._httpClient.delete(this._urlBase + '/' + idEmpleado).pipe(map(resp => resp as ResponseInterface<EmpleadoInterface>));
  }
}
