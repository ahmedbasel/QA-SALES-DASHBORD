import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataofcustomerComponent } from './dataofcustomer.component';

describe('DataofcustomerComponent', () => {
  let component: DataofcustomerComponent;
  let fixture: ComponentFixture<DataofcustomerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataofcustomerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataofcustomerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
