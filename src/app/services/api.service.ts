import {Injectable,inject} from '@angular/core';
import {HttpClient,HttpParams} from '@angular/common/http';
import {catchError,Observable,throwError} from 'rxjs';
import {environment} from '../../environments/environment';
import {Inspection,InspectionType,Profile} from '../models';
@Injectable({providedIn:'root'}) export class ApiService {
 private http=inject(HttpClient);
 private request<T>(factory:(base:string)=>Observable<T>,urls=environment.apiUrls):Observable<T>{
  const base=urls[0];
  if(!base)return throwError(()=>new Error('No hay una URL de backend configurada'));
  return factory(base).pipe(catchError(error=>error?.status===0&&urls.length>1?this.request(factory,urls.slice(1)):throwError(()=>error)));
 }
 login(email:string,password:string){return this.request(base=>this.http.post<{token:string;profile:Profile}>(base+'/auth/login',{email,password}))}
 profile(){return this.request(base=>this.http.get<Profile>(base+'/perfil'))}
 updateProfile(value:Partial<Profile>){return this.request(base=>this.http.put<Profile>(base+'/perfil',value))}
 types(){return this.request(base=>this.http.get<InspectionType[]>(base+'/tipos-inspeccion'))}
 inspections(status?:string){let p=new HttpParams();if(status)p=p.set('estado',status);return this.request(base=>this.http.get<Inspection[]>(base+'/inspecciones',{params:p}))}
 inspection(id:string){return this.request(base=>this.http.get<Inspection>(base+'/inspecciones/'+id))}
 deleteInspection(id:number){return this.request(base=>this.http.delete(base+'/inspecciones/'+id))}
 createInspection(value:Record<string,unknown>,photos:string[]){const body=new FormData();body.append('data',JSON.stringify(value));photos.forEach((photo,i)=>body.append('photos',this.dataFile(photo,'evidencia-'+(i+1)+'.jpg')));return this.request(base=>this.http.post<Inspection>(base+'/inspecciones',body))}
 private dataFile(data:string,name:string){const[meta,raw]=data.split(',');const bin=atob(raw),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return new File([bytes],name,{type:meta.match(/:(.*?);/)?.[1]||'image/jpeg'})}
}