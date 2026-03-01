import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/services/http.service';
import { Tip } from '../model/tip.model';

@Injectable({
  providedIn: 'root'
})
export class TipService {

  constructor(private httpService: HttpService, private http: HttpClient) { }
    
    
      get(url: string): Observable<any> {
        return this.http.get(url);
      }
    
      delete(url: string,tip :Tip,id:number): Observable<any> {
        return this.http.put(url+"/"+id,tip);
      }
      update(url: string,tip :Tip,id:number): Observable<any> {
        return this.http.put(url+"/"+id,tip);
      }
      save(url: string,tip :Tip): Observable<any> {
        return this.http.post(url,tip);
      }
 }
 