import { Component } from '@angular/core';
import jsPDF from "jspdf";
import "jspdf-autotable";
import * as fileSaver from 'file-saver';
import { MessageService } from 'primeng/api';

import { Table } from 'primeng/table';
import { KullaniciYonetimiService } from '../services/kullaniciyonetimi.service';
import { Rol } from '../model/rol.model';
@Component({
  selector: 'app-roltanimlama',
  templateUrl: './roltanimlama.component.html',
  styleUrls: ['./roltanimlama.component.scss'],
  providers: [MessageService]
})
export class RoltanimlamaComponent {
  constructor(private service: KullaniciYonetimiService, private messageService: MessageService) {
  }

  async ngOnInit() {
    this.loadList();
    this.cols = [
      { field: 'sira', header: 'Sıra' },
      { field: 'name', header: 'Rol Adı' }

    ];
    this.exportColumns = this.cols.map(col => ({
      title: col.header,
      dataKey: col.field
    }));

  };
  exportColumns;
  cols: any[] = [];
  role: Rol = {
    id: null,
    name: "",


  }
  rolList: Rol[] = [];
  rolDialog: boolean = false;
  rolName: string = "";
  deleterolDialog: boolean = false;
  deleteUser: any;
  url: string = "http://localhost:8180/admin/realms/master/roles";
  deleteSelectedrols(role: Rol) {
    this.deleterolDialog = true;
    this.deleteUser = role;
  }
  loadList() {
    this.service.get(this.url).subscribe(response => {
      this.rolList = (response);
      for (let index = 0; index < response.length; index++) {
        const element = response[index];
      }
      // this.loading = false;
    });
  }

  newrol(role: Rol) {
    this.rolDialog = true;
  }
  editrol(role: Rol) {
    debugger;
    this.role = role;
    this.rolName=role.name;
    this.rolDialog = true;
  }

  deleterol(role: Rol) {
    this.role = role;
    this.deleterolDialog = true;
  }

  rolGuncelle() {
    this.role = {
      id: null,
      name: "",
    }
  }

  confirmDelete() {
    this.deleterolDialog = false;

    //this.role.enabled = false;

    this.service.deleteRol(this.url, this.role.name).subscribe(
      (success) => {
        this.deleterolDialog = false;

        this.messageService.add({ severity: 'success', summary: 'Silme İşlemi Başarılı', detail: 'Sil', life: 3000 });
        this.loadList();

      },
      (error) => {
        this.messageService.add({ severity: 'success', summary: 'Hata', detail: 'Hata Oluştu', life: 3000 });
      }
    );
  }

  hideDialog() {
    this.rolDialog = false;
    // this.submitted = false;
  }

  saverol() {

    debugger;
    if (this.role.id != null) {

      this.service.updateRol(this.url, this.role, this.rolName).subscribe(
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
      this.service.saverol(this.url, this.role).subscribe(
        (success) => {
          debugger;

          this.messageService.add({ severity: 'success', summary: 'Başarılı', detail: 'Kayıt Başarılı', life: 3000 });
          this.rolGuncelle();
          this.loadList();
        },
        (error) => {

          this.messageService.add({ severity: 'success', summary: 'Hata', detail: 'Hata Oluştu', life: 3000 });
        }
      );

    }
    this.hideDialog();

  }

  exportPdf() {
    const doc = new jsPDF('p', 'pt');
    doc['autoTable'](this.exportColumns, this.rolList);
    // doc.autoTable(this.exportColumns, this.products);
    doc.save("Çıktı.pdf");
  }

  exportExcel() {
    import("xlsx").then(xlsx => {
      const worksheet = xlsx.utils.json_to_sheet(this.rolList);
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

}
