import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KullaniciyetkilendirComponent } from './kullaniciyetkilendir.component';

describe('KullaniciyetkilendirComponent', () => {
  let component: KullaniciyetkilendirComponent;
  let fixture: ComponentFixture<KullaniciyetkilendirComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [KullaniciyetkilendirComponent]
    });
    fixture = TestBed.createComponent(KullaniciyetkilendirComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
