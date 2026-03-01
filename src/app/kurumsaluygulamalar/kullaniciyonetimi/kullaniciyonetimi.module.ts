import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { KullaniciyonetimiRoutingModule } from './kullaniciyonetimi-routing.module';
import { KullaniciyetkilendirComponent } from './kullaniciyetkilendir/kullaniciyetkilendir.component';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { RatingModule } from 'primeng/rating';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { RadioButtonModule } from 'primeng/radiobutton';
import { InputNumberModule } from 'primeng/inputnumber';
import { CalendarModule } from 'primeng/calendar';
import { InputSwitchModule } from 'primeng/inputswitch';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { TooltipModule } from 'primeng/tooltip';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { RoltanimlamaComponent } from './roltanimlama/roltanimlama.component';

@NgModule({
  declarations: [
    KullaniciyetkilendirComponent,
    RoltanimlamaComponent
  ],
  imports: [
    CommonModule,
    KullaniciyonetimiRoutingModule,
    TableModule,ToastModule,
    ToolbarModule,
    DialogModule,

    FormsModule,
    ButtonModule,
    RippleModule,
 
    RatingModule,
    InputTextModule,
    InputTextareaModule,
    DropdownModule,
    RadioButtonModule,
    InputNumberModule,
   CalendarModule,

    InputSwitchModule,
    ToggleButtonModule,
    TooltipModule
   
  ]
})
export class KullaniciyonetimiModule { }
