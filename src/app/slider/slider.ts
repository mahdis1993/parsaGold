import { Component, OnInit } from '@angular/core';

@Component({ 
   selector: 'app-slider',
   imports: [], 
   templateUrl: './slider.html',
    styleUrl: './slider.scss',
   })

export class SliderComponent implements OnInit {
  slides = [
    { image: 'assets/slide1.jpg', title: 'اسلاید 1', text: 'متنی برای اسلاید اول' },
    { image: 'assets/slide2.jpg', title: 'اسلاید 2', text: 'متنی برای اسلاید دوم' },
    { image: 'assets/slide3.jpg', title: 'اسلاید 3', text: 'متنی برای اسلاید سوم' }
  ];
  currentIndex = 0;
  intervalId: any;

  ngOnInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.clearAutoSlide();
  }

  goTo(index: number): void {
    this.currentIndex = (index + this.slides.length) % this.slides.length;
  }

  next(): void {
    this.goTo(this.currentIndex + 1);
  }

  prev(): void {
    this.goTo(this.currentIndex - 1);
  }

  startAutoSlide(): void {
    this.clearAutoSlide();
    this.intervalId = setInterval(() => this.next(), 4000);
  }

  clearAutoSlide(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

}