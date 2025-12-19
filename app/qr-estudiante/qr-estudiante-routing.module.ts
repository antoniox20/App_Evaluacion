import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { QrEstudiantePage } from './qr-estudiante.page';

const routes: Routes = [
  {
    path: '',
    component: QrEstudiantePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class QrEstudiantePageRoutingModule {}
