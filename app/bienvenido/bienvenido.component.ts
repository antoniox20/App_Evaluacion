import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bienvenido',
  templateUrl: './bienvenido.component.html',
  styleUrls: ['./bienvenido.component.scss'],
})
export class BienvenidoComponent {
  nivel: string;
  currentTokenIndex: number = 0;
  token: string;
  username: string = '';  // Inicializamos como vacío

  // Definimos los tokens 
  private tokens = {
    basico: [ '50zib', '5w8ww', '1u3ld', '36hii', '3bv63'],
    intermedio: ['5rmhd', '29jk6', '1bayo', '22mqd', '1huuq'],
    avanzado: ['60th3', '1wu8t', '1nn1o', '155td', '3mbe9' ],
  };

  private shuffledTokens: string[] = [];

  constructor(private router: Router) {
    const state = this.router.getCurrentNavigation()?.extras.state;
    this.nivel = state?.nivel;
    this.username = state?.username || '';  // Capturamos el email (username) desde el estado
  }

  mostrarToken(nivelSeleccionado: string) {
    if (this.nivel === nivelSeleccionado) {
      this.currentTokenIndex = 0; // Reiniciamos el índice del token
      this.shuffledTokens = this.shuffleArray([...this.tokens[nivelSeleccionado]]); // Barajamos los tokens
      this.mostrarTokenConTiempo(nivelSeleccionado);
    } else {
      alert('No tienes un examen asignado para este nivel.');
    }
  }

  mostrarTokenConTiempo(nivelSeleccionado: string) {
    if (this.currentTokenIndex < this.shuffledTokens.length) {
      this.token = this.shuffledTokens[this.currentTokenIndex];

      // Redirigimos al componente de generación de token pasando el token, nivel, tokens restantes y el email
      this.router.navigate(['/token-generacion'], {
        state: {
          nivel: nivelSeleccionado,
          token: this.token,
          tokensRestantes: this.shuffledTokens,
          tokenIndex: this.currentTokenIndex,
          username: this.username  // Pasamos el email del estudiante
        },
      });
    } else {
      alert('No hay más tokens disponibles para este nivel.');
    }
  }

  // Función para barajar un arreglo
  shuffleArray(array: string[]): string[] {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]]; // Intercambiamos los elementos
    }
    return array;
  }
}
