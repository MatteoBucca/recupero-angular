import { Component } from '@angular/core';
import { MateriaCard } from '../materia-card/materia-card';

@Component({
  imports: [MateriaCard],
  selector: 'app-materia-list',
  styleUrl: './materia-list.css',
  templateUrl: './materia-list.html',
})
export class MateriaList {
   materie: string[] = ['TPSI', 'Sistemi', 'Inglese', 'Storia'];
}
