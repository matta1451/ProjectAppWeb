import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CargoInterface } from '../interfaces/cargo.interface';
import { Observable, map } from 'rxjs';
import { ResponseInterface } from '../interfaces/response.interface';

@Injectable({
  providedIn: 'root'
})
export class CargoService {
  private _urlBase: string = 'https://localhost:7213/configuracion/cargo';

  constructor(private _httpClient: HttpClient){}

  public getCargos(): Observable<ResponseInterface<CargoInterface[]>> {
      return this._httpClient.get(this._urlBase).pipe(map(resp => resp as ResponseInterface<CargoInterface[]>));
    }
}
