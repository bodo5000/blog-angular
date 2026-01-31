import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainArticles } from './main-articles';

describe('MainArticles', () => {
  let component: MainArticles;
  let fixture: ComponentFixture<MainArticles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainArticles]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainArticles);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
