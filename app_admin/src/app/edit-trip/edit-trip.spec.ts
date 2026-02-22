import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { EditTrip } from './edit-trip';
import { TripDataService } from '../services/trip-data.service';

describe('EditTrip', () => {
  let component: EditTrip;
  let fixture: ComponentFixture<EditTrip>;

  beforeEach(async () => {
    localStorage.setItem('tripCode', 'TEST123');
    const tripDataServiceSpy = {
      getTrip: () => of([{
        code: 'TEST123',
        name: 'Test Trip',
        length: '1 night',
        start: '2021-01-01T00:00:00Z',
        resort: 'Test Resort',
        perPerson: '100.00',
        image: 'reef1.jpg',
        description: '<p>Test</p>'
      }]),
      updateTrip: () => of({})
    };

    await TestBed.configureTestingModule({
      imports: [EditTrip],
      providers: [provideRouter([])]
    })
    .overrideComponent(EditTrip, {
      set: {
        providers: [{ provide: TripDataService, useValue: tripDataServiceSpy }]
      }
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditTrip);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
