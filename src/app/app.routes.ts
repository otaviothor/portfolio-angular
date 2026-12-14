import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { MediaComponent } from './pages/media.component';
import { NotFoundComponent } from './pages/not-found.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Otávio Silva' },
  { path: 'media/:year', component: MediaComponent },
  { path: '**', component: NotFoundComponent, title: 'Página não encontrada' },
];
