import {Routes} from '@angular/router';import {authGuard} from './auth.guard';
export const routes:Routes=[
{path:'login',loadComponent:()=>import('./pages/login.page').then(m=>m.LoginPage)},
{path:'home',canActivate:[authGuard],loadComponent:()=>import('./pages/home.page').then(m=>m.HomePage)},
{path:'perfil',canActivate:[authGuard],loadComponent:()=>import('./pages/profile.page').then(m=>m.ProfilePage)},
{path:'nueva',canActivate:[authGuard],loadComponent:()=>import('./pages/inspection-form.page').then(m=>m.InspectionFormPage)},
{path:'detalle/:id',canActivate:[authGuard],loadComponent:()=>import('./pages/detail.page').then(m=>m.DetailPage)},
{path:'',redirectTo:'home',pathMatch:'full'},{path:'**',redirectTo:'home'}];