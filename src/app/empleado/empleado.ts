import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ReactiveFormsModule } from '@angular/forms';
import { EmpleadoInterface } from '../interfaces/empleado.interface';
import { EmpleadoService } from '../services/empleado.service';
import { CommonModule } from '@angular/common';
import { EmpleadoModal } from './empleado.modal/empleado.modal';
import { EmpleadoDto } from '../dto/empleado.dto';

@Component({
  selector: 'app-empleado',
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatTableModule, ReactiveFormsModule],
  templateUrl: './empleado.html',
  styleUrl: './empleado.css'
})
export class Empleado implements OnInit {
  public listaEmpleado: EmpleadoInterface[] = [];
  displayedColumns: string[] = ['idEmpleado', 'cargo', 'nombres', 'fecNac', 'fecIng', 'afp', 'sueldo', 'options'];
  public dataSource: MatTableDataSource<EmpleadoInterface> = new MatTableDataSource();
  private _empleadoDto: EmpleadoDto = new EmpleadoDto();

  readonly dialog = inject(MatDialog);

  constructor(private _empleadoService: EmpleadoService) {

  }

  ngOnInit(): void {
    this.getEmpleados();
  }

  public getEmpleados() {
    this._empleadoService.getEmpleados().subscribe(resp => {
      this.listaEmpleado = resp.data!;
      this.dataSource = new MatTableDataSource(this.listaEmpleado);
    });
  }

  public save() {
    this._empleadoService.save(this._empleadoDto).subscribe(resp => {
      window.alert(resp.message);
      this.getEmpleados();
    });
  }

  public update() {
    this._empleadoService.update(this._empleadoDto).subscribe(resp => {
      window.alert(resp.message);
      this.getEmpleados();
    });
  }

  public remove(idEmpleado: string) {
    this._empleadoService.remove(idEmpleado).subscribe(resp => {
      window.alert(resp.message);
      this.getEmpleados();
    });
  }

  public openModal(data?: EmpleadoInterface) {
    if (data) {
      this._empleadoDto.idEmpleado = data.idEmpleado;
      this._empleadoDto.idCargo = data.cargo.idCargo;
      this._empleadoDto.nombres = data.nombres;
      this._empleadoDto.apellidos = data.apellidos;
      this._empleadoDto.afp = data.afp;
      this._empleadoDto.sueldo = data.sueldo;
    }

    const dialogRef = this.dialog.open(EmpleadoModal, {
      width: '600px',
      data: this._empleadoDto
    });

    dialogRef.afterClosed().subscribe((result: EmpleadoDto) => {
      if (!result) return;

      this._empleadoDto.idEmpleado = result.idEmpleado;
      this._empleadoDto.idCargo = result.idCargo;
      this._empleadoDto.nombres = result.nombres;
      this._empleadoDto.apellidos = result.apellidos;
      this._empleadoDto.afp = result.afp;
      this._empleadoDto.fecNac = result.fecNac;
      this._empleadoDto.sueldo = result.sueldo;

      if (!result.idEmpleado) {
        this.save();
      } else {
        this.update();
      }
    });
  }

  public removeEmpleado(idEmpleado: string) {
    if (confirm('¿Estás seguro de que deseas continuar?')) {
      this.remove(idEmpleado);
    }
  }
}
