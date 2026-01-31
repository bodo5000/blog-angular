import { Component } from '@angular/core';
import { HeroSpan } from '../../../components/hero-span/hero-span';
import { RouterLink } from '@angular/router';
import articles from '../../../../data';
import { Post } from '../../../interface/post';

@Component({
  selector: 'main-articles',
  imports: [HeroSpan, RouterLink],
  templateUrl: './main-articles.html',
  styleUrl: './main-articles.css',
})
export class MainArticles {
  readonly articleList: Post[] = articles.posts.slice(0, 3);
}
