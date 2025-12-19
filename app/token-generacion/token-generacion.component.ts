import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-token-generacion',
  templateUrl: './token-generacion.component.html',
  styleUrls: ['./token-generacion.component.scss']
})
export class TokenGeneracionComponent implements OnInit, OnDestroy {
  token: string;
  nivel: string;
  tokenIndex: number;
  countdown: number = 15; // 10 segundos de cuenta regresiva
  intervalId: any;
  tokensRestantes: string[]; // Lista de tokens restantes
  username: string; // Email del estudiante logueado

  constructor(private router: Router, private http: HttpClient) {
    const state = this.router.getCurrentNavigation()?.extras.state;
    this.token = state?.token;
    this.nivel = state?.nivel;
    this.tokenIndex = state?.tokenIndex ?? 0;
    this.tokensRestantes = state?.tokensRestantes || [];
    this.username = state?.username; // Captura el email del estudiante
  }

  ngOnInit() {
    this.startCountdown();
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  // Método para cerrar sesión
  logout() {
    if (this.username) {
      // Realiza la solicitud POST para cerrar la sesión
      this.http.post('https://777c-189-28-66-50.ngrok-free.app/logoutEstudiante', {
        email: this.username
      }).subscribe(
        (response) => {
          console.log('Sesión cerrada correctamente', response);
          // Redirigir al inicio de sesión después de cerrar sesión
          this.router.navigate(['/inicio-sesion']);
        },
        (error) => {
          console.error('Error al cerrar sesión', error);
        }
      );
    } else {
      console.error('No se encontró el email del estudiante para cerrar sesión');
    }
  }

  // Método de cuenta regresiva para mostrar el siguiente token
  startCountdown() {
    this.intervalId = setInterval(() => {
      this.countdown--;
      if (this.countdown === 0) {
        clearInterval(this.intervalId);
        this.mostrarSiguienteToken(); // Mostrar el siguiente token al terminar el tiempo
      }
    }, 1000);
  }

  mostrarSiguienteToken() {
    this.tokenIndex++;
    if (this.tokenIndex >= this.tokensRestantes.length) {
      alert('No hay más tokens disponibles.');
      this.logout(); // Cerrar sesión si no hay más tokens
      return;
    }

    this.token = this.tokensRestantes[this.tokenIndex];
    this.countdown = 10;
    this.startCountdown();
  }
}
