import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { FavoritesService } from '../../services/favorites.service';
import { EditAliasDialogComponent } from '../edit-alias-dialog/edit-alias-dialog.component';
import { Favorite } from '../../interfaces/pokemon.model'; 

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule],
  templateUrl: './favorites.component.html',
  styles: [`
    .container { padding: 20px; }
    table { width: 100%; }
  `]
})
export class FavoritesComponent {
  favoritesService = inject(FavoritesService);
  dialog = inject(MatDialog);
  displayedColumns: string[] = ['image', 'name', 'alias', 'actions'];

  delete(id: number) {
    this.favoritesService.removeFavorite(id);
  }

  editAlias(favorite: Favorite) {
    const dialogRef = this.dialog.open(EditAliasDialogComponent, {
      width: '400px',
      data: { id: favorite.id, currentAlias: favorite.alias }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const success = this.favoritesService.updateAlias(favorite.id, result);
        if (!success) {
            alert("Error: El alias ya existe.");
        }
      }
    });
  }
}