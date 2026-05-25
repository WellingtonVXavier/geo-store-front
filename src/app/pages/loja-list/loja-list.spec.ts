import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LojaList } from './loja-list';

describe('LojaList', () => {
  let component: LojaList;
  let fixture: ComponentFixture<LojaList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LojaList],
    }).compileComponents();

    fixture = TestBed.createComponent(LojaList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
