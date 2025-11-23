import { Component, Inject, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { PokemonService } from '../../services/pokemon.service';
import { PokemonDetail } from '../../interfaces/pokemon.model';

@Component({
  selector: 'app-pokemon-detail-modal',
  standalone: true,
  imports: [
    CommonModule, 
    MatDialogModule, 
    MatButtonModule, 
    MatChipsModule, 
    MatProgressBarModule, 
    MatTabsModule,
    MatIconModule
  ],
  templateUrl: './pokemon-detail-modal.component.html',
  styleUrl: './pokemon-detail-modal.component.scss'
})
export class PokemonDetailModalComponent implements OnInit {
  pokemonService = inject(PokemonService);
  pokemon: PokemonDetail | null = null;

  constructor(
    public dialogRef: MatDialogRef<PokemonDetailModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { id: number }
  ) {}

  ngOnInit() {
    this.loadDetails();
  }

  loadDetails() {
    this.pokemonService.getPokemonDetail(this.data.id).subscribe({
      next: (data) => this.pokemon = data,
      error: (err) => console.error(err)
    });
  }

  formatStat(name: string): string {
    const map: {[key: string]: string} = {
      'hp': 'HP',
      'attack': 'Ataque',
      'defense': 'Defensa',
      'special-attack': 'Atq. Esp',
      'special-defense': 'Def. Esp',
      'speed': 'Velocidad'
    };
    return map[name] || name;
  }

  getStatClass(value: number): string {
    if (value < 50) return 'low-stat';
    if (value < 100) return 'mid-stat';
    return 'high-stat';
  }
}