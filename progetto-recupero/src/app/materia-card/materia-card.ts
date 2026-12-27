import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-materia-card',
  styleUrl: './materia-card.css',
  templateUrl: './materia-card.html',
 
})
export class MateriaCard {
  @Input() nome = '';
  @Input() posizione = 0
}
