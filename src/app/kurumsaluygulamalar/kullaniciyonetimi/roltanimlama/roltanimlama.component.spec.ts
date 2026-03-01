import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoltanimlamaComponent } from './roltanimlama.component';

describe('RoltanimlamaComponent', () => {
  let component: RoltanimlamaComponent;
  let fixture: ComponentFixture<RoltanimlamaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RoltanimlamaComponent]
    });
    fixture = TestBed.createComponent(RoltanimlamaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
