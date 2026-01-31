import { Component } from '@angular/core';
import { HeroLayout } from '../components/hero-layout/hero-layout';
import { HeroSpan } from '../components/hero-span/hero-span';

@Component({
  selector: 'app-about',
  imports: [HeroLayout, HeroSpan],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {}
