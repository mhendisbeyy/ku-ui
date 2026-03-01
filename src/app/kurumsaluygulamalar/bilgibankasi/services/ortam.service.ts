import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/services/http.service';
import { Ortam } from '../model/ortam.model';

@Injectable({
  providedIn: 'root'
})
export class OrtamService {

  constructor(private httpService: HttpService, private http: HttpClient) { }
    
    
      get(url: string): Observable<any> {
        return this.http.get(url);
      }
    
      delete(url: string,ortam :Ortam,id:number): Observable<any> {
        return this.http.put(url+"/"+id,ortam);
      }
      update(url: string,ortam :Ortam,id:number): Observable<any> {
        return this.http.put(url+"/"+id,ortam);
      }
      save(url: string,ortam :Ortam): Observable<any> {
        return this.http.post(url,ortam);
      }
 }
 
