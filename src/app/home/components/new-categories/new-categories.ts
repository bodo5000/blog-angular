import { Component } from '@angular/core';
import { HeroSpan } from '../../../components/hero-span/hero-span';
import { RouterLink } from '@angular/router';
import data from '../../../../data';

@Component({
  selector: 'new-categories',
  imports: [HeroSpan, RouterLink],
  templateUrl: './new-categories.html',
  styleUrl: './new-categories.css',
})
export class NewCategories {
  readonly newPosts = data.posts.slice(3, 6);
}
