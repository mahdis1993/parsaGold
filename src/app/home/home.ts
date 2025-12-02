import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { SlidesSlider } from '../slides-slider/slides-slider';
import { Unterlagen } from '../unterlagen/unterlagen';

interface Img {
  src: string;
  alt: string;
  text: string
}

@Component({
  selector: 'app-home',
  imports: [  CommonModule , SlidesSlider , Unterlagen],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})


export class Home implements OnInit   {
  // private slider?: SliderBesonders;
  // constructor(private sliderService: SliderBesonders) {}

  itemIntergraids: any = [
    {image : '/gold pics/Aviz.webp' , label : 'آویز' , icon : 'Aviz' , color: 'gray'},
    {image : '/gold pics/coin.webp' , label : 'سکه' , icon : 'coin', color: 'gray'},
    {image : '/gold pics/dastband.webp' , label : 'دستبند' , icon : 'dastband', color: 'gray'},
    {image : '/gold pics/gardanband.webp' , label : 'گردنبند' , icon : 'gardanband', color: 'gray'},
    {image : '/gold pics/gushvare.webp' , label : 'گوشواره' , icon : 'gushvare', color: 'gray'},
    {image : '/gold pics/kinderProduts.webp' , label : 'کودکان' , icon : 'kinderProduts', color: 'gray'},
    {image : '/gold pics/Paband.webp' , label : 'پابند' , icon : 'Paband', color: 'gray'},
    {image : '/gold pics/rings.webp' , label : 'انگشتر' , icon : 'rings', color: 'gray'},
    {image : '/gold pics/set.webp' , label : 'ست' , icon : 'set', color: 'gray'}
  ]

  
   leftImages: Img[] = [
    { src: '/SlidesPic/gold1.jpg', alt: 'محصول 1' , 
      text: 'خرید راحت و ایمن با پارسا گلدگالری' },
    { src: '/SlidesPic/gold12.jpg', alt: 'محصول 2' , 
      text: 'امکان خرید طلا به صورت نو ، بدون اجرت ، طلای آب شده و ...' }
  ];

  slides1: Img[] = [
    { src: '/SlidesPic/gold1.jpg', alt: 'اسلاید 1' , text: '' },
    { src: '/SlidesPic/gold12.jpg', alt: 'اسلاید 2' , text: ''},
    { src: '/SlidesPic/gold123.jpg', alt: 'اسلاید 3' , text: '' }
  ];


  images = [
    { src: 'assets/gold1.jpg', alt: 'Gold bars', caption: 'طلا - طلای خام' },
    { src: 'assets/gold2.jpg', alt: 'Gold bars', caption: 'بخش پایین تصویر با کپشن' },
    // ...
  ];
  
  slides: any = [
  { image: '/SlidesPic/gold1.jpg', title: 'هدفون بی سیم بیسیم X1', weight: 'گرم ۲۹۰', oldPrice: 'تومان ۳۲۰٬۰۰۰',
     badge: 'پر فروش ترین ها' },
  { image:'/SlidesPic/gold12.jpg', title: 'موبایل 8/128GB', weight: 'گرم ۴۰' },
  { image: '/SlidesPic/gold123.jpg', title: 'ساعت هوشمند مدل S', weight: 'گرم ۶۰', oldPrice: 'تومان ۷٬۲۵۰٬۰۰۰' },
  // اضافه کنید
];

  currentIndex = 0;
  timer: any;

  ngOnInit(): void {
    this.startAutoPlay();
    //  this.slider = new SliderBesonders('promoTrack', 'promoDots');
  }

  // ngAfterViewInit(): void {
  //   // مطمئن شوید که عناصر DOM با این شناسه‌ها وجود دارند
  //   this.slider = new SliderBesonders('promoTrack', 'promoDots');
  // }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  next1(): void {
    this.currentIndex = (this.currentIndex + 1) % this.slides1.length;
  }

  prev1(): void {
    this.currentIndex = (this.currentIndex - 1 + this.slides1.length) % this.slides1.length;
  }

  startAutoPlay(): void {
    this.clearTimer();
    this.timer = setInterval(() => this.next1(), 5000);
  }

  clearTimer(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  
}
