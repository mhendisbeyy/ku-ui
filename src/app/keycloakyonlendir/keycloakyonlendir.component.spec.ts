import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KeycloakyonlendirComponent } from './keycloakyonlendir.component';

describe('KeycloakyonlendirComponent', () => {
  let component: KeycloakyonlendirComponent;
  let fixture: ComponentFixture<KeycloakyonlendirComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [KeycloakyonlendirComponent]
    });
    fixture = TestBed.createComponent(KeycloakyonlendirComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
