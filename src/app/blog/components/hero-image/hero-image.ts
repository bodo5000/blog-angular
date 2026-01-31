import { Component } from '@angular/core';
import { HeroLayout } from '../../../components/hero-layout/hero-layout';
import { HeroSpan } from '../../../components/hero-span/hero-span';

@Component({
  selector: 'hero-image',
  imports: [HeroLayout, HeroSpan],
  templateUrl: './hero-image.html',
  styleUrl: './hero-image.css',
})
export class HeroImage {}
