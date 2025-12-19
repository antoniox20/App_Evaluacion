import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { QrEstudiantePageRoutingModule } from './qr-estudiante-routing.module';
import { QrEstudiantePage } from './qr-estudiante.page';
//import { NgxQrcodeModule } from '@techiediaries/ngx-qrcode';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    QrEstudiantePageRoutingModule,
   // NgxQrcodeModule 
  ],
  declarations: [QrEstudiantePage]
})
export class QrEstudiantePageModule {}
