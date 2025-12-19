import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Routes } from '@angular/router';
import { TokenGeneracionComponent } from './token-generacion.component';

const routes: Routes = [
  {
    path: '',
    component: TokenGeneracionComponent
  }
];

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [TokenGeneracionComponent]
})
export class TokenGeneracionModule { }
