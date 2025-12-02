import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SlidesSlider } from './slides-slider';

describe('SlidesSlider', () => {
  let component: SlidesSlider;
  let fixture: ComponentFixture<SlidesSlider>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SlidesSlider]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SlidesSlider);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
