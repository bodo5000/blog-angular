import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewCategories } from './new-categories';

describe('NewCategories', () => {
  let component: NewCategories;
  let fixture: ComponentFixture<NewCategories>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewCategories]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewCategories);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
