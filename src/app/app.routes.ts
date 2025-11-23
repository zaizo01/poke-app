import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'pokemon', pathMatch: 'full' },
  { 
    path: 'pokemon', 
    loadComponent: () => import('./components/pokemon-list/pokemon-list.component').then(m => m.PokemonListComponent) 
  },
  { 
    path: 'favoritos', 
    loadComponent: () => import('./components/favorites/favorites.component').then(m => m.FavoritesComponent) 
  }
];