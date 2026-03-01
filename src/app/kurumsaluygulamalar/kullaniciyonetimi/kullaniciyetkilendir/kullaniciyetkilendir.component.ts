import { Component } from '@angular/core';
import { KullaniciYonetimiService } from '../services/kullaniciyonetimi.service';
import { Kullanici } from '../model/kullanici.model';
import jsPDF from "jspdf";
import "jspdf-autotable";
import * as fileSaver from 'file-saver';
import { MessageService } from 'primeng/api';
import { User } from 'src/app/model/user.model';
import { Table } from 'primeng/table';
import { Rol } from '../model/rol.model';
import { FormArray } from '@angular/forms';
import { RolDto } from '../model/roldto.model';
@Component({
  selector: 'app-kullaniciyetkilendir',
  templateUrl: './kullaniciyetkilendir.component.html',
  styleUrls: ['./kullaniciyetkilendir.component.scss'],
  providers: [MessageService]
})
export class KullaniciyetkilendirComponent {
  constructor(private service: KullaniciYonetimiService, private messageService: MessageService) {
  }

  async ngOnInit() {
    this.loadList();
    this.loadRoleList();

    this.cols = [
      { field: 'sira', header: 'Sıra' },
      { field: 'username', header: 'Kullanıcı Adı' },
      { field: 'firsName', header: 'Adı' },
      { field: 'lastName', header: 'Soyadı' },
      { field: 'email', header: 'E-Posta' },
      { field: 'enabled', header: 'Aktif' }
    ];
    this.exportColumns = this.cols.map(col => ({
      title: col.header,
      dataKey: col.field
    }));

  };
  exportColumns;
  cols: any[] = [];
  user: Kullanici = {
    id: null,
    username: "",
    firstName: "",
    lastName: "",
    email: "",
    enabled: null,

  }
  userList: Kullanici[] = [];
  userDialog: boolean = false;
  userRoleDialog: boolean = false;
  deleteuserDialog: boolean = false;
  deleteUser: any;
  editUserRol: string;
  rolList: RolDto[] = [];
  userrolList: Rol[] = [];
  userrolListekle: any[] = [];
  userrolListsil: any[] = [];
  userrolListKaydet: Rol = {
    id: null,
    name: "" 
  }
  url: string = "http://10.100.45.16:8080/admin/realms/master/users";
  deleteSelectedusers(user: Kullanici) {
    this.deleteuserDialog = true;
    this.deleteUser = user;
  }
  loadList() {
    this.service.get(this.url).subscribe(response => {
      this.userList = (response);
      for (let index = 0; index < response.length; index++) {
        const element = response[index];
      }
      // this.loading = false;
    });
  }

  loadRoleList() {
    this.service.get("http://10.100.45.16:8080/admin/realms/master/roles").subscribe(response => {
      this.rolList = (response);

      // this.loading = false;
    });
  }

  newuser(user: Kullanici) {
    this.userDialog = true;
  }
  edituser(user: Kullanici) {
    this.user = user;
    this.userDialog = true;
  }

  deleteuser(user: Kullanici) {
    this.user = user;
    this.deleteuserDialog = true;
  }

  userRolGuncelle() {
    this.user = {
      id: null,
      username: "",
      firstName: "",
      lastName: "",
      email: "",
      enabled: null,

    }
  }

  userGuncelle() {
    this.user = {
      id: null,
      username: "",
      firstName: "",
      lastName: "",
      email: "",
      enabled: null,

    }
  }

  confirmDelete() {
    this.deleteuserDialog = false;

    this.user.enabled = false;

    this.service.delete(this.url, this.user, this.user.id).subscribe(
      (success) => {
        this.deleteuserDialog = false;

        this.messageService.add({ severity: 'success', summary: 'Pasife Alma İşlemi Başarılı', detail: 'Sil', life: 3000 });
        this.loadList();

      },
      (error) => {
        this.messageService.add({ severity: 'success', summary: 'Hata', detail: 'Hata Oluştu', life: 3000 });
      }
    );
  }

  hideDialog() {
    this.userDialog = false;
    // this.submitted = false;
  }

  saveuser() {

    debugger;
    if (this.user.id != null) {

      this.service.update(this.url, this.user, this.user.id).subscribe(
        (success) => {
          this.loadList();
          this.messageService.add({ severity: 'success', summary: 'Başarılı', detail: 'Kayıt Başarılı', life: 3000 });
        },
        (error) => {
          this.messageService.add({ severity: 'success', summary: 'Hata', detail: 'Hata Oluştu', life: 3000 });
        }
      );
    }
    else {
      // this.primTuru.tarih=Date("2023-07-28T07:43:00.326Z");
      this.service.save(this.url, this.user).subscribe(
        (success) => {
          debugger;

          this.messageService.add({ severity: 'success', summary: 'Başarılı', detail: 'Kayıt Başarılı', life: 3000 });
          this.userGuncelle();
          this.loadList();
        },
        (error) => {

          this.messageService.add({ severity: 'success', summary: 'Hata', detail: 'Hata Oluştu', life: 3000 });
        }
      );

    }
    this.hideDialog();

  }


  rolAta(user: Kullanici) {

    this.editUserRol = user.id.toString();
    this.service.get(" http://10.100.45.16:8080/admin/realms/master/users/" + user.id + "/role-mappings/realm  ").subscribe(response => {
      this.userrolList = (response);
      for (let index = 0; index < response.length; index++) {
        for (let index2 = 0; index2 < this.rolList.length; index2++) {

          if (this.userrolList[index].id == this.rolList[index2].id) {

            this.rolList[index2].checked = "checked"
          }

        }
      }




      // this.loading = false;
    });


    this.userRoleDialog = true;
  }
  saveuserrole() {


  }

  exportPdf() {
    const doc = new jsPDF('p', 'pt');
    doc['autoTable'](this.exportColumns, this.userList);
    // doc.autoTable(this.exportColumns, this.products);
    doc.save("Çıktı.pdf");
  }

  exportExcel() {
    import("xlsx").then(xlsx => {
      const worksheet = xlsx.utils.json_to_sheet(this.userList);
      const workbook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
      const excelBuffer: any = xlsx.write(workbook, { bookType: 'xlsx', type: 'array' });
      this.saveAsExcelFile(excelBuffer, "Çıktı");
    });
  }

  saveAsExcelFile(buffer: any, fileName: string): void {
    let EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
    let EXCEL_EXTENSION = '.xlsx';
    const data: Blob = new Blob([buffer], {
      type: EXCEL_TYPE
    });
    fileSaver.saveAs(data, fileName + '_export_' + new Date().getTime() + EXCEL_EXTENSION);
  }



  onGlobalFilter(table: Table, event: Event) {
    table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
  }
  tempArr: any = { "brands": [] };

  onChange(data: RolDto, isChecked: boolean) {



    if (isChecked) {
      this.userrolListKaydet.id = data.id;
      this.userrolListKaydet.name = data.name;

      this.service.saveUserRole( this.userrolListKaydet,this.editUserRol.toString()).subscribe(
        (success) => {
          this.messageService.add({ severity: 'success', summary: 'Rol Ekleme Başarılı', detail: 'Kayıt Başarılı', life: 3000 });
        },
        (error) => {
          this.messageService.add({ severity: 'success', summary: 'Hata', detail: 'Hata Oluştu', life: 3000 });
        }
      );
    }
    else {

      this.userrolListKaydet.id = data.id;
      this.userrolListKaydet.name = data.name;
     
      this.service.deleteUserRole(this.userrolListKaydet,this.editUserRol.toString()).subscribe(
        (success) => {

          this.messageService.add({ severity: 'success', summary: 'Rol Silme İşlemi Başarılı', detail: 'Sil', life: 3000 });

        },
        (error) => {
          this.messageService.add({ severity: 'success', summary: 'Hata', detail: 'Hata Oluştu', life: 3000 });
        }
      );

    }

  }

}
