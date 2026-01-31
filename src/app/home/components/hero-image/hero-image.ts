import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroSpan } from '../../../components/hero-span/hero-span';
import { HeroLayout } from '../../../components/hero-layout/hero-layout';

@Component({
  selector: 'hero-image',
  imports: [RouterLink, HeroSpan, HeroLayout],
  templateUrl: './hero-image.html',
  styleUrl: './hero-image.css',
})
export class HeroImage {}
