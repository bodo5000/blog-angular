import { Component } from '@angular/core';
import data from '../../../../data';
import { RouterLink } from '@angular/router';
import { Category } from '../../../interface/category';
import { Post } from '../../../interface/post';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'search-section',
  imports: [RouterLink, FormsModule],
  templateUrl: './search-section.html',
  styleUrl: './search-section.css',
})
export class SearchSection {
  categoryList: Category[] = data.categories;
  postList: Post[] = data.posts;
  currentActiveBtn: string = '';
  inputValue: string = '';

  filter(categoryName: string) {
    this.currentActiveBtn = categoryName;
    this.postList = data.posts;

    if (this.currentActiveBtn === '') {
      this.postList = data.posts;
    } else {
      this.postList = this.postList.filter((item) => item.category === this.currentActiveBtn);
    }
  }

  search(inputValue: string) {
    this.postList = data.posts.filter((item) => {
      const matchesCategory: boolean =
        this.currentActiveBtn === '' || item.category === this.currentActiveBtn;
      const matchesSearch: boolean = item.title.toLowerCase().includes(inputValue.trim());

      return matchesCategory && matchesSearch;
    });
  }

  resetData() {
    this.currentActiveBtn = '';
    this.postList = data.posts;
    this.inputValue = '';
  }
}
