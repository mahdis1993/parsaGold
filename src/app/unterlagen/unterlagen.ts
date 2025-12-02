import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, Input, OnChanges, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Variable } from '../services-app/variable';
import { Router } from '@angular/router';

interface SlideItem {
  image?: string;
  icon?: string;
  label: string;
  color: string
}
@Component({
  selector: 'app-unterlagen',
  imports: [CommonModule , MatIconModule],
  templateUrl: './unterlagen.html',
  styleUrl: './unterlagen.scss',
})
export class Unterlagen implements OnChanges , OnInit {
  constructor( private variable: Variable,
               private router: Router
  ){}

  @Input() items: SlideItem[] = [];
  innerWidth: any;

  @HostListener('window:resize', ['$event'])
onResize(event : any) {
  this.innerWidth = window.innerWidth;
  (this.innerWidth < 740) ? this.endScrolll = 1 : this.endScrolll = 3;
}
 
  startScroll : number = 0;
  endScrolll : number = 3;
  lengthScroll : number = 9 ; 
  nextClick: boolean = true;
  prevClick: boolean = true;

  ngOnChanges(changes: SimpleChanges): void {
  }

  ngOnInit(): void {
    this.innerWidth = window.innerWidth;
  (this.innerWidth < 740) ? this.endScrolll = 1 : this.endScrolll = 3;
  }
  next() {
    if(this.endScrolll < 8){
      this.endScrolll++;
      this.startScroll++;
      this.endScrolll == 8 ? this.nextClick = false : this.nextClick = true;
      this.startScroll == 0 ?this.prevClick = false : this.prevClick = true;
    }
  }

  chosseProducte(item: any){
    this.variable.produtPreview = item;
    this.router.navigate(['/products'])
  }

  prev(){
    if(this.startScroll != 0){
      this.endScrolll--;
    this.startScroll--;
    this.endScrolll == 8 ? this.nextClick = false : this.nextClick = true;
    this.startScroll == 0 ?this.prevClick = false : this.prevClick = true;
    }
    
  }

}
