import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LojaForm } from './loja-form';

describe('LojaForm', () => {
  let component: LojaForm;
  let fixture: ComponentFixture<LojaForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LojaForm],
    }).compileComponents();

    fixture = TestBed.createComponent(LojaForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
