import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VtbilgileriComponent } from './vtbilgileri.component';

describe('VtbilgileriComponent', () => {
  let component: VtbilgileriComponent;
  let fixture: ComponentFixture<VtbilgileriComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VtbilgileriComponent]
    });
    fixture = TestBed.createComponent(VtbilgileriComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
