import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequetToComponent } from './requet-to.component';

describe('RequetToComponent', () => {
  let component: RequetToComponent;
  let fixture: ComponentFixture<RequetToComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RequetToComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RequetToComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
