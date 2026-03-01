import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/services/http.service';
import { Ag } from '../model/ag.model';

@Injectable({
  providedIn: 'root'
})
export class AgService {

  constructor(private httpService: HttpService, private http: HttpClient) { }
    
    
      get(url: string): Observable<any> {
        return this.http.get(url);
      }
    
      delete(url: string,ag :Ag,id:number): Observable<any> {
        return this.http.put(url+"/"+id,ag);
      }
      update(url: string,ag :Ag,id:number): Observable<any> {
        return this.http.put(url+"/"+id,ag);
      }
      save(url: string,ag :Ag): Observable<any> {
        return this.http.post(url,ag);
      }
    
      deleteRol(url: string,name:string): Observable<any> {
        return this.http.delete(url+"/"+name);
      }
}
