import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterHeader } from './footer-header';

describe('FooterHeader', () => {
  let component: FooterHeader;
  let fixture: ComponentFixture<FooterHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterHeader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FooterHeader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
