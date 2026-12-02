import {Injectable,inject} from '@angular/core';
import {HttpClient,HttpParams} from '@angular/common/http';
import {environment} from '../../environments/environment';
import {Inspection,InspectionType,Profile} from '../models';
@Injectable({providedIn:'root'}) export class ApiService {
 private http=inject(HttpClient);private base=environment.apiUrl;
 login(email:string,password:string){return this.http.post<{token:string;profile:Profile}>(this.base+'/auth/login',{email,password})}
 profile(){return this.http.get<Profile>(this.base+'/perfil')}
 updateProfile(value:Partial<Profile>){return this.http.put<Profile>(this.base+'/perfil',value)}
 types(){return this.http.get<InspectionType[]>(this.base+'/tipos-inspeccion')}
 inspections(status?:string){let p=new HttpParams();if(status)p=p.set('estado',status);return this.http.get<Inspection[]>(this.base+'/inspecciones',{params:p})}
 inspection(id:string){return this.http.get<Inspection>(this.base+'/inspecciones/'+id)}
 deleteInspection(id:number){return this.http.delete(this.base+'/inspecciones/'+id)}
 createInspection(value:Record<string,unknown>,photos:string[]){const body=new FormData();body.append('data',JSON.stringify(value));photos.forEach((photo,i)=>body.append('photos',this.dataFile(photo,'evidencia-'+(i+1)+'.jpg')));return this.http.post<Inspection>(this.base+'/inspecciones',body)}
 private dataFile(data:string,name:string){const[meta,raw]=data.split(',');const bin=atob(raw),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return new File([bytes],name,{type:meta.match(/:(.*?);/)?.[1]||'image/jpeg'})}
}