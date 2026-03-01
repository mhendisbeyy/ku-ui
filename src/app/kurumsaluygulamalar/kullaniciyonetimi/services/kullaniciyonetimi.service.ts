import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, first, firstValueFrom, Observable } from 'rxjs';

import { HttpService } from 'src/app/services/http.service';
import { environment } from 'src/environments/environment';
import { Kullanici } from '../model/kullanici.model';
import { Rol } from '../model/rol.model';
@Injectable({
  providedIn: 'root'
})
export class KullaniciYonetimiService {

  constructor(private httpService: HttpService, private http: HttpClient) { }


  get(url: string): Observable<any> {
    return this.http.get(url);
  }

  delete(url: string,kullanici :Kullanici,id:number): Observable<any> {
    return this.http.put(url+"/"+id,kullanici);
  }
  update(url: string,kullanici :Kullanici,id:number): Observable<any> {
    return this.http.put(url+"/"+id,kullanici);
  }
  save(url: string,kullanici :Kullanici): Observable<any> {
    return this.http.post(url,kullanici);
  }

  deleteRol(url: string,name:string): Observable<any> {
    return this.http.delete(url+"/"+name);
  }
  updateRol(url: string,kullanici :Rol,name:string): Observable<any> {
    debugger;
    const entityRol = {
     name:kullanici.name    
  };
    return this.http.put(url+"/"+name,entityRol);
  }
  saverol(url: string,kullanici :Rol): Observable<any> {

    return this.http.post(url,kullanici);
  }

  
  deleteUserRole(rol :Rol,user:string): Observable<any> {
    var url = "http://10.100.45.16:8080/admin/realms/master/users/" +user + "/role-mappings/realm ";
    const options = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      }),
      body: rol
    }

debugger;
    return this.http.delete(url,options);
  }
  saveUserRole(rol :Rol,user:string): Observable<any> {
debugger;
var url = "http://10.100.45.16:8080/admin/realms/master/users/" + user + "/role-mappings/realm ";
    return this.http.post(url,rol);
  }

}
