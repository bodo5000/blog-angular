import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroSpan } from './hero-span';

describe('HeroSpan', () => {
  let component: HeroSpan;
  let fixture: ComponentFixture<HeroSpan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroSpan]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeroSpan);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
