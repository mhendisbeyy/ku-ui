import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServerbilgileriComponent } from './serverbilgileri.component';

describe('ServerbilgileriComponent', () => {
  let component: ServerbilgileriComponent;
  let fixture: ComponentFixture<ServerbilgileriComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ServerbilgileriComponent]
    });
    fixture = TestBed.createComponent(ServerbilgileriComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
