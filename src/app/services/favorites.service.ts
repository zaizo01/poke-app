import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Favorite, PokemonBasicInfo } from '../interfaces/pokemon.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private storageKey = 'pokeFavorites';
  private favoritesSubject = new BehaviorSubject<Favorite[]>(this.loadFromStorage());
  favorites$ = this.favoritesSubject.asObservable();

  constructor(private snackBar: MatSnackBar) {}

  private loadFromStorage(): Favorite[] {
    const data = sessionStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  private saveToStorage(favorites: Favorite[]) {
    sessionStorage.setItem(this.storageKey, JSON.stringify(favorites));
    this.favoritesSubject.next(favorites);
  }

  addFavorite(pokemon: PokemonBasicInfo) {
    const current = this.favoritesSubject.value;

    if (current.length >= 10) {
      this.snackBar.open('¡Límite de 10 favoritos alcanzado!', 'Cerrar', { duration: 3000 });
      return;
    }

    if (current.some(f => f.id === pokemon.id)) {
      this.snackBar.open('Este Pokémon ya está en favoritos.', 'Cerrar', { duration: 2000 });
      return;
    }

    const newFav: Favorite = {
      id: pokemon.id!,
      name: pokemon.name,
      alias: pokemon.name, 
      image: pokemon.image!,
      createdAt: new Date()
    };

    this.saveToStorage([...current, newFav]);
    this.snackBar.open(`${pokemon.name} agregado a favoritos`, 'Ok', { duration: 2000 });
  }

  removeFavorite(id: number) {
    const filtered = this.favoritesSubject.value.filter(f => f.id !== id);
    this.saveToStorage(filtered);
  }

  updateAlias(id: number, newAlias: string): boolean {
    const current = this.favoritesSubject.value;
    const exists = current.some(f => f.alias.toLowerCase() === newAlias.toLowerCase() && f.id !== id);
    
    if (exists) return false;

    const updated = current.map(f => f.id === id ? { ...f, alias: newAlias } : f);
    this.saveToStorage(updated);
    return true;
  }
  
  isAliasTaken(alias: string, excludeId?: number): boolean {
      return this.favoritesSubject.value.some(f => f.alias.toLowerCase() === alias.toLowerCase() && f.id !== excludeId);
  }
}