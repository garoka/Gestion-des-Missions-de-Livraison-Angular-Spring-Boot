import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddMatriculeComponent } from './add-matricule.component';

describe('AddMatriculeComponent', () => {
  let component: AddMatriculeComponent;
  let fixture: ComponentFixture<AddMatriculeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddMatriculeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddMatriculeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
