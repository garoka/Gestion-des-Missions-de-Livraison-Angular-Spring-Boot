import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeMatriculeComponent } from './liste-matricule.component';

describe('ListeMatriculeComponent', () => {
  let component: ListeMatriculeComponent;
  let fixture: ComponentFixture<ListeMatriculeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListeMatriculeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeMatriculeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
