import { Component, Input } from '@angular/core';

@Component({
  selector: 'footer-header',
  imports: [],
  templateUrl: './footer-header.html',
  styleUrl: './footer-header.css',
})
export class FooterHeader {
  @Input({ required: true }) name!: string;
}
