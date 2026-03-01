import { Component } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { Message, MessageService } from 'primeng/api';
import { Duyuru } from 'src/app/model/duyuru';
@Component({
  selector: 'app-keycloakyonlendir',
  templateUrl: './keycloakyonlendir.component.html',
  styleUrls: ['./keycloakyonlendir.component.scss'],
  providers: [MessageService]

})


export class KeycloakyonlendirComponent {
  constructor(private readonly keycloak: KeycloakService, private messageService: MessageService) { }
  public login() {
    this.keycloak.login();
  }
  async ngOnInit() {

    this.duyurulist.push({ id: 1, adi: "Duyuru ekranı geliştirilmesi tamamlanmıştır." },
      { id: 2, adi: "Kurumsal Uygulamalar Yeni Ortam Geliştirilmeye Başlanılmıştır." },
      { id: 3, adi: "Kurumsal Uygulamalar Yeni Ortam Geliştirilmeye Başlanılmıştır." },
      { id: 4, adi: "Kurumsal Uygulamalar Yeni Ortam Geliştirilmeye Başlanılmıştır." },
      { id: 5, adi: "Kurumsal Uygulamalar Yeni Ortam Geliştirilmeye Başlanılmıştır." },
      { id: 6, adi: "Kurumsal Uygulamalar Yeni Ortam Geliştirilmeye Başlanılmıştır." },
      { id: 7, adi: "Kurumsal Uygulamalar Yeni Ortam Geliştirilmeye Başlanılmıştır." },
      { id: 9, adi: "Kurumsal Uygulamalar Yeni Ortam Geliştirilmeye Başlanılmıştır." },
      { id: 10, adi: "Kurumsal Uygulamalar Yeni Ortam Geliştirilmeye Başlanılmıştır." },
      { id: 11, adi: "Kurumsal Uygulamalar Yeni Ortam Geliştirilmeye Başlanılmıştır." },
      { id: 12, adi: "Kurumsal Uygulamalar Yeni Ortam Geliştirilmeye Başlanılmıştır." },
      { id: 13, adi: "Kurumsal Uygulamalar Yeni Ortam Geliştirilmeye Başlanılmıştır." },
      { id: 14, adi: "Kurumsal Uygulamalar Yeni Ortam Geliştirilmeye Başlanılmıştır." },
      { id: 15, adi: "Kurumsal Uygulamalar Yeni Ortam Geliştirilmeye Başlanılmıştır." },
      { id: 16, adi: "Kurumsal Uygulamalar Yeni Ortam Geliştirilmeye Başlanılmıştır." },


    );
  }


  aciklamaDialog: boolean = false;
  data: any[] = [];
  duyurulist: Duyuru[] = [];


  hideDialog() {
    this.aciklamaDialog = false;

  }
  showDialog() {
    this.aciklamaDialog = true;
  }

}
