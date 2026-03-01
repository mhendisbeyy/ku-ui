import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/services/http.service';
import { Server } from '../model/server.model';

@Injectable({
  providedIn: 'root'
})
export class ServerService {

 constructor(private httpService: HttpService, private http: HttpClient) { }
    
    
      get(url: string): Observable<any> {
        return this.http.get(url);
      }
    
      delete(url: string,server :Server): Observable<any> {
        return this.http.put(url,server);
      }
      update(url: string,server :Server): Observable<any> {
        return this.http.put(url,server);
      }
      save(url: string,server :Server): Observable<any> {
        return this.http.post(url,server);
      }
    
      deleteRol(url: string,name:string): Observable<any> {
        return this.http.delete(url+"/"+name);
      }
}
