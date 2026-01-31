import { Component } from '@angular/core';
import data from '../../data';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SiteInfo } from '../interface/site-info';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {
  readonly siteInfo: SiteInfo = data.siteInfo;

  changeNavBg() {
    console.log('testing');
    console.log('scroll working');
  }
}
