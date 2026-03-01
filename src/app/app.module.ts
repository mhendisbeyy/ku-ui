import { APP_INITIALIZER, NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { HashLocationStrategy, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { AppLayoutModule } from './layout/app.layout.module';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS, HttpClientXsrfModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NotFoundComponent } from './error/not-found/not-found.component';
import { UnauthorizedComponent } from './error/unauthorized/unauthorized.component';
import { ToastModule } from 'primeng/toast';
import { KeycloakAngularModule, KeycloakService } from 'keycloak-angular';
import { KeycloakyonlendirComponent } from './keycloakyonlendir/keycloakyonlendir.component';
import { MessageModule } from 'primeng/message';

import { DialogModule } from 'primeng/dialog';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { RippleModule } from 'primeng/ripple';
import { MultiSelectModule } from 'primeng/multiselect';
import { DropdownModule } from 'primeng/dropdown';
import { ProgressBarModule } from 'primeng/progressbar';
import { SliderModule } from 'primeng/slider';
import { RatingModule } from 'primeng/rating';
import { StyleClassModule } from 'primeng/styleclass';
import { HomeComponent } from './kurumsaluygulamalar/home/home.component';

function initializeKeycloak(keycloak: KeycloakService) {
  return () =>
    keycloak.init({
      config: {
        url: 'http://localhost:8180/',
        realm: 'kurumsalDev',
        clientId: 'kurumsalClient',
      },
      initOptions: {
        pkceMethod: 'S256',
        redirectUri: 'http://localhost:4200',
        checkLoginIframe: false
      }, loadUserProfileAtStartUp: false
    });
}

@NgModule({
  declarations: [
    AppComponent, NotFoundComponent, HomeComponent,
    UnauthorizedComponent, KeycloakyonlendirComponent

  ],
  imports: [
    AppRoutingModule,
    AppLayoutModule,
    DialogModule,

    FormsModule,
    TableModule,
    RatingModule,
    ButtonModule,
    SliderModule,
    InputTextModule, StyleClassModule,
    ToggleButtonModule,
    RippleModule,
    MultiSelectModule,
    DropdownModule,
    ProgressBarModule,
    ToastModule,

    BrowserModule,
    FormsModule,
    HttpClientModule,
    ToastModule,
    ReactiveFormsModule,
    FormsModule,
    KeycloakAngularModule, MessageModule,
    HttpClientXsrfModule.withOptions({
      cookieName: 'XSRF-TOKEN',
      headerName: 'X-XSRF-TOKEN',
    }),
  ], schemas: [
    CUSTOM_ELEMENTS_SCHEMA
  ],
  providers: [
    { provide: LocationStrategy, useClass: PathLocationStrategy},
    {
      provide: APP_INITIALIZER,
      useFactory: initializeKeycloak,
      multi: true,
      deps: [KeycloakService],
    }

  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
