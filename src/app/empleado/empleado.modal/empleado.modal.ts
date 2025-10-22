import { Component, inject, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MAT_DIALOG_DATA, MatDialogModule} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatButtonModule} from '@angular/material/button';
import { EmpleadoDto } from '../../dto/empleado.dto';
import { CargoService } from '../../services/cargo.service';
import { CargoInterface } from '../../interfaces/cargo.interface';

@Component({
  selector: 'app-empleado.modal',
  imports: [MatDialogModule, MatDatepickerModule, MatFormFieldModule, MatInputModule, MatSelectModule, ReactiveFormsModule, FormsModule, MatButtonModule],
  templateUrl: './empleado.modal.html',
  styleUrl: './empleado.modal.css'
})
export class EmpleadoModal implements OnInit{
  public empleado: EmpleadoDto = inject(MAT_DIALOG_DATA);
  public cargos: CargoInterface[] = [];

  constructor(private _cargoService: CargoService){}

  ngOnInit(): void {
    this.getCargos();
  }

  public getCargos() {
    this._cargoService.getCargos().subscribe(resp => {
      this.cargos = resp.data!;
    });
  }

  public procesarDatos() {
    
  }
}
