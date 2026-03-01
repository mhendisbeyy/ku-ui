import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServerbilgileriComponent } from './serverbilgileri/serverbilgileri.component';
import { RouterModule, Routes } from '@angular/router';


const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: 'serverbilgileri', component: ServerbilgileriComponent },
  ])],
  exports: [RouterModule]
})
export class BilgibankasiRoutingModule { }
