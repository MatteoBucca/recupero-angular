import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MateriaList } from './materia-list/materia-list';
@Component({
  imports: [RouterOutlet,MateriaList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('progetto-recupero');
}
