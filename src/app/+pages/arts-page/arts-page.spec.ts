import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArtsPage } from './arts-page';

describe('ArtsPage', () => {
  let component: ArtsPage;
  let fixture: ComponentFixture<ArtsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArtsPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArtsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
