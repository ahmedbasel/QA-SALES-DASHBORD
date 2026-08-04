import { TestBed } from '@angular/core/testing';

import { AppiontmetService } from './appiontmet.service';

describe('AppiontmetService', () => {
  let service: AppiontmetService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AppiontmetService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
