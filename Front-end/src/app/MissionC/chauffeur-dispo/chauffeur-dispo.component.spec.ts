import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChauffeurDispoComponent } from './chauffeur-dispo.component';

describe('ChauffeurDispoComponent', () => {
  let component: ChauffeurDispoComponent;
  let fixture: ComponentFixture<ChauffeurDispoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChauffeurDispoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChauffeurDispoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
