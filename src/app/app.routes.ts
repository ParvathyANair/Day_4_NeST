import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { card } from './Pages/card/card';

import { SingleListview } from './single-listview/single-listview';

export const routes: Routes = [
    { path: 'home', component: Home },
    { path: 'product', component: card },
    { path: 'single-listview/:titleid', component: SingleListview }
];
