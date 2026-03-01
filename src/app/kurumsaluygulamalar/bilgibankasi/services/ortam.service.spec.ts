import { TestBed } from '@angular/core/testing';

import { OrtamService } from './ortam.service';

describe('OrtamService', () => {
  let service: OrtamService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OrtamService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
