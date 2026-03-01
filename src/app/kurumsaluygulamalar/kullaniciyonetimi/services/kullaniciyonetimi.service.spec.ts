import { TestBed } from '@angular/core/testing';

import { KullaniciYonetimiService } from './kullaniciyonetimi.service';

describe('BasetanimlamalarserviceService', () => {
  let service: KullaniciYonetimiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(KullaniciYonetimiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
