import { Component } from '@angular/core';
import data from '../../../../data';

@Component({
  selector: 'subscribe',
  imports: [],
  templateUrl: './subscribe.html',
  styleUrl: './subscribe.css',
})
export class Subscribe {
  readonly avatarList: string[] = data.posts.slice(0, 3).map((item) => item.author.avatar);
}
