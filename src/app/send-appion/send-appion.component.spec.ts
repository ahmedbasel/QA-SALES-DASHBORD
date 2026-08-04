import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SendAppionComponent } from './send-appion.component';

describe('SendAppionComponent', () => {
  let component: SendAppionComponent;
  let fixture: ComponentFixture<SendAppionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SendAppionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SendAppionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
