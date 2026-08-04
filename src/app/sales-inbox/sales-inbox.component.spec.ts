import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesInboxComponent } from './sales-inbox.component';

describe('SalesInboxComponent', () => {
  let component: SalesInboxComponent;
  let fixture: ComponentFixture<SalesInboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SalesInboxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalesInboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
