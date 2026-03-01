import { Component } from '@angular/core';
import { ServerService } from '../services/server.service';
import { MessageService, SelectItem } from 'primeng/api';
import { AgService } from '../services/ag.service';
import { OsService } from '../services/os.service';
import { Ag } from '../model/ag.model';
import { Os } from '../model/os.model';
import { Server } from '../model/server.model';
import jsPDF from "jspdf";
import "jspdf-autotable";
import * as fileSaver from 'file-saver';
import { Table } from 'primeng/table';

@Component({
  selector: 'app-serverbilgileri',
  templateUrl: './serverbilgileri.component.html',
  styleUrls: ['./serverbilgileri.component.scss'],
  providers: [MessageService]
})
export class ServerbilgileriComponent {
 constructor(private service: ServerService, private agService: AgService, private osService: OsService, private messageService: MessageService) {
  }

  async ngOnInit() {
  
    this.loadAgList();
    this.loadServerList();
    this.loadOsList();

    this.cols = [
      { field: 'id', header: 'Sıra' },
      { field: 'sunucuAdi', header: 'Kullanıcı Adı' },
      { field: 'agAdi', header: 'Ağ' },
      { field: 'sunucAdi', header: 'Sunucu IP' },
      { field: 'sunucuOs', header: 'İşletim Sistemi' },
      { field: 'kullaniciAdi', header: 'Kullanıcı Adı' },
      { field: 'sifre', header: 'Şifre' },
      { field: 'uygulamaPath', header: 'Uygulama Path' },
      { field: 'aciklama', header: 'Açıklama'},
      { field: 'aktif', header: 'Aktif' }
    ];
    this.exportColumns = this.cols.map(col => ({
      title: col.header,
      dataKey: col.field
    }));
  };
  exportColumns;
  cols: any[] = [];
  server: Server = {
   id: null,
   sunucuAdi: "",
   agIdNo: null,
   sunucuIp: "",
   sunucuOsId: null,
   kullaniciAdi: "",
   sifre: "",
   uygulamaPath: "",
   aciklama: "",
   aktif: null,
   agAdi:"",
   osAdi:"",
   os:null,
   ag:null
  }
  // userList: Kullanici[] = [];
  sunucuDialog: boolean = false;
  userRoleDialog: boolean = false;
  deletesunucuDialog: boolean = false;
  editSunucuRol: string;
  // rolList: RolDto[] = [];
  // userrolList: Rol[] = [];
  // userrolListekle: any[] = [];
  // userrolListsil: any[] = [];
  // userrolListKaydet: Rol = {
  //   id: null,
  //   name: "" 
  // }

  selectAgList: SelectItem[] = [];
  selectOsList: SelectItem[] = [];
  agList: Ag[]=[];
  osList: Os[]=[];
  serverList: Server[]=[];

  url: string = "http://localhost:8080/";

  loadAgList() {
    this.agService.get(this.url+"server/agList").subscribe(response => {
      this.agList = (response);
      this.selectAgList = (response);
    });
  }

  loadOsList() {
    this.osService.get(this.url+"server/osList").subscribe(response => {
      this.agList = (response);
      this.selectOsList = (response);
    });
  }

  loadServerList(){
    this.service.get(this.url+"server/serverListByAktif").subscribe(response => {
      this.serverList = (response);
      console.log("RESPONSE"+response)
      console.log(this.serverList)
    });  }


  newserver(user: Server) {
    this.sunucuDialog = true;
  }
  editSunucu(server: Server) {
    this.server = server;
    this.sunucuDialog = true;
  }

  deleteSunucu(server: Server) {
    this.server = server;
    this.deletesunucuDialog = true;
  }



  serverGuncelle() {
    this.server = {
      id: null,
      sunucuAdi: "",
      agIdNo: null,
      sunucuIp: "",
      sunucuOsId: null,
      kullaniciAdi: "",
      sifre: "",
      uygulamaPath: "",
      aciklama: "",
      aktif: null,
      agAdi:"",
      osAdi:"",
      os: null,
      ag:null
    }
  }

  confirmDelete() {
    this.deletesunucuDialog = false;

    this.server.aktif = false;

    this.service.delete(this.url+"server/deleteServer", this.server).subscribe(
      (success) => {
        this.deletesunucuDialog = false;

        this.messageService.add({ severity: 'success', summary: 'Pasife Alma İşlemi Başarılı', detail: 'Sil', life: 3000 });
        this.loadServerList();

      },
      (error) => {
        this.messageService.add({ severity: 'success', summary: 'Hata', detail: 'Hata Oluştu', life: 3000 });
      }
    );
  }

  hideDialog() {
    this.sunucuDialog = false;
    // this.submitted = false;
  }

  saveSunucu() {
    debugger;
    if (this.server.id != null) {

      this.service.update(this.url+"server/server", this.server).subscribe(
        (success) => {
          this.loadServerList();
          this.messageService.add({ severity: 'success', summary: 'Başarılı', detail: 'Kayıt Başarılı', life: 3000 });
          this.serverGuncelle();
          this.loadServerList();
        },
        (error) => {
          this.messageService.add({ severity: 'success', summary: 'Hata', detail: 'Hata Oluştu', life: 3000 });
        }
      );
    }
    else {
      // this.primTuru.tarih=Date("2023-07-28T07:43:00.326Z");
      this.service.save(this.url+"server/server", this.server).subscribe(
        (success) => {
          debugger;

          this.messageService.add({ severity: 'success', summary: 'Başarılı', detail: 'Kayıt Başarılı', life: 3000 });
          this.serverGuncelle();
          this.loadServerList();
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
    doc['autoTable'](this.exportColumns, this.serverList);
    // doc.autoTable(this.exportColumns, this.products);
    doc.save("Çıktı.pdf");
  }

  exportExcel() {
    import("xlsx").then(xlsx => {
      const worksheet = xlsx.utils.json_to_sheet(this.serverList);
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

}
