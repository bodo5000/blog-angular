import { Component } from '@angular/core';

import { HeroImage } from './components/hero-image/hero-image';
import { MainArticles } from './components/main-articles/main-articles';
import { MainCategories } from './components/main-categories/main-categories';
import { NewCategories } from './components/new-categories/new-categories';
import { Subscribe } from './components/subscribe/subscribe';

@Component({
  selector: 'app-home',
  imports: [HeroImage, MainArticles, MainCategories, NewCategories, Subscribe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
