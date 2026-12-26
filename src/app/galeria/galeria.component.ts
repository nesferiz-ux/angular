import { Component, HostListener } from '@angular/core';
import { Imagen } from '../modelos/imagen';
import { ImagenComponent } from '../imagen/imagen.component';

@Component({
  selector: 'app-galeria',
  standalone: true,
  imports: [ImagenComponent],
  templateUrl: './galeria.component.html',
  styleUrl: './galeria.component.css'
})
export class GaleriaComponent {
  // Las imágenes se guardan en un array y se muestran con @for.
  readonly imagenes: Imagen[] = [
    { id: 1, titulo: 'Montañas al amanecer', descripcion: 'Montañas con el cielo naranja al amanecer.', archivo: 'imagenes/montanas.svg' },
    { id: 2, titulo: 'Costa tranquila', descripcion: 'Costa de agua azul y una pequeña playa.', archivo: 'imagenes/costa.svg' },
    { id: 3, titulo: 'Bosque de otoño', descripcion: 'Camino entre árboles de tonos verdes y ocres.', archivo: 'imagenes/bosque.svg' },
    { id: 4, titulo: 'Paisaje desértico', descripcion: 'Dunas de arena bajo el sol.', archivo: 'imagenes/desierto.svg' },
    { id: 5, titulo: 'Lago de montaña', descripcion: 'Lago rodeado de montañas y pinos.', archivo: 'imagenes/lago.svg' },
    { id: 6, titulo: 'Campo al atardecer', descripcion: 'Colinas y campos con luz suave del atardecer.', archivo: 'imagenes/campo.svg' }
  ];

  imagenSeleccionada: Imagen | null = null;

  abrirImagen(imagen: Imagen): void {
    this.imagenSeleccionada = imagen;
  }

  cerrarImagen(): void {
    this.imagenSeleccionada = null;
  }

  @HostListener('document:keydown.escape')
  alPulsarEscape(): void {
    this.cerrarImagen();
  }
}
