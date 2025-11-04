import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { SportComponent } from './sport/sport.component';
import { ZdrowieComponent } from './zdrowie/zdrowie.component';
import { NaukaComponent } from './nauka/nauka.component';
import { KulturaComponent } from './kultura/kultura.component';
import { KinoComponent } from './kino/kino.component';
import { TeatrComponent } from './teatr/teatr.component';

export const routes: Routes = [
    {path:"", component:HomeComponent},
    {path:"sport",component:SportComponent},
    {path:"zdrowie",component:ZdrowieComponent},
    {path:"nauka",component:NaukaComponent},
    {path:"kultura", component:KulturaComponent,
        children:[
            {path:"kino",component:KinoComponent},
            {path:"teatr",component:TeatrComponent}
        ]
    }
];
