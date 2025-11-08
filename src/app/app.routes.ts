import { Routes } from '@angular/router';
import { HomePage } from './+pages/home-page/home-page';
import { FavoritesPage } from './+pages/favorites-page/favorites-page';
import { ExercisePage } from './+pages/exercise-page/exercise-page';
import { ArtsPage } from './+pages/arts-page/arts-page';

export const routes: Routes = [
    { path: 'home', component: HomePage },
    { path: 'favorites', component: FavoritesPage },
    { path: 'exercise', component: ExercisePage },
    { path: 'arts', component: ArtsPage },
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: '**', redirectTo: '/home' }
];
