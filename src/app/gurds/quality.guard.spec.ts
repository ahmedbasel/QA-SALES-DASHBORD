import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { qualityGuard } from './quality.guard';

describe('qualityGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => qualityGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
