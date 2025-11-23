import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditAliasDialogComponent } from './edit-alias-dialog.component';

describe('EditAliasDialogComponent', () => {
  let component: EditAliasDialogComponent;
  let fixture: ComponentFixture<EditAliasDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditAliasDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditAliasDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
