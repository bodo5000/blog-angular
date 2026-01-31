import { Component } from '@angular/core';
import { HeroImage } from './components/hero-image/hero-image';
import { SearchSection } from './components/search-section/search-section';

@Component({
  selector: 'app-blog',
  imports: [HeroImage, SearchSection],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {}
