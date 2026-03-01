import { RouterModule,Routes } from '@angular/router';
import { NgModule } from '@angular/core';

import { AppLayoutComponent } from "./layout/app.layout.component";

import { NotFoundComponent } from './error/not-found/not-found.component';
import { UnauthorizedComponent } from './error/unauthorized/unauthorized.component';
import { HomeComponent } from './kurumsaluygulamalar/home/home.component';
import { AuthKeyClockGuard } from './routeguards/auth.route';
import { KeycloakyonlendirComponent } from './keycloakyonlendir/keycloakyonlendir.component';

@NgModule({
    imports: [
        RouterModule.forRoot([
        

            {
                path: 'giris', component: KeycloakyonlendirComponent, 
               
            },
            {
                path: '', component: AppLayoutComponent,  canActivate: [AuthKeyClockGuard],
                children: [
                   
                    { path: 'kullaniciyonetimi', loadChildren: () => import('./kurumsaluygulamalar/kullaniciyonetimi/kullaniciyonetimi.module').then(m => m.KullaniciyonetimiModule),  canActivate: [AuthKeyClockGuard]},
                    { path: 'bilgibankasi', loadChildren: () => import('./kurumsaluygulamalar/bilgibankasi/bilgibankasi.module').then(m => m.BilgibankasiModule),  canActivate: [AuthKeyClockGuard]},
                ]
            },
            // {cd For
            //     path: '', component: AppLayoutComponent,
            //     children: [S
                   
            //         { path: 'kullaniciyonetimi', loadChildren: () => import('./kurumsaluygulamalar/kullaniciyonetimi/kullaniciyonetimi.module').then(m => m.KullaniciyonetimiModule),  },
                  
            //     ]
            // },
      
            {path: '404', component: NotFoundComponent},
            {path: '401', component: UnauthorizedComponent},
            {path: '**', component: NotFoundComponent},
           
            

            //{ path: 'auth', loadChildren: () => import('./puantaj/auth/auth.module').then(m => m.AuthModule) },
        ], { scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled', onSameUrlNavigation: 'reload' })
    ],
    exports: [RouterModule]
})
export class AppRoutingModule {
}
