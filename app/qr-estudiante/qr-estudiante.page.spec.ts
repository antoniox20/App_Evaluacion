import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QrEstudiantePage } from './qr-estudiante.page';

describe('QrEstudiantePage', () => {
  let component: QrEstudiantePage;
  let fixture: ComponentFixture<QrEstudiantePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(QrEstudiantePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
