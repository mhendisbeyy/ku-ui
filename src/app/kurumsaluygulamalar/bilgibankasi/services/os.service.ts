import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/services/http.service';
import { Os } from '../model/os.model';

@Injectable({
  providedIn: 'root'
})
export class OsService {

  constructor(private httpService: HttpService, private http: HttpClient) { }
   
   
     get(url: string): Observable<any> {
       return this.http.get(url);
     }
   
     delete(url: string,os :Os,id:number): Observable<any> {
       return this.http.put(url+"/"+id,os);
     }
     update(url: string,os :Os,id:number): Observable<any> {
       return this.http.put(url+"/"+id,os);
     }
     save(url: string,os :Os): Observable<any> {
       return this.http.post(url,os);
     }
   
     deleteRol(url: string,name:string): Observable<any> {
       return this.http.delete(url+"/"+name);
     }
}
