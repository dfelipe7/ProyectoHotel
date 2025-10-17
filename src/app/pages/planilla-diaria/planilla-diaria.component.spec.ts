import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanillaDiariaComponent } from './planilla-diaria.component';

describe('PlanillaDiariaComponent', () => {
  let component: PlanillaDiariaComponent;
  let fixture: ComponentFixture<PlanillaDiariaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanillaDiariaComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PlanillaDiariaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
