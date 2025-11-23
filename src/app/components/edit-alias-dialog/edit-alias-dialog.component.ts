import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FavoritesService } from '../../services/favorites.service';

@Component({
  selector: 'app-edit-alias-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './edit-alias-dialog.component.html',
  styles: ['.full-width { width: 100%; margin-top: 10px; }']
})
export class EditAliasDialogComponent {
  private fb = inject(FormBuilder);
  private favService = inject(FavoritesService);
  
  form: FormGroup; 

  constructor(
    public dialogRef: MatDialogRef<EditAliasDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { id: number, currentAlias: string }
  ) {
    this.form = this.fb.group({
      alias: [this.data.currentAlias, [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern(/^[a-zA-Z0-9 ]+$/), 
        this.uniqueAliasValidator.bind(this) 
      ]]
    });
  }

  uniqueAliasValidator(control: AbstractControl) {
    if (!control.value) return null;
    const isTaken = this.favService.isAliasTaken(control.value, this.data.id);
    return isTaken ? { aliasTaken: true } : null;
  }

  save() {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value.alias);
    }
  }
}