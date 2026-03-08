import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LocationSuggestions } from './location-suggestions';

describe('LocationSuggestions', () => {
  let component: LocationSuggestions;
  let fixture: ComponentFixture<LocationSuggestions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LocationSuggestions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LocationSuggestions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
