import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UberUs } from './uber-us';

describe('UberUs', () => {
  let component: UberUs;
  let fixture: ComponentFixture<UberUs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UberUs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UberUs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
