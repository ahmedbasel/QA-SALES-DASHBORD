import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QulaityDashComponent } from './qulaity-dash.component';

describe('QulaityDashComponent', () => {
  let component: QulaityDashComponent;
  let fixture: ComponentFixture<QulaityDashComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QulaityDashComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QulaityDashComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
