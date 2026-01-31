import { Component } from '@angular/core';
import { HeroLayout } from '../components/hero-layout/hero-layout';
import { HeroSpan } from '../components/hero-span/hero-span';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [HeroLayout, HeroSpan, RouterLink],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
})
export class NotFound {}
