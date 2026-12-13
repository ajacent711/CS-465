import { AuthenticationService } from '../services/authentication.service';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';
import { TripCardComponent } from '../trip-card/trip-card.component';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCardComponent],
  templateUrl: './trip-listing.component.html',
  styleUrl: './trip-listing.component.css',
  providers: [TripDataService]
})
export class TripListingComponent implements OnInit {
  trips: Trip[] = [];
  message: string = '';

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  constructor(
    private authenticationService: AuthenticationService,
    private tripDataService: TripDataService,
    private router: Router
  ) {}

  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  private getStuff(): void {
    this.tripDataService.getTrips().subscribe({
      next: (value) => {
        this.trips = value;
        this.message = 'There are ' + value.length + ' trips available.';
        console.log(this.message);
      },
      error: (error) => {
        this.message = 'Error retrieving trips';
        console.error(error);
      }
    });
  }

  public onTripDeleted(code: string): void {
    this.trips = this.trips.filter(trip => trip.code !== code);
    this.message = 'There are ' + this.trips.length + ' trips available.';
  }

  ngOnInit(): void {
    this.getStuff();
  }
}
