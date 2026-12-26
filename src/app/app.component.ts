import { Component } from '@angular/core';
import { GaleriaComponent } from './galeria/galeria.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GaleriaComponent],
  template: '<app-galeria />'
})
export class AppComponent {}
