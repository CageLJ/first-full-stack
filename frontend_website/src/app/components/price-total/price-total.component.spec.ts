import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PriceTotalComponent } from './price-total.component';

describe('PriceTotalComponent', () => {
  let component: PriceTotalComponent;
  let fixture: ComponentFixture<PriceTotalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PriceTotalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PriceTotalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
