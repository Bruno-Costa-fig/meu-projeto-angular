import { Component } from '@angular/core';
import { UsuarioFormComponent } from './components/usuario-form/usuario-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UsuarioFormComponent],
  template: `<app-usuario-form />`
})
export class App {}