import {Injectable,inject} from '@angular/core';
import {Preferences} from '@capacitor/preferences';
import {firstValueFrom} from 'rxjs';
import {ApiService} from './api.service';
import {Profile} from '../models';
@Injectable({providedIn:'root'}) export class AuthService {
 private api=inject(ApiService);private key='inspecta_token';
 async token(){return(await Preferences.get({key:this.key})).value}
 async login(email:string,password:string){const result=await firstValueFrom(this.api.login(email,password));await Preferences.set({key:this.key,value:result.token});return result.profile}
 async logout(){await Preferences.remove({key:this.key})}
 async profile():Promise<Profile>{return firstValueFrom(this.api.profile())}
}