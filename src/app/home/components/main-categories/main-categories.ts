import { Category } from './../../../interface/category';
import { Component } from '@angular/core';
import { HeroSpan } from '../../../components/hero-span/hero-span';
import data from '../../../../data';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'main-categories',
  imports: [HeroSpan, RouterLink],
  templateUrl: './main-categories.html',
  styleUrl: './main-categories.css',
})
export class MainCategories {
  readonly categoryList: Category[] = data.categories;
  readonly categoryIconList: string[] = ['sun', 'person', 'mountain-sun', 'sliders', 'sun'];
}
