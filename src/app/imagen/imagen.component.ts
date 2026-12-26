import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Imagen } from '../modelos/imagen';

@Component({
  selector: 'app-imagen',
  standalone: true,
  templateUrl: './imagen.component.html',
  styleUrl: './imagen.component.css'
})
export class ImagenComponent {
  @Input({ required: true }) imagen!: Imagen;
  @Output() seleccionar = new EventEmitter<Imagen>();

  mostrar(): void {
    this.seleccionar.emit(this.imagen);
  }
}
