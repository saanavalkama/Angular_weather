import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { Home } from './features/home/home';
import { About } from './features/about/about';
import { Login } from './features/login/login';
import { WeatherPage } from './features/weather/pages/weather-page/weather-page';
import {Register} from './features/register/register'
import { Favorites } from './features/favorites/favorites';
import { AuthGuard } from './core/guards/auth-guard';
import { Settings } from './features/settings/settings';


export const routes: Routes = [
    { path: '', pathMatch: 'full', loadComponent:() => import('./features/home/home').then(m => m.Home)},
    {path: "about", component: About },
    {path: "login", component: Login },
    {path:"register", component: Register},
    {path: "favorites", component:Favorites, canActivate:[AuthGuard]},
    {path:"settings", component:Settings, canActivate:[AuthGuard]},
    {path: "app", loadComponent:() => import('./features/weather/pages/weather-page/weather-page').then(m => m.WeatherPage)},   
];
