import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { LayoutService } from './service/app.layout.service';

@Component({
    selector: 'app-menu',
    templateUrl: './app.menu.component.html'
})
export class AppMenuComponent implements OnInit {

    model: any[] = [];

    constructor(public layoutService: LayoutService) { }

    ngOnInit() {
        this.model = [
            {
                label: 'Kurumsal Uygulamalar',
                items: [
                    {
                        label: 'Anasayfa',
                        icon: 'pi pi-home',
                        routerLink: ['/']
                    },
                    {
                        label: 'Kullanıcı Yönetimi',
                        icon: 'pi pi-fw pi-user',
                        items: [
                            {
                                label: 'Kullanıcı Yetkilendir',
                                icon: 'pi pi-fw pi-sign-in',
                                routerLink: ['/kullaniciyonetimi/kullaniciyetkilendir']
                            },
                            {
                                label: 'Role Tanımlama',
                                icon: 'pi pi-fw pi-sign-in',
                                routerLink: ['/kullaniciyonetimi/roltanimlama']
                            }
                            
                        ]
                    },
                    {
                        label: 'Kurumsal Bilgi Bankası',
                        icon: 'pi pi-fw pi-key',
                        items: [
                            {
                                label: 'Sunucu Bilgileri',
                                icon: 'pi pi-fw pi-server',
                                routerLink: ['/bilgibankasi/serverbilgileri']
                            },
                            
                        ]
                    }
                ]
            },
            
         
          
            
        ];
    }
}
