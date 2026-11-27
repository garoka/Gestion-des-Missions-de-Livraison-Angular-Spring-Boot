import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeNoAffecterComponent } from './liste-no-affecter.component';

describe('ListeNoAffecterComponent', () => {
  let component: ListeNoAffecterComponent;
  let fixture: ComponentFixture<ListeNoAffecterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListeNoAffecterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeNoAffecterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
