import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-inicio-sesion',
  templateUrl: './inicio-sesion.component.html',
  styleUrls: ['./inicio-sesion.component.scss']
})
export class InicioSesionComponent {
  username: string = ''; // email
  errorMessage: string = '';

  constructor(
    private router: Router,
    private http: HttpClient,
    private alertController: AlertController
  ) {}

  async login() {
    // Verifica si el email está completo
    if (this.username) {
      try {
        // Hacemos una solicitud POST al servidor Express solo con el email
        const response: any = await this.http.post('https://777c-189-28-66-50.ngrok-free.app/loginEstudianteToken', {
          email: this.username
        }).toPromise();

        // Manejo de la respuesta
        if (response && response.message === 'Autenticación exitosa') {
          this.errorMessage = '';

          // Navegar a la página de bienvenida con nivel y token, también pasamos el email (username)
          this.router.navigate(['/bienvenido'], {
            state: {
              nivel: response.nivel,
              token: response.token,
              username: this.username // Aquí pasamos el email del estudiante
            }
          });

          await this.presentSuccessAlert();
        } else {
          this.errorMessage = 'Correo incorrecto';
          await this.presentErrorAlert();
        }
      } catch (error) {
        this.errorMessage = 'Error estudiante no registrado';
        await this.presentErrorAlert();
      }
    } else {
      this.errorMessage = 'Por favor, ingrese el correo';
      await this.presentErrorAlert();
    }
  }

  async presentErrorAlert() {
    const alert = await this.alertController.create({
      header: 'Error',
      message: this.errorMessage,
      buttons: ['OK'],
      cssClass: 'custom-alert',
    });
    await alert.present();
  }

  async presentSuccessAlert() {
    const alert = await this.alertController.create({
      header: 'Éxito',
      message: 'Inicio de sesión exitoso.',
      buttons: ['OK'],
      cssClass: 'custom-success-alert',
    });
    await alert.present();
  }
}
