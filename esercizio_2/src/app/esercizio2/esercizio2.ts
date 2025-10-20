import { Component } from '@angular/core';

@Component({
  selector: 'app-esercizio2',
  templateUrl: './esercizio2.component.html',
  styleUrls: ['./esercizio2.component.css']
})
export class Esercizio2Component {
  studenti: string[] = ['Marco', 'Giulia', 'Luca', 'Anna', 'Sofia'];

  // Array di oggetti
  listaStudenti = [
    { nome: 'Marco', eta: 17 },
    { nome: 'Giulia', eta: 18 },
    { nome: 'Luca', eta: 16 },
    { nome: 'Anna', eta: 19 }
  ];
}
