import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostListener } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbarcomponent',
  imports: [CommonModule , MatIconModule , RouterLink],
  templateUrl: './navbarcomponent.html',
  styleUrl: './navbarcomponent.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class Navbarcomponent {
  isOpen = false;
  isMobile = false;

  constructor() {
    this.checkViewport();
  }

  @HostListener('window:resize', [])
  onResize() {
    this.checkViewport();
  }

  checkViewport() {
    this.isMobile = window.innerWidth <= 800;
    if (!this.isMobile) {
      this.isOpen = false;
    }
  }

  toggleMenu() {
    this.isOpen = !this.isOpen;
  }

  closeMenu() {
    if (this.isMobile) {
      this.isOpen = false;
    }
  }
}
