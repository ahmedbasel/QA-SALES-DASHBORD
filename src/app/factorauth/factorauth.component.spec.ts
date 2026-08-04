import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FactorauthComponent } from './factorauth.component';

describe('FactorauthComponent', () => {
  let component: FactorauthComponent;
  let fixture: ComponentFixture<FactorauthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FactorauthComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FactorauthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
