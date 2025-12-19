import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { InicioSesionComponent } from './inicio-sesion.component';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [InicioSesionComponent],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild([{ path: '', component: InicioSesionComponent }])
  ]
})
export class InicioSesionModule { }
