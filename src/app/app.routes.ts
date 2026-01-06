import { Routes } from '@angular/router';

// import { HomeComponent } from './pages/home/home.component';
// import { PartnersComponent } from './pages/partners/partners.component';
// import { AboutComponent } from './pages/about/about.component';
// import { JoinUsComponent } from './pages/join-us/join-us.component';

import { HomeComponent } from './pages/home/home';
import { PartnersComponent } from './pages/partners/partners';
import { AboutComponent } from './pages/about/about';
import { JoinUsComponent } from './pages/join-us/join-us';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'partners', component: PartnersComponent },
  { path: 'about', component: AboutComponent },
  { path: 'join-us', component: JoinUsComponent },
];
