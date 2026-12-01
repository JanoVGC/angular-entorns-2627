import { Routes } from '@angular/router';
import { Botiga } from './bindings/botiga/botiga';
import { Inici } from './pages/inici/inici';

// app.routes.ts -- fitxer on definirem les rutes i les mostrarem amb <router-outlet> a app.component.html
// routerLink + routerLinkActive + router-outlet
// casos especials -- rutes buides, ruta al 404, rutes redirecció, ruta per defecte


export const routes: Routes = [
    {
        path: '', component: Inici, title: 'Inici'

    },
    {
        path: 'botiga', component: Botiga, title: 'Botiga'
    },
    {
        path: 'users/:id', // ruta amb parametres id 
    }
];
