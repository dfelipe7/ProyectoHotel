import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagosGastosComponent } from './pagos-gastos.component';

describe('PagosGastosComponent', () => {
  let component: PagosGastosComponent;
  let fixture: ComponentFixture<PagosGastosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PagosGastosComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PagosGastosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
