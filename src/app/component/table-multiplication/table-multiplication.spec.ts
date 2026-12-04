import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableMultiplication } from './table-multiplication';

describe('TableMultiplication', () => {
  let component: TableMultiplication;
  let fixture: ComponentFixture<TableMultiplication>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableMultiplication],
    }).compileComponents();

    fixture = TestBed.createComponent(TableMultiplication);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
