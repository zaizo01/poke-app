import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { PokemonService } from '../../services/pokemon.service';
import { FavoritesService } from '../../services/favorites.service';
import { PokemonBasicInfo } from '../../interfaces/pokemon.model';
import { PokemonDetailModalComponent } from '../pokemon-detail-modal/pokemon-detail-modal.component';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [
    CommonModule, MatCardModule, MatButtonModule, 
    MatPaginatorModule, MatDialogModule, MatProgressSpinnerModule
  ],
  templateUrl: './pokemon-list.component.html',
  styles: [`
    .pokemon-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; padding: 1rem; }
    .poke-card { cursor: pointer; transition: transform 0.2s; }
    .poke-card:hover { transform: scale(1.05); }
    .spinner-container { display: flex; justify-content: center; padding: 2rem; }
  `]
})
export class PokemonListComponent implements OnInit {
  pokemonService = inject(PokemonService);
  favoritesService = inject(FavoritesService);
  dialog = inject(MatDialog);

  pokemons: PokemonBasicInfo[] = [];
  totalPokemons = 0;
  pageSize = 20;
  pageIndex = 0;
  loading = false;

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading = true;
    const offset = this.pageIndex * this.pageSize;
    
    this.pokemonService.getPokemons(this.pageSize, offset).subscribe({
      next: (res) => {
        this.pokemons = res.results;
        this.totalPokemons = res.count;
        this.loading = false;
      },
      error: () => {
        this.loading = false; 
      }
    });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }

  addToFavorites(pokemon: PokemonBasicInfo) {
    this.favoritesService.addFavorite(pokemon);
  }

  openDetails(id: number) {
    this.dialog.open(PokemonDetailModalComponent, {
      data: { id },
      width: '600px'
    });
  }
}