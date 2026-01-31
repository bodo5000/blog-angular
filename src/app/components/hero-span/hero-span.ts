import { Component, Input } from '@angular/core';

@Component({
  selector: 'hero-span',
  imports: [],
  templateUrl: './hero-span.html',
  styleUrl: './hero-span.css',
})
export class HeroSpan {
  @Input({ required: true }) title!: string;
  @Input() heroClasses!: string[] | null;
}
