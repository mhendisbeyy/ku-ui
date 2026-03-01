import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { KullaniciyetkilendirComponent } from './kullaniciyetkilendir/kullaniciyetkilendir.component';
import { RoltanimlamaComponent } from './roltanimlama/roltanimlama.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: 'kullaniciyetkilendir', component: KullaniciyetkilendirComponent },
    { path: 'roltanimlama', component: RoltanimlamaComponent },
  ])],
  exports: [RouterModule]
})
export class KullaniciyonetimiRoutingModule { }
