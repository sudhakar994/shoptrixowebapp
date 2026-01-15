import { TestBed } from '@angular/core/testing';

import { AlreadyAuthenticatedGuardService } from './already-authenticated-guard.service';

describe('AlreadyAuthenticatedGuardService', () => {
  let service: AlreadyAuthenticatedGuardService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AlreadyAuthenticatedGuardService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
