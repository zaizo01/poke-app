import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { PokemonListResponse, PokemonDetail } from '../interfaces/pokemon.model';

@Injectable({ providedIn: 'root' })
export class PokemonService {
  private http = inject(HttpClient);
  private apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  getPokemons(limit: number, offset: number): Observable<PokemonListResponse> {
    const params = new HttpParams().set('limit', limit).set('offset', offset);
    
    return this.http.get<PokemonListResponse>(this.apiUrl, { params }).pipe(
      map(response => {
        response.results.forEach(p => {
          const id = Number(p.url.split('/').filter(Boolean).pop());
          p.id = id;
          p.image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
        });
        return response;
      })
    );
  }

  getPokemonDetail(id: number): Observable<PokemonDetail> {
    return this.http.get<PokemonDetail>(`${this.apiUrl}/${id}`);
  }
}