import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { TripListing } from './trip-listing';
import { TripDataService } from '../services/trip-data.service';

describe('TripListing', () => {
  let component: TripListing;
  let fixture: ComponentFixture<TripListing>;

  beforeEach(async () => {
    const tripDataServiceSpy = {
      getTrips: () => of([]),
    };

    await TestBed.configureTestingModule({
      imports: [TripListing],
      providers: [provideRouter([])],
    })
    .overrideComponent(TripListing, {
      set: {
        providers: [
          { provide: TripDataService, useValue: tripDataServiceSpy }
        ]
      }
    })
    .compileComponents();

    fixture = TestBed.createComponent(TripListing);
    component = fixture.componentInstance;
    component.title = 'Test';
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
