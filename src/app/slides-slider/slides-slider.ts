import { CommonModule } from '@angular/common';
import { AfterContentInit, Component, Input, OnInit , AfterViewInit } from '@angular/core';
import { SlickCarouselModule } from 'ngx-slick-carousel';
declare var $: any;
import Swiper from 'swiper';
import 'swiper/swiper-bundle.css';


export interface Slide {
  image: string;
  title: string;
  weight: string;
  oldPrice?: string;
  badge?: string;
}

@Component({
  selector: 'app-slides-slider',
  imports: [CommonModule , SlickCarouselModule],
  templateUrl: './slides-slider.html',
  styleUrl: './slides-slider.scss',
})
export class SlidesSlider implements OnInit , AfterViewInit{
 
  @Input() slides: Slide[] = [];
  current = 0;
  autoPlayMs = 4500;
  intervalId?: any;


  slidesSwipp2 : any = [
    { image: '/SlidesPic/gold1.jpg', caption: 'وزن : 4 گرم ، قیمت 400،000،000 ریال' },
    { image: '/SlidesPic/gold12.jpg', caption: 'وزن : 5.2 گرم ، قیمت 520،000،000 ریال' },
    { image: '/SlidesPic/gold123.jpg', caption: 'وزن : 3 گرم ، قیمت 300،000،000 ریال' },
    { image: '/SlidesPic/gold1.jpg', caption: 'وزن : 6 گرم ، قیمت 600،000،000 ریال' },
    { image: '/SlidesPic/gold12.jpg', caption: 'وزن : 3 گرم ، قیمت 400،000،000 ریال' },
    { image: '/SlidesPic/gold123.jpg',caption: 'وزن : 2 گرم ، قیمت 200،000،000 ریال' }
  ]

  private swiper?: Swiper;
   private swiper2?: Swiper;
  
  ngOnInit(): void {
    $('.center').slick({
  centerMode: true,
  centerPadding: '60px',
  slidesToShow: 3,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        arrows: false,
        centerMode: true,
        centerPadding: '40px',
        slidesToShow: 3
      }
    },
    {
      breakpoint: 480,
      settings: {
        arrows: false,
        centerMode: true,
        centerPadding: '40px',
        slidesToShow: 1
      }
    }
  ]
});
  }

   ngAfterViewInit(): void {
   
   this.swiper2 =  new Swiper('.swiper-container', {
      slidesPerView: 3,       // نمایش 3 اسلاید هم‌زمان
      spaceBetween: 20,       // فاصله بین اسلایدها
      loop: true,
      // navigation: true,
      pagination: {
        el: '.swiper-pagination',
        clickable: true
      },
      allowTouchMove: true,   // امکان کشیدن با انگشت/ماوس
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
      },
      // اگر autoplay می‌خواهی:
      autoplay: {
        delay: 2500,
        disableOnInteraction: false
      },
        // حالت ریسپانسیو با breakpoints
      //  breakpoints: {
    // وقتی عرض <= 600px، یک ستون
    // 600: {
    //   slidesPerView: 1,
    //   spaceBetween: 10
    // },
    // وقتی عرض از 801px تا 1023px است، دو ستون
    // 900: {
    //   slidesPerView: 2,
    //   spaceBetween: 20
    // },
    // برای دسکتاپ بزرگتر از 1023px دوباره چهار یا سه ستون بسته به نیاز
    // 1100: {
    //   slidesPerView: 3,
    //   spaceBetween: 20
    // }
  // }
    });
  }

  

  ngOnDestroy(): void {
    // this.clearAutoPlay();
    this.swiper?.destroy(true, true);
        this.swiper2?.destroy(true, true);

  }

}
