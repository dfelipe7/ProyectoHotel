import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistorialPlanillasComponent } from './historial-planillas.component';

describe('HistorialPlanillasComponent', () => {
  let component: HistorialPlanillasComponent;
  let fixture: ComponentFixture<HistorialPlanillasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistorialPlanillasComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HistorialPlanillasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
