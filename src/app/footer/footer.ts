import { Component } from '@angular/core';
import data from '../../data';
import { SiteInfo } from '../interface/site-info';
import { RouterLink } from '@angular/router';
import { FooterHeader } from './components/footer-header/footer-header';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, FooterHeader],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  readonly siteInfo: SiteInfo = data.siteInfo;
}
