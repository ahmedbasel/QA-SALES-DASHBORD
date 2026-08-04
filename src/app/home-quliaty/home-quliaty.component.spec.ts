import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeQuliatyComponent } from './home-quliaty.component';

describe('HomeQuliatyComponent', () => {
  let component: HomeQuliatyComponent;
  let fixture: ComponentFixture<HomeQuliatyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeQuliatyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeQuliatyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
