import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatusSalesComponent } from './status-sales.component';

describe('StatusSalesComponent', () => {
  let component: StatusSalesComponent;
  let fixture: ComponentFixture<StatusSalesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatusSalesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StatusSalesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
