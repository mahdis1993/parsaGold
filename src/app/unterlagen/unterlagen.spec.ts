import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Unterlagen } from './unterlagen';

describe('Unterlagen', () => {
  let component: Unterlagen;
  let fixture: ComponentFixture<Unterlagen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Unterlagen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Unterlagen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
